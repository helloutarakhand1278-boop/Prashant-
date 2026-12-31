package com.example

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
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.key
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
import androidx.credentials.CredentialManager
import androidx.lifecycle.ViewModelProvider.AndroidViewModelFactory.Companion.APPLICATION_KEY
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.lifecycle.viewmodel.initializer
import androidx.lifecycle.viewmodel.viewModelFactory
import com.example.data.catalog.UttarakhandCatalog
import com.example.data.firebase.TripRepository
import com.example.data.firebase.UiState
import com.example.data.firebase.attemptAutoSignIn
import com.example.data.firebase.authStateFlow
import com.example.data.firebase.signOutGoogle
import com.example.data.model.Booking
import com.example.data.model.HotelTier
import com.example.data.model.SavedTrip
import com.example.data.model.TourPackage
import com.example.ui.screens.BookingRequestDraft
import com.example.ui.screens.BookingSheet
import com.example.ui.screens.ContactScreen
import com.example.ui.screens.ExploreScreen
import com.example.ui.screens.GuideScreen
import com.example.ui.screens.MyTripsScreen
import com.example.ui.screens.TourDetailScreen
import com.example.ui.theme.HelloUttarakhandTheme
import com.example.ui.viewmodel.CatalogViewModel
import com.example.ui.viewmodel.UserTripsViewModel
import com.google.firebase.Firebase
import com.google.firebase.FirebaseApp
import com.google.firebase.auth.FirebaseUser
import com.google.firebase.auth.auth
import com.google.firebase.firestore.FirebaseFirestore
import kotlinx.coroutines.flow.flowOf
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
    val credentialManager = remember(context) { CredentialManager.create(context) }
    val snackbarHostState = remember { SnackbarHostState() }

    val auth = remember(context) {
        if (FirebaseApp.getApps(context).isNotEmpty()) Firebase.auth else null
    }
    val currentUser by (auth?.authStateFlow() ?: flowOf(null))
        .collectAsStateWithLifecycle(initialValue = auth?.currentUser)

    // Attempt silent auto sign-in once on startup without blocking catalog browsing
    LaunchedEffect(auth) {
        if (auth != null) {
            attemptAutoSignIn(
                context = context,
                credentialManager = credentialManager,
                scope = scope,
            )
        }
    }

    val user = currentUser
    if (user != null) {
        key(user.uid) {
            val userTripsViewModel: UserTripsViewModel = viewModel(
                key = user.uid,
                factory = viewModelFactory {
                    initializer {
                        val app = checkNotNull(this[APPLICATION_KEY]) {
                            "APPLICATION_KEY missing from CreationExtras"
                        }
                        val databaseId = app.getString(R.string.firestore_database_id)
                        val db = FirebaseFirestore.getInstance(databaseId)
                        UserTripsViewModel(
                            repository = TripRepository(db),
                            currentUserId = user.uid,
                        )
                    }
                },
            )
            AuthenticatedOrBrowseShell(
                currentUser = user,
                catalogViewModel = catalogViewModel,
                userTripsViewModel = userTripsViewModel,
                snackbarHostState = snackbarHostState,
                onSignOut = {
                    signOutGoogle(credentialManager, scope) {
                        scope.launch { snackbarHostState.showSnackbar("Signed out cleanly.") }
                    }
                },
            )
        }
    } else {
        AuthenticatedOrBrowseShell(
            currentUser = null,
            catalogViewModel = catalogViewModel,
            userTripsViewModel = null,
            snackbarHostState = snackbarHostState,
            onSignOut = {},
        )
    }
}

@Composable
private fun AuthenticatedOrBrowseShell(
    currentUser: FirebaseUser?,
    catalogViewModel: CatalogViewModel,
    userTripsViewModel: UserTripsViewModel?,
    snackbarHostState: SnackbarHostState,
    onSignOut: () -> Unit,
) {
    val scope = rememberCoroutineScope()
    val catalogState by catalogViewModel.uiState.collectAsStateWithLifecycle()

    val bookingsState: UiState<List<Booking>> = if (userTripsViewModel != null) {
        userTripsViewModel.bookingsState.collectAsStateWithLifecycle().value
    } else {
        UiState.Success(emptyList())
    }
    val savedTripsState: UiState<List<SavedTrip>> = if (userTripsViewModel != null) {
        userTripsViewModel.savedTripsState.collectAsStateWithLifecycle().value
    } else {
        UiState.Success(emptyList())
    }
    val isSubmitting = if (userTripsViewModel != null) {
        userTripsViewModel.isSubmitting.collectAsStateWithLifecycle().value
    } else {
        false
    }

    val savedTourIds = remember(savedTripsState) {
        when (savedTripsState) {
            is UiState.Success -> savedTripsState.data.map { it.tourId }.toSet()
            else -> emptySet()
        }
    }

    var currentDestination by remember { mutableStateOf(AppDestination.EXPLORE) }
    var selectedTour by remember { mutableStateOf<TourPackage?>(null) }
    var bookingDraft by remember { mutableStateOf<BookingRequestDraft?>(null) }

    val showMessage: (String) -> Unit = { message ->
        scope.launch { snackbarHostState.showSnackbar(message) }
    }

    val openCustomTrip: () -> Unit = {
        bookingDraft = BookingRequestDraft(
            tourId = UttarakhandCatalog.CUSTOM_TOUR_ID,
            tourTitle = UttarakhandCatalog.CUSTOM_TOUR_TITLE,
            basePriceGbp = 260,
            initialTravelerName = currentUser?.displayName.orEmpty(),
            initialNotes = "Tell us the destinations & pace you'd love (e.g., Rishikesh + Auli + Chopta).",
        )
    }

    val toggleSaveTour: (TourPackage) -> Unit = { tour ->
        if (userTripsViewModel == null) {
            selectedTour = null
            currentDestination = AppDestination.TRIPS
            showMessage("Sign in with Google on My Trips to save favorites.")
        } else {
            val isSaved = tour.id in savedTourIds
            userTripsViewModel.toggleSavedTrip(tour, isSaved) { result ->
                result.onSuccess {
                    showMessage(if (isSaved) "Removed from saved trips" else "Saved ${tour.title}")
                }.onFailure { err ->
                    showMessage(err.localizedMessage ?: "Could not update wishlist.")
                }
            }
        }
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
            onBookNow = { travelers, tier, _ ->
                bookingDraft = BookingRequestDraft(
                    tourId = activeTour.id,
                    tourTitle = activeTour.title,
                    basePriceGbp = activeTour.startingPriceGbp,
                    initialTravelerName = currentUser?.displayName.orEmpty(),
                    initialTravelers = travelers,
                    initialTier = tier,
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

                    Box(modifier = Modifier.weight(1f).fillMaxSize()) {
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
                                isSignedIn = currentUser != null,
                                currency = catalogState.currency,
                                bookingsState = bookingsState,
                                savedTripsState = savedTripsState,
                                onAuthSuccess = { showMessage("Signed in! Your trips are now synced.") },
                                onAuthError = showMessage,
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
                                        initialNotes = booking.notes,
                                    )
                                },
                                onCancelBooking = { booking ->
                                    userTripsViewModel?.cancelBooking(booking.id) { result ->
                                        result.onSuccess { showMessage("Booking inquiry cancelled.") }
                                            .onFailure { showMessage(it.localizedMessage ?: "Failed to cancel booking.") }
                                    }
                                },
                                onDeleteBooking = { booking ->
                                    userTripsViewModel?.deleteBooking(booking.id) { result ->
                                        result.onSuccess { showMessage("Booking removed.") }
                                            .onFailure { showMessage(it.localizedMessage ?: "Failed to delete booking.") }
                                    }
                                },
                                onRemoveSavedTrip = { tourId ->
                                    userTripsViewModel?.removeSavedTrip(tourId) { result ->
                                        result.onSuccess { showMessage("Removed from saved trips.") }
                                            .onFailure { showMessage(it.localizedMessage ?: "Failed to remove trip.") }
                                    }
                                },
                            )

                            AppDestination.GUIDE -> GuideScreen(
                                checkedPackingIds = catalogState.checkedPackingIds,
                                onTogglePackingItem = catalogViewModel::togglePackingItem,
                            )

                            AppDestination.CONTACT -> ContactScreen(
                                currentUser = currentUser,
                                onAuthSuccess = { showMessage("Signed in to hello_uttarakhand£.") },
                                onAuthError = showMessage,
                                onSignOut = onSignOut,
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
            isSignedIn = currentUser != null,
            isSubmitting = isSubmitting,
            onDismiss = { bookingDraft = null },
            onAuthSuccess = { showMessage("Signed in! You can now submit your inquiry.") },
            onAuthError = showMessage,
            onSubmit = { name, phone, travelDate, travelers, tier, estimatedGbp, notes ->
                val vm = userTripsViewModel ?: return@BookingSheet
                val existingId = draft.existingBookingId
                if (existingId != null) {
                    vm.updateBooking(
                        bookingId = existingId,
                        travelerName = name,
                        phone = phone,
                        travelDate = travelDate,
                        travelers = travelers,
                        tier = tier,
                        estimatedGbp = estimatedGbp,
                        notes = notes,
                    ) { result ->
                        result.onSuccess {
                            bookingDraft = null
                            showMessage("Booking inquiry updated!")
                        }.onFailure { err ->
                            showMessage(err.localizedMessage ?: "Could not update inquiry.")
                        }
                    }
                } else {
                    vm.submitBooking(
                        tourId = draft.tourId,
                        tourTitle = draft.tourTitle,
                        travelerName = name,
                        phone = phone,
                        travelDate = travelDate,
                        travelers = travelers,
                        tier = tier,
                        estimatedGbp = estimatedGbp,
                        notes = notes,
                    ) { result ->
                        result.onSuccess {
                            bookingDraft = null
                            selectedTour = null
                            currentDestination = AppDestination.TRIPS
                            showMessage("Inquiry sent! Our Rishikesh team will reach out soon.")
                        }.onFailure { err ->
                            showMessage(err.localizedMessage ?: "Could not submit inquiry.")
                        }
                    }
                }
            },
        )
    }
}
