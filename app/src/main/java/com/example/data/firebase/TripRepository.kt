package com.example.data.firebase

import android.content.Context
import com.example.R
import com.example.data.model.Booking
import com.example.data.model.BookingStatus
import com.example.data.model.HotelTier
import com.example.data.model.SavedTrip
import com.example.data.model.TourPackage
import com.google.firebase.Firebase
import com.google.firebase.Timestamp
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.auth.auth
import com.google.firebase.firestore.DocumentSnapshot
import com.google.firebase.firestore.FieldValue
import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.firestore.FirebaseFirestoreException
import com.google.firebase.firestore.snapshots
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.catch
import kotlinx.coroutines.flow.emitAll
import kotlinx.coroutines.flow.flow
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.tasks.await

class TripRepository(
    private val db: FirebaseFirestore,
    private val auth: FirebaseAuth = Firebase.auth,
) {
    constructor(context: Context) : this(
        FirebaseFirestore.getInstance(
            context.applicationContext.getString(R.string.firestore_database_id)
        )
    )

    private fun requireUserId(expectedUserId: String? = null): String {
        val uid = auth.currentUser?.uid
            ?: throw IllegalStateException("Please sign in with Google to save or book trips.")
        if (expectedUserId != null) {
            check(uid == expectedUserId) { "Signed-in account changed. Please retry." }
        }
        return uid
    }

    fun observeBookings(userId: String): Flow<List<Booking>> = flow {
        val uid = requireUserId(userId)
        val path = "users/$uid/bookings"
        emitAll(
            db.collection("users")
                .document(uid)
                .collection("bookings")
                .snapshots()
                .map { snapshot ->
                    snapshot.toObjects(
                        Booking::class.java,
                        DocumentSnapshot.ServerTimestampBehavior.ESTIMATE,
                    ).sortedByDescending { it.createdAt ?: Timestamp(0, 0) }
                }
                .catch { error ->
                    val firestoreError = generateSequence(error) { it.cause }
                        .filterIsInstance<FirebaseFirestoreException>()
                        .firstOrNull()
                    if (firestoreError == null && error is CancellationException) throw error
                    val exceptionToLog = firestoreError ?: (error as? Exception)
                    if (exceptionToLog != null && auth.currentUser?.uid == uid) {
                        handleFirestoreError(exceptionToLog, OperationType.LIST, path)
                    }
                    throw error
                }
        )
    }

    fun observeSavedTrips(userId: String): Flow<List<SavedTrip>> = flow {
        val uid = requireUserId(userId)
        val path = "users/$uid/saved_trips"
        emitAll(
            db.collection("users")
                .document(uid)
                .collection("saved_trips")
                .snapshots()
                .map { snapshot ->
                    snapshot.toObjects(
                        SavedTrip::class.java,
                        DocumentSnapshot.ServerTimestampBehavior.ESTIMATE,
                    ).sortedByDescending { it.createdAt ?: Timestamp(0, 0) }
                }
                .catch { error ->
                    val firestoreError = generateSequence(error) { it.cause }
                        .filterIsInstance<FirebaseFirestoreException>()
                        .firstOrNull()
                    if (firestoreError == null && error is CancellationException) throw error
                    val exceptionToLog = firestoreError ?: (error as? Exception)
                    if (exceptionToLog != null && auth.currentUser?.uid == uid) {
                        handleFirestoreError(exceptionToLog, OperationType.LIST, path)
                    }
                    throw error
                }
        )
    }

    suspend fun createBooking(
        userId: String,
        tourId: String,
        tourTitle: String,
        travelerName: String,
        phone: String,
        travelDate: String,
        travelers: Int,
        tier: HotelTier,
        estimatedGbp: Int,
        notes: String,
    ): Result<Unit> {
        var docPath = "users/$userId/bookings"
        return try {
            val uid = requireUserId(userId)
            val cleanName = travelerName.trim()
            val cleanPhone = phone.trim()
            val cleanDate = travelDate.trim()
            val cleanNotes = notes.trim()
            val cleanTitle = tourTitle.trim().take(120)

            require(tourId.matches(Regex("^[a-zA-Z0-9_\\-]+$")) && tourId.length <= 64) {
                "Invalid tour reference."
            }
            require(cleanName.length in 2..80) { "Please enter your name (2–80 characters)." }
            require(cleanPhone.length in 6..25) { "Please enter a valid phone number." }
            require(cleanDate.length in 4..30) { "Please enter your preferred travel date." }
            require(travelers in 1..20) { "Travelers must be between 1 and 20." }
            require(cleanNotes.length <= 500) { "Notes must be 500 characters or fewer." }

            val boundedPrice = estimatedGbp.coerceIn(50, 50000)
            val docRef = db.collection("users")
                .document(uid)
                .collection("bookings")
                .document()
            docPath = docRef.path

            val payload = mutableMapOf<String, Any?>(
                "userId" to uid,
                "tourId" to tourId,
                "tourTitle" to cleanTitle,
                "travelerName" to cleanName,
                "phone" to cleanPhone,
                "travelDate" to cleanDate,
                "travelers" to travelers,
                "tier" to tier.name,
                "estimatedGbp" to boundedPrice,
                "status" to BookingStatus.PENDING.name,
                "createdAt" to FieldValue.serverTimestamp(),
                "updatedAt" to FieldValue.serverTimestamp(),
            )
            if (cleanNotes.isNotEmpty()) {
                payload["notes"] = cleanNotes
            }
            @Suppress("UNCHECKED_CAST")
            val nonNullPayload = payload.filterValues { it != null } as Map<String, Any>
            docRef.set(nonNullPayload).await()
            Result.success(Unit)
        } catch (e: CancellationException) {
            throw e
        } catch (e: Exception) {
            handleFirestoreError(e, OperationType.CREATE, docPath)
            Result.failure(e)
        }
    }

    suspend fun updatePendingBooking(
        userId: String,
        bookingId: String,
        travelerName: String,
        phone: String,
        travelDate: String,
        travelers: Int,
        tier: HotelTier,
        estimatedGbp: Int,
        notes: String,
    ): Result<Unit> {
        val docPath = "users/$userId/bookings/$bookingId"
        return try {
            val uid = requireUserId(userId)
            require(bookingId.isNotBlank()) { "Booking ID is missing." }
            val cleanName = travelerName.trim()
            val cleanPhone = phone.trim()
            val cleanDate = travelDate.trim()
            val cleanNotes = notes.trim()
            require(cleanName.length in 2..80) { "Please enter your name (2–80 characters)." }
            require(cleanPhone.length in 6..25) { "Please enter a valid phone number." }
            require(cleanDate.length in 4..30) { "Please enter your preferred travel date." }
            require(travelers in 1..20) { "Travelers must be between 1 and 20." }
            require(cleanNotes.length <= 500) { "Notes must be 500 characters or fewer." }

            val updates = mapOf<String, Any>(
                "travelerName" to cleanName,
                "phone" to cleanPhone,
                "travelDate" to cleanDate,
                "travelers" to travelers,
                "tier" to tier.name,
                "estimatedGbp" to estimatedGbp.coerceIn(50, 50000),
                "notes" to cleanNotes,
                "updatedAt" to FieldValue.serverTimestamp(),
            )
            db.collection("users")
                .document(uid)
                .collection("bookings")
                .document(bookingId)
                .update(updates)
                .await()
            Result.success(Unit)
        } catch (e: CancellationException) {
            throw e
        } catch (e: Exception) {
            handleFirestoreError(e, OperationType.UPDATE, docPath)
            Result.failure(e)
        }
    }

    suspend fun cancelBooking(userId: String, bookingId: String): Result<Unit> {
        val docPath = "users/$userId/bookings/$bookingId"
        return try {
            val uid = requireUserId(userId)
            require(bookingId.isNotBlank()) { "Booking ID is missing." }
            db.collection("users")
                .document(uid)
                .collection("bookings")
                .document(bookingId)
                .update(
                    mapOf(
                        "status" to BookingStatus.CANCELLED.name,
                        "updatedAt" to FieldValue.serverTimestamp(),
                    )
                )
                .await()
            Result.success(Unit)
        } catch (e: CancellationException) {
            throw e
        } catch (e: Exception) {
            handleFirestoreError(e, OperationType.UPDATE, docPath)
            Result.failure(e)
        }
    }

    suspend fun deleteBooking(userId: String, bookingId: String): Result<Unit> {
        val docPath = "users/$userId/bookings/$bookingId"
        return try {
            val uid = requireUserId(userId)
            require(bookingId.isNotBlank()) { "Booking ID is missing." }
            db.collection("users")
                .document(uid)
                .collection("bookings")
                .document(bookingId)
                .delete()
                .await()
            Result.success(Unit)
        } catch (e: CancellationException) {
            throw e
        } catch (e: Exception) {
            handleFirestoreError(e, OperationType.DELETE, docPath)
            Result.failure(e)
        }
    }

    suspend fun saveTrip(userId: String, tour: TourPackage): Result<Unit> {
        val docPath = "users/$userId/saved_trips/${tour.id}"
        return try {
            val uid = requireUserId(userId)
            val payload = mapOf<String, Any>(
                "userId" to uid,
                "tourId" to tour.id,
                "tourTitle" to tour.title.take(120),
                "region" to tour.region.take(60),
                "durationLabel" to tour.durationLabel.take(30),
                "priceGbp" to tour.startingPriceGbp.coerceIn(10, 50000),
                "createdAt" to FieldValue.serverTimestamp(),
            )
            db.collection("users")
                .document(uid)
                .collection("saved_trips")
                .document(tour.id)
                .set(payload)
                .await()
            Result.success(Unit)
        } catch (e: CancellationException) {
            throw e
        } catch (e: Exception) {
            handleFirestoreError(e, OperationType.CREATE, docPath)
            Result.failure(e)
        }
    }

    suspend fun removeSavedTrip(userId: String, tourId: String): Result<Unit> {
        val docPath = "users/$userId/saved_trips/$tourId"
        return try {
            val uid = requireUserId(userId)
            require(tourId.isNotBlank()) { "Tour ID is missing." }
            db.collection("users")
                .document(uid)
                .collection("saved_trips")
                .document(tourId)
                .delete()
                .await()
            Result.success(Unit)
        } catch (e: CancellationException) {
            throw e
        } catch (e: Exception) {
            handleFirestoreError(e, OperationType.DELETE, docPath)
            Result.failure(e)
        }
    }
}
