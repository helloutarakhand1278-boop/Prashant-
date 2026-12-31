package com.example

import android.content.Intent
import android.net.Uri
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawing
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.Explore
import androidx.compose.material.icons.outlined.Luggage
import androidx.compose.material.icons.outlined.MenuBook
import androidx.compose.material.icons.outlined.SupportAgent
import androidx.compose.material.icons.rounded.Explore
import androidx.compose.material.icons.rounded.Luggage
import androidx.compose.material.icons.rounded.MenuBook
import androidx.compose.material.icons.rounded.SupportAgent
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationRail
import androidx.compose.material3.NavigationRailItem
import androidx.compose.material3.Scaffold
import androidx.compose.material3.SnackbarHost
import androidx.compose.material3.SnackbarHostState
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewmodel.compose.viewModel
import com.example.data.catalog.UttarakhandCatalog
import com.example.data.firebase.UiState
import com.example.data.local.LocalTripStore
import com.example.data.model.TourPackage
import com.example.data.model.formatPrice
import com.example.data.model.formatTourEstimate
import com.example.ui.screens.BookingRequestDraft
import com.example.ui.screens.BookingSheet
import com.example.ui.screens.ContactScreen
import com.example.ui.screens.ExploreScreen
import com.example.ui.screens.GuideScreen
import com.example.ui.screens.MyTripsScreen
import com.example.ui.screens.TourDetailScreen
import com.example.ui.theme.HelloUttarakhandTheme
import com.example.ui.viewmodel.CatalogViewModel
import kotlinx.coroutines.launch

enum class AppDestination(
    val labelRes: Int,
    val selectedIcon: ImageVector,
    val unselectedIcon: ImageVector,
    val testTag: String,
) {
    EXPLORE(R.string.nav_explore, Icons.Rounded.Explore, Icons.Outlined.Explore, "nav_explore"),
    TRIPS(R.string.nav_trips, Icons.Rounded.Luggage, Icons.Outlined.Luggage, "nav_trips"),
    GUIDE(R.string.nav_guide, Icons.Rounded.MenuBook, Icons.Outlined.MenuBook, "nav_guide"),
    CONTACT(R.string.nav_contact, Icons.Rounded.SupportAgent, Icons.Outlined.SupportAgent, "nav_contact"),
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            HelloUttarakhandTheme {
                HelloUttarakhandApp()
            }
        }
    }
}

@Composable
fun HelloUttarakhandApp(
    catalogViewModel: CatalogViewModel = viewModel(),
) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val snackbarHostState = remember { SnackbarHostState() }
    val tripStore = remember(context) { LocalTripStore(context) }

    val catalogState by catalogViewModel.uiState.collectAsStateWithLifecycle()
    val profile by tripStore.profile.collectAsStateWithLifecycle()
    val bookings by tripStore.bookings.collectAsStateWithLifecycle()
    val savedTrips by tripStore.savedTrips.collectAsStateWithLifecycle()

    val savedTourIds = remember(savedTrips) {
        savedTrips.map { it.tourId }.toSet()
    }

    var currentDestination by remember { mutableStateOf(AppDestination.EXPLORE) }
    var selectedTour by remember { mutableStateOf<TourPackage?>(null) }
    var bookingDraft by remember { mutableStateOf<BookingRequestDraft?>(null) }

    val showMessage: (String) -> Unit = { message ->
        scope.launch { snackbarHostState.showSnackbar(message) }
    }

    val handleMobileSignIn: (String, String) -> Result<Unit> = { name, phone ->
        tripStore.signInWithMobile(name, phone).map { saved ->
            showMessage("Welcome, ${saved.name}! (${saved.phone})")
        }
    }

    val openCustomTrip: () -> Unit = {
        bookingDraft = BookingRequestDraft(
            tourId = UttarakhandCatalog.CUSTOM_TOUR_ID,
            tourTitle = UttarakhandCatalog.CUSTOM_TOUR_TITLE,
            basePriceGbp = 260,
            initialTravelerName = profile?.name.orEmpty(),
            initialPhone = profile?.phone.orEmpty(),
            initialNotes = "Tell us the destinations & pace you'd love (e.g., Badrinath + Kalpeshwar + Satopanth).",
        )
    }

    val toggleSaveTour: (TourPackage) -> Unit = { tour ->
        val nowSaved = tripStore.toggleSavedTrip(tour)
        showMessage(if (nowSaved) "Saved ${tour.title}" else "Removed from saved trips")
    }

    val activeTour = selectedTour
    if (activeTour != null) {
        TourDetailScreen(
            tour = activeTour,
            currency = catalogState.currency,
            isSaved = activeTour.id in savedTourIds,
            snackbarHostState = snackbarHostState,
            onBack = { selectedTour = null },
            onToggleSave = { toggleSaveTour(activeTour) },
            onBookNow = { travelers, tier, cabOption, _ ->
                bookingDraft = BookingRequestDraft(
                    tourId = activeTour.id,
                    tourTitle = activeTour.title,
                    basePriceGbp = activeTour.startingPriceGbp,
                    initialTravelerName = profile?.name.orEmpty(),
                    initialPhone = profile?.phone.orEmpty(),
                    initialTravelers = travelers,
                    initialTier = tier,
                    initialCab = cabOption,
                )
            },
        )
    } else {
        BoxWithConstraints(modifier = Modifier.fillMaxSize()) {
            val useNavRail = maxWidth >= 600.dp

            Scaffold(
                containerColor = MaterialTheme.colorScheme.background,
                contentWindowInsets = WindowInsets.safeDrawing,
                snackbarHost = { SnackbarHost(snackbarHostState) },
                bottomBar = {
                    if (!useNavRail) {
                        NavigationBar(
                            containerColor = MaterialTheme.colorScheme.surface,
                        ) {
                            AppDestination.entries.forEach { dest ->
                                val selected = dest == currentDestination
                                NavigationBarItem(
                                    selected = selected,
                                    onClick = { currentDestination = dest },
                                    icon = {
                                        Icon(
                                            imageVector = if (selected) dest.selectedIcon else dest.unselectedIcon,
                                            contentDescription = stringResource(dest.labelRes),
                                        )
                                    },
                                    label = { Text(stringResource(dest.labelRes)) },
                                    modifier = Modifier.testTag(dest.testTag),
                                )
                            }
                        }
                    }
                },
            ) { innerPadding ->
                Row(
                    modifier = Modifier
                        .fillMaxSize()
                        .padding(innerPadding),
                ) {
                    if (useNavRail) {
                        NavigationRail(
                            containerColor = MaterialTheme.colorScheme.surface,
                        ) {
                            AppDestination.entries.forEach { dest ->
                                val selected = dest == currentDestination
                                NavigationRailItem(
                                    selected = selected,
                                    onClick = { currentDestination = dest },
                                    icon = {
                                        Icon(
                                            imageVector = if (selected) dest.selectedIcon else dest.unselectedIcon,
                                            contentDescription = stringResource(dest.labelRes),
                                        )
                                    },
                                    label = { Text(stringResource(dest.labelRes)) },
                                    modifier = Modifier.testTag(dest.testTag),
                                )
                            }
                        }
                    }

                    Box(
                        modifier = Modifier
                            .weight(1f)
                            .fillMaxSize(),
                    ) {
                        when (currentDestination) {
                            AppDestination.EXPLORE -> ExploreScreen(
                                uiState = catalogState,
                                savedTourIds = savedTourIds,
                                onSearchChange = catalogViewModel::updateSearchQuery,
                                onCategorySelected = catalogViewModel::selectCategory,
                                onToggleCurrency = catalogViewModel::toggleCurrency,
                                onTourClick = { selectedTour = it },
                                onToggleSave = toggleSaveTour,
                                onPlanCustomTrip = openCustomTrip,
                            )

                            AppDestination.TRIPS -> MyTripsScreen(
                                profile = profile,
                                currency = catalogState.currency,
                                bookingsState = UiState.Success(bookings),
                                savedTripsState = UiState.Success(savedTrips),
                                onContinueWithMobile = handleMobileSignIn,
                                onExploreClick = { currentDestination = AppDestination.EXPLORE },
                                onTourClick = { selectedTour = it },
                                onEditBooking = { booking ->
                                    val basePrice = UttarakhandCatalog.findById(booking.tourId)?.startingPriceGbp
                                        ?: (booking.estimatedGbp / booking.travelers.coerceAtLeast(1L)).toInt()
                                    bookingDraft = BookingRequestDraft(
                                        existingBookingId = booking.id,
                                        tourId = booking.tourId,
                                        tourTitle = booking.tourTitle,
                                        basePriceGbp = basePrice.coerceAtLeast(50),
                                        initialTravelerName = booking.travelerName,
                                        initialPhone = booking.phone,
                                        initialTravelDate = booking.travelDate,
                                        initialTravelers = booking.travelers.toInt().coerceIn(1, 20),
                                        initialTier = booking.tierEnum,
                                        initialCab = booking.cabEnum,
                                        initialNotes = booking.notes,
                                    )
                                },
                                onCancelBooking = { booking ->
                                    tripStore.cancelBooking(booking.id)
                                    showMessage("Booking inquiry cancelled.")
                                },
                                onDeleteBooking = { booking ->
                                    tripStore.deleteBooking(booking.id)
                                    showMessage("Booking removed.")
                                },
                                onRemoveSavedTrip = { tourId ->
                                    tripStore.removeSavedTrip(tourId)
                                    showMessage("Removed from saved trips.")
                                },
                            )

                            AppDestination.GUIDE -> GuideScreen(
                                checkedPackingIds = catalogState.checkedPackingIds,
                                onTogglePackingItem = catalogViewModel::togglePackingItem,
                            )

                            AppDestination.CONTACT -> ContactScreen(
                                profile = profile,
                                onContinueWithMobile = handleMobileSignIn,
                                onSignOut = {
                                    tripStore.signOut()
                                    showMessage("Signed out. Enter another mobile number anytime.")
                                },
                                onPlanCustomTrip = openCustomTrip,
                            )
                        }
                    }
                }
            }
        }
    }

    bookingDraft?.let { draft ->
        BookingSheet(
            draft = draft,
            currency = catalogState.currency,
            isSubmitting = false,
            onDismiss = { bookingDraft = null },
            onSubmit = { name, phone, travelDate, travelers, tier, cabOption, estimatedGbp, notes, openWhatsApp ->
                // Save traveler mobile profile automatically on first inquiry
                if (profile == null) {
                    tripStore.signInWithMobile(name, phone)
                }
                val existingId = draft.existingBookingId
                if (existingId != null) {
                    tripStore.updatePendingBooking(
                        bookingId = existingId,
                        travelerName = name,
                        phone = phone,
                        travelDate = travelDate,
                        travelers = travelers,
                        tier = tier,
                        estimatedGbp = estimatedGbp,
                        notes = notes,
                        cabOption = cabOption,
                    )
                    bookingDraft = null
                    showMessage("Booking inquiry updated!")
                } else {
                    tripStore.createBooking(
                        tourId = draft.tourId,
                        tourTitle = draft.tourTitle,
                        travelerName = name,
                        phone = phone,
                        travelDate = travelDate,
                        travelers = travelers,
                        tier = tier,
                        estimatedGbp = estimatedGbp,
                        notes = notes,
                        cabOption = cabOption,
                    )
                    bookingDraft = null
                    selectedTour = null
                    currentDestination = AppDestination.TRIPS
                    if (openWhatsApp) {
                        val matchedTour = UttarakhandCatalog.findById(draft.tourId)
                        val estLabel = if (matchedTour != null) {
                            formatTourEstimate(matchedTour, travelers, tier, catalogState.currency, cabOption)
                        } else {
                            formatPrice(estimatedGbp, catalogState.currency)
                        }
                        val waMsg = buildString {
                            appendLine("Hello hello_uttarakhand! I want to book:")
                            appendLine("Tour: ${draft.tourTitle}")
                            appendLine("Name: $name")
                            appendLine("Mobile: $phone")
                            appendLine("Start Date: $travelDate")
                            appendLine("Travelers: $travelers")
                            appendLine("Tier: ${tier.displayName}")
                            appendLine("Cab: ${cabOption.displayName}")
                            appendLine("Est. Total: $estLabel")
                            if (notes.isNotBlank()) appendLine("Notes: $notes")
                        }
                        val waUri = Uri.parse("https://wa.me/918958952535?text=${Uri.encode(waMsg)}")
                        runCatching { context.startActivity(Intent(Intent.ACTION_VIEW, waUri)) }
                        showMessage("Inquiry saved! Opening WhatsApp...")
                    } else {
                        showMessage("Inquiry saved in My Trips!")
                    }
                }
            },
        )
    }
}
