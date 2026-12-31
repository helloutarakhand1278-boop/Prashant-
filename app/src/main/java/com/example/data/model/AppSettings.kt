package com.example.data.model

enum class AppLanguage(
    val code: String,
    val nativeName: String,
    val englishName: String,
) {
    ENGLISH("en", "English", "English"),
    HINDI("hi", "हिन्दी", "Hindi"),
    BENGALI("bn", "বাংলা", "Bengali");

    companion object {
        fun fromCode(code: String?): AppLanguage =
            entries.firstOrNull { it.code == code } ?: ENGLISH
    }
}

enum class AppThemeMode {
    SYSTEM,
    LIGHT,
    DARK;

    companion object {
        fun fromRaw(raw: String?): AppThemeMode =
            entries.firstOrNull { it.name == raw } ?: SYSTEM
    }
}

data class AppSettings(
    val language: AppLanguage = AppLanguage.ENGLISH,
    val themeMode: AppThemeMode = AppThemeMode.SYSTEM,
    val defaultCab: CabOption = CabOption.SHARING,
    val defaultTier: HotelTier = HotelTier.STANDARD,
    val largeText: Boolean = false,
    val showDistanceKm: Boolean = true,
    val autoOpenWhatsApp: Boolean = true,
    val notificationsEnabled: Boolean = true,
)
