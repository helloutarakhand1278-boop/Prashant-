package com.example.data.local

import android.content.Context
import android.content.SharedPreferences
import com.example.data.model.AppLanguage
import com.example.data.model.AppSettings
import com.example.data.model.AppThemeMode
import com.example.data.model.Booking
import com.example.data.model.BookingStatus
import com.example.data.model.CabOption
import com.example.data.model.HotelTier
import com.example.data.model.SavedTrip
import com.example.data.model.TourPackage
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import org.json.JSONArray
import org.json.JSONObject
import java.util.UUID

data class TravelerProfile(
    val name: String,
    val phone: String,
)

class LocalTripStore(context: Context) {

    private val prefs: SharedPreferences =
        context.applicationContext.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)

    private val _profile = MutableStateFlow(loadProfile())
    val profile: StateFlow<TravelerProfile?> = _profile.asStateFlow()

    private val _bookings = MutableStateFlow(loadBookings())
    val bookings: StateFlow<List<Booking>> = _bookings.asStateFlow()

    private val _savedTrips = MutableStateFlow(loadSavedTrips())
    val savedTrips: StateFlow<List<SavedTrip>> = _savedTrips.asStateFlow()

    private val _settings = MutableStateFlow(loadSettings())
    val settings: StateFlow<AppSettings> = _settings.asStateFlow()

    fun signInWithMobile(name: String, phone: String): Result<TravelerProfile> {
        val cleanName = name.trim()
        val digitsOnly = phone.filter { it.isDigit() }
        val normalizedPhone = when {
            digitsOnly.length == 10 -> "+91 $digitsOnly"
            digitsOnly.length == 12 && digitsOnly.startsWith("91") -> "+91 ${digitsOnly.substring(2)}"
            digitsOnly.length in 7..15 -> "+$digitsOnly"
            else -> return Result.failure(IllegalArgumentException("Enter a valid 10-digit mobile number."))
        }
        if (cleanName.length < 2) {
            return Result.failure(IllegalArgumentException("Enter your name (at least 2 characters)."))
        }
        val profile = TravelerProfile(name = cleanName, phone = normalizedPhone)
        prefs.edit()
            .putString(KEY_PROFILE_NAME, profile.name)
            .putString(KEY_PROFILE_PHONE, profile.phone)
            .apply()
        _profile.value = profile
        return Result.success(profile)
    }

    fun signOut() {
        prefs.edit()
            .remove(KEY_PROFILE_NAME)
            .remove(KEY_PROFILE_PHONE)
            .apply()
        _profile.value = null
    }

    fun toggleSavedTrip(tour: TourPackage): Boolean {
        val current = _savedTrips.value.toMutableList()
        val existingIdx = current.indexOfFirst { it.tourId == tour.id }
        val nowSaved = if (existingIdx >= 0) {
            current.removeAt(existingIdx)
            false
        } else {
            val uid = _profile.value?.phone ?: LOCAL_USER_ID
            current.add(
                0,
                SavedTrip(
                    id = tour.id,
                    userId = uid,
                    tourId = tour.id,
                    tourTitle = tour.title,
                    region = tour.region,
                    durationLabel = tour.durationLabel,
                    priceGbp = tour.startingPriceGbp.toLong(),
                ),
            )
            true
        }
        saveSavedTrips(current)
        _savedTrips.value = current
        return nowSaved
    }

    fun removeSavedTrip(tourId: String) {
        val updated = _savedTrips.value.filterNot { it.tourId == tourId }
        saveSavedTrips(updated)
        _savedTrips.value = updated
    }

    fun clearSavedTrips() {
        saveSavedTrips(emptyList())
        _savedTrips.value = emptyList()
    }

    fun updateSettings(transform: (AppSettings) -> AppSettings) {
        val next = transform(_settings.value)
        saveSettings(next)
        _settings.value = next
    }

    fun resetSettings() {
        val defaults = AppSettings()
        saveSettings(defaults)
        _settings.value = defaults
    }

    fun createBooking(
        tourId: String,
        tourTitle: String,
        travelerName: String,
        phone: String,
        travelDate: String,
        travelers: Int,
        tier: HotelTier,
        estimatedGbp: Int,
        notes: String,
        cabOption: CabOption = CabOption.SHARING,
    ): Booking {
        val booking = Booking(
            id = "bk_${UUID.randomUUID().toString().take(8)}",
            userId = _profile.value?.phone ?: phone.trim(),
            tourId = tourId,
            tourTitle = tourTitle,
            travelerName = travelerName.trim(),
            phone = phone.trim(),
            travelDate = travelDate.trim(),
            travelers = travelers.toLong().coerceIn(1L, 30L),
            tier = tier.name,
            cabOption = cabOption.name,
            estimatedGbp = estimatedGbp.toLong().coerceAtLeast(50L),
            notes = notes.trim(),
            status = BookingStatus.PENDING.name,
        )
        val updated = listOf(booking) + _bookings.value
        saveBookings(updated)
        _bookings.value = updated
        return booking
    }

    fun updatePendingBooking(
        bookingId: String,
        travelerName: String,
        phone: String,
        travelDate: String,
        travelers: Int,
        tier: HotelTier,
        estimatedGbp: Int,
        notes: String,
        cabOption: CabOption = CabOption.SHARING,
    ) {
        val updated = _bookings.value.map { existing ->
            if (existing.id == bookingId) {
                existing.copy(
                    travelerName = travelerName.trim(),
                    phone = phone.trim(),
                    travelDate = travelDate.trim(),
                    travelers = travelers.toLong().coerceIn(1L, 30L),
                    tier = tier.name,
                    cabOption = cabOption.name,
                    estimatedGbp = estimatedGbp.toLong().coerceAtLeast(50L),
                    notes = notes.trim(),
                )
            } else {
                existing
            }
        }
        saveBookings(updated)
        _bookings.value = updated
    }

    fun cancelBooking(bookingId: String) {
        val updated = _bookings.value.map { existing ->
            if (existing.id == bookingId) {
                existing.copy(status = BookingStatus.CANCELLED.name)
            } else {
                existing
            }
        }
        saveBookings(updated)
        _bookings.value = updated
    }

    fun deleteBooking(bookingId: String) {
        val updated = _bookings.value.filterNot { it.id == bookingId }
        saveBookings(updated)
        _bookings.value = updated
    }

    private fun loadProfile(): TravelerProfile? {
        val name = prefs.getString(KEY_PROFILE_NAME, null)?.takeIf { it.isNotBlank() } ?: return null
        val phone = prefs.getString(KEY_PROFILE_PHONE, null)?.takeIf { it.isNotBlank() } ?: return null
        return TravelerProfile(name = name, phone = phone)
    }

    private fun loadBookings(): List<Booking> {
        val raw = prefs.getString(KEY_BOOKINGS, null) ?: return emptyList()
        return runCatching {
            val arr = JSONArray(raw)
            buildList(arr.length()) {
                for (i in 0 until arr.length()) {
                    val obj = arr.getJSONObject(i)
                    add(
                        Booking(
                            id = obj.optString("id"),
                            userId = obj.optString("userId"),
                            tourId = obj.optString("tourId"),
                            tourTitle = obj.optString("tourTitle"),
                            travelerName = obj.optString("travelerName"),
                            phone = obj.optString("phone"),
                            travelDate = obj.optString("travelDate"),
                            travelers = obj.optLong("travelers", 1L),
                            tier = obj.optString("tier", HotelTier.STANDARD.name),
                            cabOption = obj.optString("cabOption", CabOption.SHARING.name),
                            estimatedGbp = obj.optLong("estimatedGbp", 0L),
                            notes = obj.optString("notes"),
                            status = obj.optString("status", BookingStatus.PENDING.name),
                        ),
                    )
                }
            }
        }.getOrDefault(emptyList())
    }

    private fun saveBookings(items: List<Booking>) {
        val arr = JSONArray()
        items.forEach { b ->
            arr.put(
                JSONObject().apply {
                    put("id", b.id)
                    put("userId", b.userId)
                    put("tourId", b.tourId)
                    put("tourTitle", b.tourTitle)
                    put("travelerName", b.travelerName)
                    put("phone", b.phone)
                    put("travelDate", b.travelDate)
                    put("travelers", b.travelers)
                    put("tier", b.tier)
                    put("cabOption", b.cabOption)
                    put("estimatedGbp", b.estimatedGbp)
                    put("notes", b.notes)
                    put("status", b.status)
                },
            )
        }
        prefs.edit().putString(KEY_BOOKINGS, arr.toString()).apply()
    }

    private fun loadSavedTrips(): List<SavedTrip> {
        val raw = prefs.getString(KEY_SAVED_TRIPS, null) ?: return emptyList()
        return runCatching {
            val arr = JSONArray(raw)
            buildList(arr.length()) {
                for (i in 0 until arr.length()) {
                    val obj = arr.getJSONObject(i)
                    add(
                        SavedTrip(
                            id = obj.optString("id"),
                            userId = obj.optString("userId"),
                            tourId = obj.optString("tourId"),
                            tourTitle = obj.optString("tourTitle"),
                            region = obj.optString("region"),
                            durationLabel = obj.optString("durationLabel"),
                            priceGbp = obj.optLong("priceGbp", 0L),
                        ),
                    )
                }
            }
        }.getOrDefault(emptyList())
    }

    private fun saveSavedTrips(items: List<SavedTrip>) {
        val arr = JSONArray()
        items.forEach { s ->
            arr.put(
                JSONObject().apply {
                    put("id", s.id)
                    put("userId", s.userId)
                    put("tourId", s.tourId)
                    put("tourTitle", s.tourTitle)
                    put("region", s.region)
                    put("durationLabel", s.durationLabel)
                    put("priceGbp", s.priceGbp)
                },
            )
        }
        prefs.edit().putString(KEY_SAVED_TRIPS, arr.toString()).apply()
    }

    private fun loadSettings(): AppSettings = AppSettings(
        language = AppLanguage.fromCode(prefs.getString(KEY_LANGUAGE, AppLanguage.ENGLISH.code)),
        themeMode = AppThemeMode.fromRaw(prefs.getString(KEY_THEME_MODE, AppThemeMode.SYSTEM.name)),
        defaultCab = CabOption.fromRaw(prefs.getString(KEY_DEFAULT_CAB, CabOption.SHARING.name).orEmpty()),
        defaultTier = HotelTier.entries.firstOrNull {
            it.name == prefs.getString(KEY_DEFAULT_TIER, HotelTier.STANDARD.name)
        } ?: HotelTier.STANDARD,
        largeText = prefs.getBoolean(KEY_LARGE_TEXT, false),
        showDistanceKm = prefs.getBoolean(KEY_SHOW_DISTANCE, true),
        autoOpenWhatsApp = prefs.getBoolean(KEY_AUTO_WHATSAPP, true),
        notificationsEnabled = prefs.getBoolean(KEY_NOTIFICATIONS, true),
    )

    private fun saveSettings(settings: AppSettings) {
        prefs.edit()
            .putString(KEY_LANGUAGE, settings.language.code)
            .putString(KEY_THEME_MODE, settings.themeMode.name)
            .putString(KEY_DEFAULT_CAB, settings.defaultCab.name)
            .putString(KEY_DEFAULT_TIER, settings.defaultTier.name)
            .putBoolean(KEY_LARGE_TEXT, settings.largeText)
            .putBoolean(KEY_SHOW_DISTANCE, settings.showDistanceKm)
            .putBoolean(KEY_AUTO_WHATSAPP, settings.autoOpenWhatsApp)
            .putBoolean(KEY_NOTIFICATIONS, settings.notificationsEnabled)
            .apply()
    }

    private companion object {
        const val PREFS_NAME = "hello_uttarakhand_local_store"
        const val KEY_PROFILE_NAME = "profile_name"
        const val KEY_PROFILE_PHONE = "profile_phone"
        const val KEY_BOOKINGS = "bookings_json"
        const val KEY_SAVED_TRIPS = "saved_trips_json"
        const val KEY_LANGUAGE = "settings_language"
        const val KEY_THEME_MODE = "settings_theme_mode"
        const val KEY_DEFAULT_CAB = "settings_default_cab"
        const val KEY_DEFAULT_TIER = "settings_default_tier"
        const val KEY_LARGE_TEXT = "settings_large_text"
        const val KEY_SHOW_DISTANCE = "settings_show_distance_km"
        const val KEY_AUTO_WHATSAPP = "settings_auto_whatsapp"
        const val KEY_NOTIFICATIONS = "settings_notifications"
        const val LOCAL_USER_ID = "local_device"
    }
}
