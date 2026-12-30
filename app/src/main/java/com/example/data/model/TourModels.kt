package com.example.data.model

import androidx.annotation.DrawableRes
import androidx.annotation.Keep
import com.google.firebase.Timestamp
import com.google.firebase.firestore.DocumentId
import com.google.firebase.firestore.IgnoreExtraProperties
import com.google.firebase.firestore.ServerTimestamp

enum class TourCategory(val label: String) {
    ALL("All"),
    SPIRITUAL("Spiritual"),
    LAKES_HILLS("Lakes & Hills"),
    ADVENTURE("Adventure"),
    TREKS("Treks"),
    WILDLIFE("Wildlife"),
}

enum class HotelTier(
    val displayName: String,
    val subtitle: String,
    val multiplier: Double,
) {
    STANDARD("Standard", "Cozy hill homestays & sedan", 1.0),
    DELUXE("Deluxe", "3-star scenic hotels & Innova", 1.35),
    BOUTIQUE("Boutique", "Heritage resorts & private SUV", 1.8),
}

enum class CurrencyMode(val symbol: String, val label: String) {
    GBP("£", "GBP"),
    INR("₹", "INR"),
}

enum class BookingStatus(val label: String) {
    PENDING("Pending"),
    CONFIRMED("Confirmed"),
    CANCELLED("Cancelled");

    companion object {
        fun fromRaw(raw: String): BookingStatus =
            entries.firstOrNull { it.name == raw } ?: PENDING
    }
}

data class ItineraryDay(
    val dayNumber: Int,
    val title: String,
    val summary: String,
    val stayLocation: String,
)

data class TourPackage(
    val id: String,
    val title: String,
    val subtitle: String,
    val region: String,
    val category: TourCategory,
    val durationDays: Int,
    val durationNights: Int,
    val startingPriceGbp: Int,
    val rating: Double,
    val reviewCount: Int,
    val maxAltitude: String,
    val bestSeason: String,
    val groupSize: String,
    @DrawableRes val imageRes: Int,
    val featured: Boolean = false,
    val highlights: List<String>,
    val itinerary: List<ItineraryDay>,
    val inclusions: List<String>,
    val exclusions: List<String>,
) {
    val durationLabel: String
        get() = "${durationDays}D / ${durationNights}N"

    fun estimateTotalGbp(travelers: Int, tier: HotelTier): Int {
        val groupDiscount = when {
            travelers >= 6 -> 0.90
            travelers >= 4 -> 0.95
            else -> 1.0
        }
        return (startingPriceGbp * travelers * tier.multiplier * groupDiscount)
            .toInt()
            .coerceIn(50, 50000)
    }
}

data class TravelTip(
    val id: String,
    val title: String,
    val subtitle: String,
    val detail: String,
)

data class PackingItem(
    val id: String,
    val category: String,
    val name: String,
)

@Keep
@IgnoreExtraProperties
data class Booking(
    @DocumentId val id: String = "",
    val userId: String = "",
    val tourId: String = "",
    val tourTitle: String = "",
    val travelerName: String = "",
    val phone: String = "",
    val travelDate: String = "",
    val travelers: Long = 1L,
    val tier: String = HotelTier.DELUXE.name,
    val estimatedGbp: Long = 0L,
    val notes: String = "",
    val status: String = BookingStatus.PENDING.name,
    @ServerTimestamp val createdAt: Timestamp? = null,
    @ServerTimestamp val updatedAt: Timestamp? = null,
) {
    val statusEnum: BookingStatus
        get() = BookingStatus.fromRaw(status)

    val tierEnum: HotelTier
        get() = HotelTier.entries.firstOrNull { it.name == tier } ?: HotelTier.DELUXE
}

@Keep
@IgnoreExtraProperties
data class SavedTrip(
    @DocumentId val id: String = "",
    val userId: String = "",
    val tourId: String = "",
    val tourTitle: String = "",
    val region: String = "",
    val durationLabel: String = "",
    val priceGbp: Long = 0L,
    @ServerTimestamp val createdAt: Timestamp? = null,
)

fun formatPrice(amountGbp: Int, currency: CurrencyMode): String {
    return when (currency) {
        CurrencyMode.GBP -> "£%,d".format(amountGbp)
        CurrencyMode.INR -> {
            val inrAmount = amountGbp * 108L
            val formatter = java.text.NumberFormat.getIntegerInstance(java.util.Locale.forLanguageTag("en-IN"))
            "₹${formatter.format(inrAmount)}"
        }
    }
}

fun formatPrice(amountGbp: Long, currency: CurrencyMode): String =
    formatPrice(amountGbp.coerceAtLeast(0L).toInt(), currency)
