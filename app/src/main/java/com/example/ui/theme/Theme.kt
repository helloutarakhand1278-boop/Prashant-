package com.example.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Shapes
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp

private val DarkColorScheme = darkColorScheme(
    primary = PinePrimaryDarkTheme,
    onPrimary = OnPinePrimaryDarkTheme,
    primaryContainer = PineContainerDarkTheme,
    onPrimaryContainer = OnPineContainerDarkTheme,
    secondary = SaffronDarkTheme,
    onSecondary = OnSaffronDarkTheme,
    secondaryContainer = SaffronContainerDarkTheme,
    onSecondaryContainer = OnSaffronContainerDarkTheme,
    tertiary = RiverDarkTheme,
    onTertiary = OnRiverDarkTheme,
    tertiaryContainer = RiverContainerDarkTheme,
    onTertiaryContainer = OnRiverContainerDarkTheme,
    background = NightBackground,
    onBackground = NightOnSurface,
    surface = NightSurface,
    onSurface = NightOnSurface,
    surfaceVariant = NightSurfaceVariant,
    onSurfaceVariant = NightOnSurfaceMuted,
    outline = NightOutline,
    outlineVariant = NightOutlineVariant,
    error = Color(0xFFFFB4AB),
    onError = Color(0xFF690005),
)

private val LightColorScheme = lightColorScheme(
    primary = PinePrimary,
    onPrimary = Color.White,
    primaryContainer = PineContainerLight,
    onPrimaryContainer = OnPineContainerLight,
    secondary = SaffronSecondary,
    onSecondary = Color.White,
    secondaryContainer = SaffronContainerLight,
    onSecondaryContainer = OnSaffronContainerLight,
    tertiary = RiverTertiary,
    onTertiary = Color.White,
    tertiaryContainer = RiverContainerLight,
    onTertiaryContainer = OnRiverContainerLight,
    background = CreamBackground,
    onBackground = ForestInk,
    surface = WarmSurface,
    onSurface = ForestInk,
    surfaceVariant = SageSurfaceVariant,
    onSurfaceVariant = MutedPineText,
    outline = OutlineStone,
    outlineVariant = OutlineVariantStone,
    error = TerracottaError,
    onError = Color.White,
    errorContainer = ErrorContainerLight,
    onErrorContainer = Color(0xFF410002),
)

val AppShapes = Shapes(
    extraSmall = RoundedCornerShape(8.dp),
    small = RoundedCornerShape(12.dp),
    medium = RoundedCornerShape(18.dp),
    large = RoundedCornerShape(24.dp),
    extraLarge = RoundedCornerShape(30.dp),
)

@Composable
fun HelloUttarakhandTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    content: @Composable () -> Unit,
) {
    val colorScheme = if (darkTheme) DarkColorScheme else LightColorScheme
    MaterialTheme(
        colorScheme = colorScheme,
        typography = AppTypography,
        shapes = AppShapes,
        content = content,
    )
}
