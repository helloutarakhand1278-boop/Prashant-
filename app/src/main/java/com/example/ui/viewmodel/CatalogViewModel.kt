package com.example.ui.viewmodel

import androidx.lifecycle.ViewModel
import com.example.data.catalog.UttarakhandCatalog
import com.example.data.model.CurrencyMode
import com.example.data.model.TourCategory
import com.example.data.model.TourPackage
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update

data class CatalogUiState(
    val searchQuery: String = "",
    val selectedCategory: TourCategory = TourCategory.ALL,
    val currency: CurrencyMode = CurrencyMode.INR,
    val allTours: List<TourPackage> = UttarakhandCatalog.tours,
    val checkedPackingIds: Set<String> = emptySet(),
) {
    val featuredTours: List<TourPackage>
        get() = allTours.filter { it.featured }

    val filteredTours: List<TourPackage>
        get() = allTours.filter { tour ->
            val matchesCategory =
                selectedCategory == TourCategory.ALL || tour.category == selectedCategory
            val q = searchQuery.trim()
            val matchesQuery = q.isEmpty() ||
                tour.title.contains(q, ignoreCase = true) ||
                tour.region.contains(q, ignoreCase = true) ||
                tour.subtitle.contains(q, ignoreCase = true) ||
                tour.highlights.any { it.contains(q, ignoreCase = true) }
            matchesCategory && matchesQuery
        }
}

class CatalogViewModel : ViewModel() {
    private val _uiState = MutableStateFlow(CatalogUiState())
    val uiState: StateFlow<CatalogUiState> = _uiState.asStateFlow()

    fun updateSearchQuery(query: String) {
        _uiState.update { it.copy(searchQuery = query) }
    }

    fun selectCategory(category: TourCategory) {
        _uiState.update { it.copy(selectedCategory = category) }
    }

    fun toggleCurrency() {
        _uiState.update { state ->
            val next = if (state.currency == CurrencyMode.GBP) CurrencyMode.INR else CurrencyMode.GBP
            state.copy(currency = next)
        }
    }

    fun togglePackingItem(itemId: String) {
        _uiState.update { state ->
            val updated = if (itemId in state.checkedPackingIds) {
                state.checkedPackingIds - itemId
            } else {
                state.checkedPackingIds + itemId
            }
            state.copy(checkedPackingIds = updated)
        }
    }

    fun clearPackingItems() {
        _uiState.update { it.copy(checkedPackingIds = emptySet()) }
    }
}
