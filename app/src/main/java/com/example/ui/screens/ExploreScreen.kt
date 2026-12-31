package com.example.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.Image
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.AutoAwesome
import androidx.compose.material.icons.rounded.Close
import androidx.compose.material.icons.rounded.Explore
import androidx.compose.material.icons.rounded.Search
import androidx.compose.material.icons.rounded.SupportAgent
import androidx.compose.material.icons.rounded.Verified
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.example.R
import com.example.data.model.TourCategory
import com.example.data.model.TourPackage
import com.example.ui.components.CurrencyTogglePill
import com.example.ui.components.EmptyStateView
import com.example.ui.components.FeaturedTourCard
import com.example.ui.components.TourListCard
import com.example.ui.components.TourPhoto
import com.example.ui.viewmodel.CatalogUiState

@Composable
fun ExploreScreen(
    uiState: CatalogUiState,
    savedTourIds: Set<String>,
    onSearchChange: (String) -> Unit,
    onCategorySelected: (TourCategory) -> Unit,
    onToggleCurrency: () -> Unit,
    onTourClick: (TourPackage) -> Unit,
    onToggleSave: (TourPackage) -> Unit,
    onPlanCustomTrip: () -> Unit,
    modifier: Modifier = Modifier,
) {
    Box(modifier = modifier.fillMaxSize(), contentAlignment = Alignment.TopCenter) {
        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .widthIn(max = 820.dp),
            contentPadding = PaddingValues(bottom = 28.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp),
        ) {
            // Editorial Hero Banner
            item(key = "hero") {
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .aspectRatio(16f / 11f),
                ) {
                    TourPhoto(
                        imageRes = R.drawable.img_hero_uttarakhand_1798645182207,
                        contentDescription = "Sunrise over the Uttarakhand Himalayas",
                        modifier = Modifier.fillMaxSize(),
                    )
                    Box(
                        modifier = Modifier
                            .fillMaxSize()
                            .background(
                                Brush.verticalGradient(
                                    colors = listOf(
                                        Color(0xFF06251E).copy(alpha = 0.58f),
                                        Color(0xFF06251E).copy(alpha = 0.25f),
                                        Color(0xFF06251E).copy(alpha = 0.88f),
                                    )
                                )
                            )
                    )

                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .align(Alignment.TopStart)
                            .padding(horizontal = 16.dp, vertical = 14.dp),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Surface(
                            shape = CircleShape,
                            color = Color.Black.copy(alpha = 0.42f),
                            border = BorderStroke(1.dp, Color.White.copy(alpha = 0.25f)),
                        ) {
                            Row(
                                modifier = Modifier.padding(horizontal = 12.dp, vertical = 7.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(6.dp),
                            ) {
                                Image(
                                    painter = painterResource(R.drawable.img_hello_uttarakhand_logo),
                                    contentDescription = "Hello Uttarakhand logo",
                                    modifier = Modifier
                                        .size(26.dp)
                                        .clip(CircleShape),
                                )
                                Text(
                                    text = stringResource(R.string.app_name),
                                    style = MaterialTheme.typography.labelLarge,
                                    color = Color.White,
                                )
                            }
                        }
                        CurrencyTogglePill(
                            currency = uiState.currency,
                            onToggle = onToggleCurrency,
                        )
                    }

                    Column(
                        modifier = Modifier
                            .align(Alignment.BottomStart)
                            .padding(horizontal = 20.dp, vertical = 20.dp),
                        verticalArrangement = Arrangement.spacedBy(6.dp),
                    ) {
                        Text(
                            text = "DEVBHOOMI · HIMALAYAN TOURS",
                            style = MaterialTheme.typography.labelSmall,
                            color = Color(0xFFFFD39B),
                            fontWeight = FontWeight.Bold,
                        )
                        Text(
                            text = "Explore Sacred Peaks & Emerald Valleys",
                            style = MaterialTheme.typography.displaySmall,
                            color = Color.White,
                        )
                        Text(
                            text = "Local-led yatras, lake retreats, rafting & bespoke treks crafted by hello_uttarakhand£.",
                            style = MaterialTheme.typography.bodyMedium,
                            color = Color.White.copy(alpha = 0.88f),
                        )
                    }
                }
            }

            // Trust strip
            item(key = "trust_strip") {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 16.dp),
                    horizontalArrangement = Arrangement.spacedBy(10.dp),
                ) {
                    TrustChip(Icons.Rounded.Verified, "Local Experts", Modifier.weight(1f))
                    TrustChip(Icons.Rounded.SupportAgent, "24/7 Support", Modifier.weight(1f))
                    TrustChip(Icons.Rounded.AutoAwesome, "Custom Plans", Modifier.weight(1f))
                }
            }

            // Search bar
            item(key = "search") {
                OutlinedTextField(
                    value = uiState.searchQuery,
                    onValueChange = onSearchChange,
                    placeholder = {
                        Text("Search Badrinath, Kalpeshwar, Satopanth...")
                    },
                    leadingIcon = {
                        Icon(
                            imageVector = Icons.Rounded.Search,
                            contentDescription = "Search tours",
                            tint = MaterialTheme.colorScheme.onSurfaceVariant,
                        )
                    },
                    trailingIcon = {
                        if (uiState.searchQuery.isNotEmpty()) {
                            IconButton(
                                onClick = { onSearchChange("") },
                                modifier = Modifier.testTag("clear_search_button"),
                            ) {
                                Icon(
                                    imageVector = Icons.Rounded.Close,
                                    contentDescription = "Clear search",
                                )
                            }
                        }
                    },
                    singleLine = true,
                    shape = RoundedCornerShape(16.dp),
                    colors = OutlinedTextFieldDefaults.colors(
                        focusedContainerColor = MaterialTheme.colorScheme.surface,
                        unfocusedContainerColor = MaterialTheme.colorScheme.surface,
                        focusedBorderColor = MaterialTheme.colorScheme.primary,
                        unfocusedBorderColor = MaterialTheme.colorScheme.outlineVariant,
                    ),
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 16.dp)
                        .testTag("explore_search_input"),
                )
            }

            // Category filter chips
            item(key = "categories") {
                LazyRow(
                    contentPadding = PaddingValues(horizontal = 16.dp),
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                ) {
                    items(TourCategory.entries, key = { it.name }) { category ->
                        val selected = category == uiState.selectedCategory
                        FilterChip(
                            selected = selected,
                            onClick = { onCategorySelected(category) },
                            label = {
                                Text(
                                    text = category.label,
                                    style = MaterialTheme.typography.labelMedium,
                                )
                            },
                            shape = CircleShape,
                            colors = FilterChipDefaults.filterChipColors(
                                selectedContainerColor = MaterialTheme.colorScheme.primary,
                                selectedLabelColor = MaterialTheme.colorScheme.onPrimary,
                                containerColor = MaterialTheme.colorScheme.surface,
                            ),
                            modifier = Modifier.testTag("category_chip_${category.name}"),
                        )
                    }
                }
            }

            // Featured carousel when unfiltered
            if (uiState.searchQuery.isBlank() && uiState.selectedCategory == TourCategory.ALL) {
                item(key = "featured_header") {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 16.dp),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.Bottom,
                    ) {
                        Column {
                            Text(
                                text = "Signature Journeys",
                                style = MaterialTheme.typography.headlineSmall,
                                color = MaterialTheme.colorScheme.onBackground,
                            )
                            Text(
                                text = "Most loved departures this season",
                                style = MaterialTheme.typography.bodySmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant,
                            )
                        }
                    }
                }
                item(key = "featured_carousel") {
                    LazyRow(
                        contentPadding = PaddingValues(horizontal = 16.dp),
                        horizontalArrangement = Arrangement.spacedBy(14.dp),
                    ) {
                        items(uiState.featuredTours, key = { "feat_${it.id}" }) { tour ->
                            FeaturedTourCard(
                                tour = tour,
                                currency = uiState.currency,
                                isSaved = tour.id in savedTourIds,
                                onClick = { onTourClick(tour) },
                                onToggleSave = { onToggleSave(tour) },
                            )
                        }
                    }
                }
            }

            // All packages header
            item(key = "all_header") {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 16.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Text(
                        text = if (uiState.selectedCategory == TourCategory.ALL && uiState.searchQuery.isBlank()) {
                            "All Uttarakhand Tours"
                        } else {
                            "${uiState.filteredTours.size} Matching Tours"
                        },
                        style = MaterialTheme.typography.headlineSmall,
                        color = MaterialTheme.colorScheme.onBackground,
                    )
                }
            }

            if (uiState.filteredTours.isEmpty()) {
                item(key = "empty_search") {
                    EmptyStateView(
                        icon = Icons.Rounded.Explore,
                        title = "No matching tours found",
                        subtitle = "Try another destination or let us craft a private Uttarakhand route just for you.",
                        action = {
                            Button(
                                onClick = onPlanCustomTrip,
                                modifier = Modifier.testTag("empty_custom_trip_button"),
                            ) {
                                Text(stringResource(R.string.custom_trip_cta))
                            }
                        },
                    )
                }
            } else {
                items(uiState.filteredTours, key = { it.id }) { tour ->
                    TourListCard(
                        tour = tour,
                        currency = uiState.currency,
                        isSaved = tour.id in savedTourIds,
                        onClick = { onTourClick(tour) },
                        onToggleSave = { onToggleSave(tour) },
                        modifier = Modifier.padding(horizontal = 16.dp),
                    )
                }
            }

            // Custom Trip Banner CTA
            item(key = "custom_banner") {
                Surface(
                    shape = MaterialTheme.shapes.large,
                    color = MaterialTheme.colorScheme.primary,
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 16.dp),
                ) {
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .background(
                                Brush.linearGradient(
                                    colors = listOf(
                                        MaterialTheme.colorScheme.primary,
                                        Color(0xFF15695A),
                                    )
                                )
                            )
                            .padding(20.dp),
                        verticalArrangement = Arrangement.spacedBy(8.dp),
                    ) {
                        Text(
                            text = "Planning a family yatra or honeymoon?",
                            style = MaterialTheme.typography.titleLarge,
                            color = MaterialTheme.colorScheme.onPrimary,
                        )
                        Text(
                            text = "Share your dates, group size, and dream stops. Our Rishikesh team builds custom itineraries within 24 hours.",
                            style = MaterialTheme.typography.bodyMedium,
                            color = MaterialTheme.colorScheme.onPrimary.copy(alpha = 0.88f),
                        )
                        Spacer(modifier = Modifier.height(4.dp))
                        Button(
                            onClick = onPlanCustomTrip,
                            colors = ButtonDefaults.buttonColors(
                                containerColor = MaterialTheme.colorScheme.secondary,
                                contentColor = MaterialTheme.colorScheme.onSecondary,
                            ),
                            shape = MaterialTheme.shapes.small,
                            modifier = Modifier.testTag("custom_trip_cta_button"),
                        ) {
                            Text(stringResource(R.string.custom_trip_cta))
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun TrustChip(
    icon: ImageVector,
    label: String,
    modifier: Modifier = Modifier,
) {
    Surface(
        shape = RoundedCornerShape(14.dp),
        color = MaterialTheme.colorScheme.surface,
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
        modifier = modifier,
    ) {
        Row(
            modifier = Modifier.padding(horizontal = 10.dp, vertical = 10.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.Center,
        ) {
            Box(
                modifier = Modifier
                    .size(22.dp)
                    .clip(CircleShape)
                    .background(MaterialTheme.colorScheme.primaryContainer),
                contentAlignment = Alignment.Center,
            ) {
                Icon(
                    imageVector = icon,
                    contentDescription = null,
                    tint = MaterialTheme.colorScheme.primary,
                    modifier = Modifier.size(13.dp),
                )
            }
            Spacer(modifier = Modifier.width(6.dp))
            Text(
                text = label,
                style = MaterialTheme.typography.labelSmall,
                color = MaterialTheme.colorScheme.onSurface,
                maxLines = 1,
            )
        }
    }
}
