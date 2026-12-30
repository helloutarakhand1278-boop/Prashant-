package com.example.ui.viewmodel

import android.util.Log
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.example.data.firebase.TripRepository
import com.example.data.firebase.UiState
import com.example.data.model.Booking
import com.example.data.model.HotelTier
import com.example.data.model.SavedTrip
import com.example.data.model.TourPackage
import com.google.firebase.firestore.FirebaseFirestoreException
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.catch
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

class UserTripsViewModel(
    private val repository: TripRepository,
    private val currentUserId: String,
) : ViewModel() {

    val bookingsState: StateFlow<UiState<List<Booking>>> = repository.observeBookings(currentUserId)
        .map<List<Booking>, UiState<List<Booking>>> { UiState.Success(it) }
        .catch { error ->
            val firestoreError = generateSequence(error) { it.cause }
                .filterIsInstance<FirebaseFirestoreException>()
                .firstOrNull()
            if (firestoreError == null && error is CancellationException) throw error
            val rootError = firestoreError ?: error
            Log.w(TAG, "Error observing bookings", rootError)
            emit(UiState.Error(rootError.localizedMessage ?: "Failed to load your bookings."))
        }
        .stateIn(
            scope = viewModelScope,
            started = SharingStarted.WhileSubscribed(STOP_TIMEOUT_MILLIS),
            initialValue = UiState.Loading,
        )

    val savedTripsState: StateFlow<UiState<List<SavedTrip>>> = repository.observeSavedTrips(currentUserId)
        .map<List<SavedTrip>, UiState<List<SavedTrip>>> { UiState.Success(it) }
        .catch { error ->
            val firestoreError = generateSequence(error) { it.cause }
                .filterIsInstance<FirebaseFirestoreException>()
                .firstOrNull()
            if (firestoreError == null && error is CancellationException) throw error
            val rootError = firestoreError ?: error
            Log.w(TAG, "Error observing saved trips", rootError)
            emit(UiState.Error(rootError.localizedMessage ?: "Failed to load saved trips."))
        }
        .stateIn(
            scope = viewModelScope,
            started = SharingStarted.WhileSubscribed(STOP_TIMEOUT_MILLIS),
            initialValue = UiState.Loading,
        )

    private val _isSubmitting = MutableStateFlow(false)
    val isSubmitting: StateFlow<Boolean> = _isSubmitting.asStateFlow()

    fun submitBooking(
        tourId: String,
        tourTitle: String,
        travelerName: String,
        phone: String,
        travelDate: String,
        travelers: Int,
        tier: HotelTier,
        estimatedGbp: Int,
        notes: String,
        onResult: (Result<Unit>) -> Unit,
    ) {
        viewModelScope.launch {
            _isSubmitting.value = true
            val result = repository.createBooking(
                userId = currentUserId,
                tourId = tourId,
                tourTitle = tourTitle,
                travelerName = travelerName,
                phone = phone,
                travelDate = travelDate,
                travelers = travelers,
                tier = tier,
                estimatedGbp = estimatedGbp,
                notes = notes,
            )
            _isSubmitting.value = false
            onResult(result)
        }
    }

    fun updateBooking(
        bookingId: String,
        travelerName: String,
        phone: String,
        travelDate: String,
        travelers: Int,
        tier: HotelTier,
        estimatedGbp: Int,
        notes: String,
        onResult: (Result<Unit>) -> Unit,
    ) {
        viewModelScope.launch {
            _isSubmitting.value = true
            val result = repository.updatePendingBooking(
                userId = currentUserId,
                bookingId = bookingId,
                travelerName = travelerName,
                phone = phone,
                travelDate = travelDate,
                travelers = travelers,
                tier = tier,
                estimatedGbp = estimatedGbp,
                notes = notes,
            )
            _isSubmitting.value = false
            onResult(result)
        }
    }

    fun cancelBooking(bookingId: String, onResult: (Result<Unit>) -> Unit) {
        viewModelScope.launch {
            onResult(repository.cancelBooking(currentUserId, bookingId))
        }
    }

    fun deleteBooking(bookingId: String, onResult: (Result<Unit>) -> Unit) {
        viewModelScope.launch {
            onResult(repository.deleteBooking(currentUserId, bookingId))
        }
    }

    fun toggleSavedTrip(tour: TourPackage, isCurrentlySaved: Boolean, onResult: (Result<Unit>) -> Unit) {
        viewModelScope.launch {
            val result = if (isCurrentlySaved) {
                repository.removeSavedTrip(currentUserId, tour.id)
            } else {
                repository.saveTrip(currentUserId, tour)
            }
            onResult(result)
        }
    }

    fun removeSavedTrip(tourId: String, onResult: (Result<Unit>) -> Unit) {
        viewModelScope.launch {
            onResult(repository.removeSavedTrip(currentUserId, tourId))
        }
    }

    private companion object {
        const val TAG = "UserTripsVM"
        const val STOP_TIMEOUT_MILLIS = 5000L
    }
}
