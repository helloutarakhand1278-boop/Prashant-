package com.example.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.BookmarkBorder
import androidx.compose.material.icons.rounded.CalendarToday
import androidx.compose.material.icons.rounded.DeleteOutline
import androidx.compose.material.icons.rounded.Edit
import androidx.compose.material.icons.rounded.Groups
import androidx.compose.material.icons.rounded.Luggage
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.SegmentedButton
import androidx.compose.material3.SegmentedButtonDefaults
import androidx.compose.material3.SingleChoiceSegmentedButtonRow
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.example.data.catalog.UttarakhandCatalog
import com.example.data.firebase.UiState
import com.example.data.model.Booking
import com.example.data.model.BookingStatus
import com.example.data.model.CurrencyMode
import com.example.data.model.SavedTrip
import com.example.data.model.TourPackage
import com.example.data.local.TravelerProfile
import com.example.data.model.formatPrice
import com.example.ui.components.EmptyStateView
import com.example.ui.components.MobileSignInCard
import com.example.ui.components.StatusBadge
import com.example.ui.components.TourPhoto

@Composable
fun MyTripsScreen(
    profile: TravelerProfile?,
    currency: CurrencyMode,
    bookingsState: UiState<List<Booking>>,
    savedTripsState: UiState<List<SavedTrip>>,
    onContinueWithMobile: (name: String, phone: String) -> Result<Unit>,
    onExploreClick: () -> Unit,
    onTourClick: (TourPackage) -> Unit,
    onEditBooking: (Booking) -> Unit,
    onCancelBooking: (Booking) -> Unit,
    onDeleteBooking: (Booking) -> Unit,
    onRemoveSavedTrip: (String) -> Unit,
    modifier: Modifier = Modifier,
) {
    var selectedTab by remember { mutableIntStateOf(0) }
    var bookingPendingCancel by remember { mutableStateOf<Booking?>(null) }
    var bookingPendingDelete by remember { mutableStateOf<Booking?>(null) }

    Box(modifier = modifier.fillMaxSize(), contentAlignment = Alignment.TopCenter) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .widthIn(max = 820.dp)
                .padding(horizontal = 16.dp),
        ) {
            Spacer(modifier = Modifier.height(14.dp))
            Text(
                text = "My Trips",
                style = MaterialTheme.typography.displaySmall,
                color = MaterialTheme.colorScheme.onBackground,
            )
            Text(
                text = if (profile != null) {
                    "${profile.name} · ${profile.phone}"
                } else {
                    "Your booking inquiries & saved Uttarakhand tours on this phone"
                },
                style = MaterialTheme.typography.bodyMedium,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
            )
            Spacer(modifier = Modifier.height(16.dp))

            if (profile == null) {
                MobileSignInCard(
                    title = "Continue with Mobile Number",
                    subtitle = "Enter your name and mobile number to save favorite yatras and manage your booking inquiries — no Google login or password needed.",
                    onContinueWithMobile = onContinueWithMobile,
                    modifier = Modifier.padding(top = 8.dp),
                )
            } else {
                SingleChoiceSegmentedButtonRow(
                    modifier = Modifier.fillMaxWidth(),
                ) {
                    val labels = listOf("Bookings", "Saved")
                    labels.forEachIndexed { index, label ->
                        SegmentedButton(
                            shape = SegmentedButtonDefaults.itemShape(index, labels.size),
                            selected = selectedTab == index,
                            onClick = { selectedTab = index },
                            modifier = Modifier.testTag("trips_tab_${label.lowercase()}"),
                        ) {
                            Text(label)
                        }
                    }
                }
                Spacer(modifier = Modifier.height(14.dp))

                if (selectedTab == 0) {
                    BookingsListContent(
                        state = bookingsState,
                        currency = currency,
                        onExploreClick = onExploreClick,
                        onEditBooking = onEditBooking,
                        onCancelClick = { bookingPendingCancel = it },
                        onDeleteClick = { bookingPendingDelete = it },
                    )
                } else {
                    SavedTripsContent(
                        state = savedTripsState,
                        currency = currency,
                        onExploreClick = onExploreClick,
                        onTourClick = onTourClick,
                        onRemoveSavedTrip = onRemoveSavedTrip,
                    )
                }
            }
        }
    }

    bookingPendingCancel?.let { target ->
        AlertDialog(
            onDismissRequest = { bookingPendingCancel = null },
            title = { Text("Cancel this inquiry?") },
            text = { Text("Your inquiry for ${target.tourTitle} will be marked as cancelled.") },
            confirmButton = {
                TextButton(
                    onClick = {
                        onCancelBooking(target)
                        bookingPendingCancel = null
                    },
                    modifier = Modifier.testTag("confirm_cancel_booking_button"),
                ) {
                    Text("Cancel Inquiry", color = MaterialTheme.colorScheme.error)
                }
            },
            dismissButton = {
                TextButton(onClick = { bookingPendingCancel = null }) {
                    Text("Keep")
                }
            },
        )
    }

    bookingPendingDelete?.let { target ->
        AlertDialog(
            onDismissRequest = { bookingPendingDelete = null },
            title = { Text("Delete booking record?") },
            text = { Text("Remove ${target.tourTitle} permanently from your trip history.") },
            confirmButton = {
                TextButton(
                    onClick = {
                        onDeleteBooking(target)
                        bookingPendingDelete = null
                    },
                    modifier = Modifier.testTag("confirm_delete_booking_button"),
                ) {
                    Text("Delete", color = MaterialTheme.colorScheme.error)
                }
            },
            dismissButton = {
                TextButton(onClick = { bookingPendingDelete = null }) {
                    Text("Keep")
                }
            },
        )
    }
}

@Composable
private fun BookingsListContent(
    state: UiState<List<Booking>>,
    currency: CurrencyMode,
    onExploreClick: () -> Unit,
    onEditBooking: (Booking) -> Unit,
    onCancelClick: (Booking) -> Unit,
    onDeleteClick: (Booking) -> Unit,
) {
    when (state) {
        is UiState.Loading -> {
            Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                CircularProgressIndicator()
            }
        }
        is UiState.Error -> {
            EmptyStateView(
                icon = Icons.Rounded.Luggage,
                title = "Couldn't load bookings",
                subtitle = state.message,
            )
        }
        is UiState.Success -> {
            if (state.data.isEmpty()) {
                EmptyStateView(
                    icon = Icons.Rounded.Luggage,
                    title = "No bookings yet",
                    subtitle = "Explore Kedarnath, Nainital, Rishikesh, and more to submit your first inquiry with hello_uttarakhand£.",
                    action = {
                        Button(
                            onClick = onExploreClick,
                            modifier = Modifier.testTag("empty_bookings_explore_button"),
                        ) {
                            Text("Explore Tours")
                        }
                    },
                )
            } else {
                LazyColumn(
                    contentPadding = PaddingValues(bottom = 24.dp),
                    verticalArrangement = Arrangement.spacedBy(12.dp),
                ) {
                    items(state.data, key = { it.id }) { booking ->
                        BookingCard(
                            booking = booking,
                            currency = currency,
                            onEdit = { onEditBooking(booking) },
                            onCancel = { onCancelClick(booking) },
                            onDelete = { onDeleteClick(booking) },
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun BookingCard(
    booking: Booking,
    currency: CurrencyMode,
    onEdit: () -> Unit,
    onCancel: () -> Unit,
    onDelete: () -> Unit,
) {
    val status = booking.statusEnum
    Card(
        modifier = Modifier
            .fillMaxWidth()
            .testTag("booking_card_${booking.id}"),
        shape = MaterialTheme.shapes.medium,
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp),
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.Top,
            ) {
                Column(modifier = Modifier.weight(1f)) {
                    Text(
                        text = booking.tourTitle,
                        style = MaterialTheme.typography.titleMedium,
                        color = MaterialTheme.colorScheme.onSurface,
                        maxLines = 2,
                        overflow = TextOverflow.Ellipsis,
                    )
                    Text(
                        text = "${booking.travelerName} · ${booking.phone}",
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                    )
                }
                StatusBadge(status = status)
            }

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(14.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(5.dp),
                ) {
                    Icon(
                        imageVector = Icons.Rounded.CalendarToday,
                        contentDescription = null,
                        tint = MaterialTheme.colorScheme.primary,
                        modifier = Modifier.size(14.dp),
                    )
                    Text(booking.travelDate, style = MaterialTheme.typography.bodySmall)
                }
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(5.dp),
                ) {
                    Icon(
                        imageVector = Icons.Rounded.Groups,
                        contentDescription = null,
                        tint = MaterialTheme.colorScheme.primary,
                        modifier = Modifier.size(14.dp),
                    )
                    Text(
                        "${booking.travelers} · ${booking.tierEnum.displayName} · ${booking.cabEnum.displayName}",
                        style = MaterialTheme.typography.bodySmall,
                    )
                }
            }

            if (booking.notes.isNotBlank()) {
                Surface(
                    color = MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.6f),
                    shape = RoundedCornerShape(10.dp),
                    modifier = Modifier.fillMaxWidth(),
                ) {
                    Text(
                        text = booking.notes,
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                        modifier = Modifier.padding(10.dp),
                    )
                }
            }

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Text(
                    text = formatPrice(booking.estimatedGbp, currency),
                    style = MaterialTheme.typography.titleMedium,
                    color = MaterialTheme.colorScheme.primary,
                    fontWeight = FontWeight.Bold,
                )
                Row(verticalAlignment = Alignment.CenterVertically) {
                    if (status == BookingStatus.PENDING) {
                        IconButton(
                            onClick = onEdit,
                            modifier = Modifier.testTag("edit_booking_${booking.id}"),
                        ) {
                            Icon(
                                imageVector = Icons.Rounded.Edit,
                                contentDescription = "Edit booking",
                                tint = MaterialTheme.colorScheme.primary,
                                modifier = Modifier.size(20.dp),
                            )
                        }
                        TextButton(
                            onClick = onCancel,
                            modifier = Modifier.testTag("cancel_booking_${booking.id}"),
                        ) {
                            Text("Cancel")
                        }
                    }
                    IconButton(
                        onClick = onDelete,
                        modifier = Modifier.testTag("delete_booking_${booking.id}"),
                    ) {
                        Icon(
                            imageVector = Icons.Rounded.DeleteOutline,
                            contentDescription = "Delete booking",
                            tint = MaterialTheme.colorScheme.error,
                            modifier = Modifier.size(20.dp),
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun SavedTripsContent(
    state: UiState<List<SavedTrip>>,
    currency: CurrencyMode,
    onExploreClick: () -> Unit,
    onTourClick: (TourPackage) -> Unit,
    onRemoveSavedTrip: (String) -> Unit,
) {
    when (state) {
        is UiState.Loading -> {
            Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                CircularProgressIndicator()
            }
        }
        is UiState.Error -> {
            EmptyStateView(
                icon = Icons.Outlined.BookmarkBorder,
                title = "Couldn't load saved trips",
                subtitle = state.message,
            )
        }
        is UiState.Success -> {
            if (state.data.isEmpty()) {
                EmptyStateView(
                    icon = Icons.Outlined.BookmarkBorder,
                    title = "Your wishlist is empty",
                    subtitle = "Tap the heart icon on any Uttarakhand tour to save it for later comparison.",
                    action = {
                        Button(
                            onClick = onExploreClick,
                            modifier = Modifier.testTag("empty_saved_explore_button"),
                        ) {
                            Text("Browse Tours")
                        }
                    },
                )
            } else {
                LazyColumn(
                    contentPadding = PaddingValues(bottom = 24.dp),
                    verticalArrangement = Arrangement.spacedBy(12.dp),
                ) {
                    items(state.data, key = { it.tourId }) { saved ->
                        val matchedTour = UttarakhandCatalog.findById(saved.tourId)
                        Card(
                            modifier = Modifier
                                .fillMaxWidth()
                                .clickable(enabled = matchedTour != null) {
                                    matchedTour?.let(onTourClick)
                                }
                                .testTag("saved_trip_${saved.tourId}"),
                            shape = MaterialTheme.shapes.medium,
                            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                            border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
                        ) {
                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .padding(12.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(12.dp),
                            ) {
                                if (matchedTour != null) {
                                    TourPhoto(
                                        imageRes = matchedTour.imageRes,
                                        contentDescription = saved.tourTitle,
                                        modifier = Modifier
                                            .size(72.dp)
                                            .clip(RoundedCornerShape(12.dp)),
                                    )
                                }
                                Column(modifier = Modifier.weight(1f)) {
                                    Text(
                                        text = saved.tourTitle,
                                        style = MaterialTheme.typography.titleMedium,
                                        maxLines = 1,
                                        overflow = TextOverflow.Ellipsis,
                                    )
                                    Text(
                                        text = "${saved.region} · ${saved.durationLabel}",
                                        style = MaterialTheme.typography.bodySmall,
                                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                                    )
                                    Text(
                                        text = "From ${formatPrice(saved.priceGbp, currency)}",
                                        style = MaterialTheme.typography.labelLarge,
                                        color = MaterialTheme.colorScheme.primary,
                                    )
                                }
                                IconButton(
                                    onClick = { onRemoveSavedTrip(saved.tourId) },
                                    modifier = Modifier.testTag("remove_saved_${saved.tourId}"),
                                ) {
                                    Icon(
                                        imageVector = Icons.Rounded.DeleteOutline,
                                        contentDescription = "Remove saved trip",
                                        tint = MaterialTheme.colorScheme.error,
                                    )
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
