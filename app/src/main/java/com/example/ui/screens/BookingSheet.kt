package com.example.ui.screens

import android.content.Intent
import android.net.Uri
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Add
import androidx.compose.material.icons.rounded.Call
import androidx.compose.material.icons.rounded.Chat
import androidx.compose.material.icons.rounded.DirectionsCar
import androidx.compose.material.icons.rounded.Groups
import androidx.compose.material.icons.rounded.Remove
import androidx.compose.material3.Button
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import com.example.R
import com.example.data.catalog.UttarakhandCatalog
import com.example.data.model.CabOption
import com.example.data.model.CurrencyMode
import com.example.data.model.HotelTier
import com.example.data.model.formatPrice
import com.example.data.model.formatTourEstimate
import com.example.ui.i18n.appStrings

data class BookingRequestDraft(
    val existingBookingId: String? = null,
    val tourId: String,
    val tourTitle: String,
    val basePriceGbp: Int,
    val initialTravelerName: String = "",
    val initialPhone: String = "",
    val initialTravelDate: String = "2027-05-15",
    val initialTravelers: Int = 1,
    val initialTier: HotelTier = HotelTier.STANDARD,
    val initialCab: CabOption = CabOption.SHARING,
    val initialNotes: String = "",
)

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun BookingSheet(
    draft: BookingRequestDraft,
    currency: CurrencyMode,
    defaultOpenWhatsApp: Boolean = true,
    isSubmitting: Boolean,
    onDismiss: () -> Unit,
    onSubmit: (
        travelerName: String,
        phone: String,
        travelDate: String,
        travelers: Int,
        tier: HotelTier,
        cabOption: CabOption,
        estimatedGbp: Int,
        notes: String,
        openWhatsApp: Boolean,
    ) -> Unit,
) {
    val s = appStrings()
    val context = LocalContext.current
    val primaryPhone = stringResource(R.string.company_phone_1)
    val sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true)

    var travelerName by remember(draft) { mutableStateOf(draft.initialTravelerName) }
    var phone by remember(draft) { mutableStateOf(draft.initialPhone) }
    var travelDate by remember(draft) { mutableStateOf(draft.initialTravelDate) }
    var travelers by remember(draft) { mutableIntStateOf(draft.initialTravelers.coerceIn(1, 20)) }
    var tier by remember(draft) { mutableStateOf(draft.initialTier) }
    var cabOption by remember(draft) { mutableStateOf(draft.initialCab) }
    var notes by remember(draft) { mutableStateOf(draft.initialNotes) }
    var validationError by remember(draft) { mutableStateOf<String?>(null) }

    val matchedTour = remember(draft.tourId) { UttarakhandCatalog.findById(draft.tourId) }
    val estimatedGbp = remember(draft.basePriceGbp, matchedTour, travelers, tier, cabOption) {
        matchedTour?.estimateTotalGbp(travelers, tier, cabOption)
            ?: (draft.basePriceGbp * travelers * tier.multiplier * cabOption.multiplier).toInt().coerceIn(50, 50000)
    }
    val formattedEstimate = remember(matchedTour, estimatedGbp, travelers, tier, cabOption, currency) {
        if (matchedTour != null) {
            formatTourEstimate(matchedTour, travelers, tier, currency, cabOption)
        } else {
            formatPrice(estimatedGbp, currency)
        }
    }

    fun validateAndSubmit(openWhatsApp: Boolean) {
        val nameClean = travelerName.trim()
        val phoneClean = phone.trim()
        val phoneDigits = phoneClean.filter { it.isDigit() }
        val dateClean = travelDate.trim()
        when {
            nameClean.length !in 2..80 ->
                validationError = "Enter your full name (2–80 characters)."
            phoneDigits.length !in 7..15 ->
                validationError = "Enter a valid 10-digit mobile / WhatsApp number."
            dateClean.length !in 4..30 ->
                validationError = "Enter a preferred start date."
            else -> onSubmit(
                nameClean,
                phoneClean,
                dateClean,
                travelers,
                tier,
                cabOption,
                estimatedGbp,
                notes.trim(),
                openWhatsApp,
            )
        }
    }

    ModalBottomSheet(
        onDismissRequest = onDismiss,
        sheetState = sheetState,
        containerColor = MaterialTheme.colorScheme.surface,
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .verticalScroll(rememberScrollState())
                .navigationBarsPadding()
                .padding(horizontal = 20.dp)
                .padding(bottom = 24.dp),
            verticalArrangement = Arrangement.spacedBy(14.dp),
        ) {
            Text(
                text = if (draft.existingBookingId != null) s.bookingUpdateTitle else s.bookingRequestTitle,
                style = MaterialTheme.typography.headlineSmall,
                color = MaterialTheme.colorScheme.onSurface,
            )
            Surface(
                color = MaterialTheme.colorScheme.primaryContainer.copy(alpha = 0.55f),
                shape = RoundedCornerShape(12.dp),
                modifier = Modifier.fillMaxWidth(),
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(12.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            text = draft.tourTitle,
                            style = MaterialTheme.typography.titleSmall,
                            color = MaterialTheme.colorScheme.onPrimaryContainer,
                        )
                        Text(
                            text = "$travelers ${s.guestsWord} · ${s.tierName(tier)} · ${s.cabName(cabOption)}",
                            style = MaterialTheme.typography.bodySmall,
                            color = MaterialTheme.colorScheme.onPrimaryContainer.copy(alpha = 0.8f),
                        )
                    }
                    Text(
                        text = formattedEstimate,
                        style = MaterialTheme.typography.titleMedium,
                        color = MaterialTheme.colorScheme.primary,
                        fontWeight = FontWeight.Bold,
                    )
                }
            }

            OutlinedTextField(
                value = travelerName,
                onValueChange = {
                    travelerName = it
                    validationError = null
                },
                label = { Text(s.fieldFullName) },
                singleLine = true,
                modifier = Modifier
                    .fillMaxWidth()
                    .testTag("booking_name_input"),
            )

            OutlinedTextField(
                value = phone,
                onValueChange = {
                    phone = it
                    validationError = null
                },
                label = { Text(s.fieldPhone) },
                singleLine = true,
                keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Phone),
                modifier = Modifier
                    .fillMaxWidth()
                    .testTag("booking_phone_input"),
            )

            OutlinedTextField(
                value = travelDate,
                onValueChange = {
                    travelDate = it
                    validationError = null
                },
                label = { Text(s.fieldStartDate) },
                singleLine = true,
                modifier = Modifier
                    .fillMaxWidth()
                    .testTag("booking_date_input"),
            )

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Text(s.labelTravelers, style = MaterialTheme.typography.titleSmall)
                Row(verticalAlignment = Alignment.CenterVertically) {
                    IconButton(
                        onClick = { if (travelers > 1) travelers-- },
                        enabled = travelers > 1,
                        modifier = Modifier.testTag("booking_travelers_minus"),
                    ) {
                        Icon(Icons.Rounded.Remove, contentDescription = "Remove traveler")
                    }
                    Text("$travelers", style = MaterialTheme.typography.titleMedium)
                    IconButton(
                        onClick = { if (travelers < 20) travelers++ },
                        enabled = travelers < 20,
                        modifier = Modifier.testTag("booking_travelers_plus"),
                    ) {
                        Icon(Icons.Rounded.Add, contentDescription = "Add traveler")
                    }
                }
            }

            Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                Text(s.stayTierTitle, style = MaterialTheme.typography.titleSmall)
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    HotelTier.entries.forEach { option ->
                        FilterChip(
                            selected = tier == option,
                            onClick = { tier = option },
                            label = { Text(s.tierName(option)) },
                            colors = FilterChipDefaults.filterChipColors(
                                selectedContainerColor = MaterialTheme.colorScheme.primary,
                                selectedLabelColor = MaterialTheme.colorScheme.onPrimary,
                            ),
                            modifier = Modifier.testTag("booking_tier_${option.name}"),
                        )
                    }
                }
            }

            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Text(s.cabOptionTitle, style = MaterialTheme.typography.titleSmall)
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(10.dp),
                ) {
                    CabOption.entries.forEach { cab ->
                        val isSelected = cabOption == cab
                        val optionEstimate = if (matchedTour != null) {
                            formatTourEstimate(matchedTour, travelers, tier, currency, cab)
                        } else {
                            val est = (draft.basePriceGbp * travelers * tier.multiplier * cab.multiplier).toInt().coerceIn(50, 50000)
                            formatPrice(est, currency)
                        }
                        Surface(
                            onClick = { cabOption = cab },
                            shape = RoundedCornerShape(12.dp),
                            color = if (isSelected) {
                                MaterialTheme.colorScheme.primaryContainer
                            } else {
                                MaterialTheme.colorScheme.surface
                            },
                            border = androidx.compose.foundation.BorderStroke(
                                width = if (isSelected) 2.dp else 1.dp,
                                color = if (isSelected) {
                                    MaterialTheme.colorScheme.primary
                                } else {
                                    MaterialTheme.colorScheme.outlineVariant
                                },
                            ),
                            modifier = Modifier
                                .weight(1f)
                                .testTag("booking_cab_${cab.name}"),
                        ) {
                            Column(
                                modifier = Modifier.padding(horizontal = 12.dp, vertical = 10.dp),
                                verticalArrangement = Arrangement.spacedBy(3.dp),
                            ) {
                                Row(
                                    verticalAlignment = Alignment.CenterVertically,
                                    horizontalArrangement = Arrangement.spacedBy(6.dp),
                                ) {
                                    Icon(
                                        imageVector = if (cab == CabOption.SHARING) {
                                            Icons.Rounded.Groups
                                        } else {
                                            Icons.Rounded.DirectionsCar
                                        },
                                        contentDescription = null,
                                        tint = if (isSelected) {
                                            MaterialTheme.colorScheme.primary
                                        } else {
                                            MaterialTheme.colorScheme.onSurfaceVariant
                                        },
                                        modifier = Modifier.size(16.dp),
                                    )
                                    Text(
                                        text = s.cabName(cab),
                                        style = MaterialTheme.typography.labelLarge,
                                        color = if (isSelected) {
                                            MaterialTheme.colorScheme.onPrimaryContainer
                                        } else {
                                            MaterialTheme.colorScheme.onSurface
                                        },
                                        fontWeight = FontWeight.SemiBold,
                                    )
                                }
                                Text(
                                    text = optionEstimate,
                                    style = MaterialTheme.typography.titleSmall,
                                    color = MaterialTheme.colorScheme.primary,
                                    fontWeight = FontWeight.Bold,
                                )
                            }
                        }
                    }
                }
            }

            OutlinedTextField(
                value = notes,
                onValueChange = {
                    if (it.length <= 500) notes = it
                    validationError = null
                },
                label = { Text(s.fieldNotes) },
                supportingText = { Text("${notes.length}/500") },
                minLines = 2,
                maxLines = 4,
                modifier = Modifier
                    .fillMaxWidth()
                    .testTag("booking_notes_input"),
            )

            if (validationError != null) {
                Text(
                    text = validationError!!,
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.error,
                )
            }

            Spacer(modifier = Modifier.height(4.dp))
            Button(
                onClick = { validateAndSubmit(openWhatsApp = draft.existingBookingId == null && defaultOpenWhatsApp) },
                enabled = !isSubmitting,
                shape = MaterialTheme.shapes.small,
                modifier = Modifier
                    .fillMaxWidth()
                    .heightIn(min = 52.dp)
                    .testTag("submit_booking_button"),
            ) {
                if (isSubmitting) {
                    CircularProgressIndicator(
                        modifier = Modifier.size(22.dp),
                        color = MaterialTheme.colorScheme.onPrimary,
                        strokeWidth = 2.dp,
                    )
                } else {
                    Icon(
                        imageVector = Icons.Rounded.Chat,
                        contentDescription = null,
                        modifier = Modifier.size(18.dp),
                    )
                    Spacer(modifier = Modifier.width(8.dp))
                    Text(
                        text = if (draft.existingBookingId != null) {
                            s.saveChangesCta
                        } else if (defaultOpenWhatsApp) {
                            "${s.saveAndWhatsAppCta} · $formattedEstimate"
                        } else {
                            "${s.saveOnlyCta} · $formattedEstimate"
                        },
                        style = MaterialTheme.typography.labelLarge,
                    )
                }
            }
            if (draft.existingBookingId == null) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(10.dp),
                ) {
                    OutlinedButton(
                        onClick = { validateAndSubmit(openWhatsApp = false) },
                        enabled = !isSubmitting,
                        shape = MaterialTheme.shapes.small,
                        modifier = Modifier
                            .weight(1f)
                            .heightIn(min = 48.dp)
                            .testTag("save_booking_local_button"),
                    ) {
                        Text(s.saveOnlyCta)
                    }
                    OutlinedButton(
                        onClick = {
                            val dialUri = Uri.parse("tel:${primaryPhone.replace(" ", "")}")
                            runCatching { context.startActivity(Intent(Intent.ACTION_DIAL, dialUri)) }
                        },
                        shape = MaterialTheme.shapes.small,
                        modifier = Modifier
                            .weight(1f)
                            .heightIn(min = 48.dp)
                            .testTag("booking_direct_call_button"),
                    ) {
                        Icon(Icons.Rounded.Call, contentDescription = null, modifier = Modifier.size(18.dp))
                        Spacer(modifier = Modifier.width(6.dp))
                        Text(s.callDeskCta)
                    }
                }
            }
        }
    }
}
