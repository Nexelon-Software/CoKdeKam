'use client'

import { useState, useMemo } from 'react'
import { Search, X, TrendingUp } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { CategoryChips } from '@/components/category-chips'
import { EventCard } from '@/components/event-card'
import { FilterSheet } from '@/components/filter-sheet'
import { BottomNav } from '@/components/bottom-nav'
import { mockEvents, slovakCities } from '@/lib/mock-data'
import { EventCategory, FilterState } from '@/lib/types'
import { cn } from '@/lib/utils'

const trendingSearches = [
  'Pohoda',
  'Koncerty Bratislava',
  'Festivaly leto 2026',
  'Street food',
  'TEDx',
]

const defaultFilters: FilterState = {
  categories: [],
  cities: [],
  dateRange: 'vsetko',
  priceRange: 'vsetko',
  location: 'vsetko',
  distance: undefined,
}

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const [selectedCategories, setSelectedCategories] = useState<EventCategory[]>([])
  const [filters, setFilters] = useState<FilterState>(defaultFilters)
  const [recentSearches, setRecentSearches] = useState<string[]>([
    'Grape Festival',
    'Jazzové koncerty',
  ])

  const filteredEvents = useMemo(() => {
    if (!query && selectedCategories.length === 0) return []
    
    return mockEvents.filter(event => {
      // Search query filter
      if (query) {
        const q = query.toLowerCase()
        const matchesSearch = 
          event.title.toLowerCase().includes(q) ||
          event.description.toLowerCase().includes(q) ||
          event.city.toLowerCase().includes(q) ||
          event.venue.toLowerCase().includes(q) ||
          event.category.toLowerCase().includes(q)
        if (!matchesSearch) return false
      }

      // Category filter
      if (selectedCategories.length > 0) {
        if (!selectedCategories.includes(event.category)) return false
      }

      // Additional filters
      if (filters.categories.length > 0 && !filters.categories.includes(event.category)) return false
      if (filters.cities.length > 0 && !filters.cities.includes(event.city)) return false
      if (filters.priceRange === 'zadarmo' && !event.isFree) return false
      if (filters.priceRange === 'platene' && event.isFree) return false
      if (filters.location === 'indoor' && !event.isIndoor) return false
      if (filters.location === 'outdoor' && event.isIndoor) return false

      return true
    })
  }, [query, selectedCategories, filters])

  const handleSearch = (searchQuery: string) => {
    setQuery(searchQuery)
    setIsSearchFocused(false)
    if (searchQuery && !recentSearches.includes(searchQuery)) {
      setRecentSearches(prev => [searchQuery, ...prev.slice(0, 4)])
    }
  }

  const handleCategoryToggle = (category: EventCategory) => {
    setSelectedCategories(prev => 
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    )
  }

  const clearSearch = () => {
    setQuery('')
  }

  const activeFiltersCount = 
    filters.categories.length +
    filters.cities.length +
    (filters.dateRange !== 'vsetko' ? 1 : 0) +
    (filters.priceRange !== 'vsetko' ? 1 : 0) +
    (filters.location !== 'vsetko' ? 1 : 0)

  const showResults = query || selectedCategories.length > 0

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="container max-w-2xl mx-auto px-4 py-4">
          <h1 className="text-xl font-bold mb-4">Hľadať</h1>
          
          {/* Search input */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Hľadaj eventy, miesta, mestá..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              className="pl-10 pr-10 h-12 bg-secondary border-0 rounded-xl text-base"
            />
            {query && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
                onClick={clearSearch}
              >
                <X className="h-4 w-4" />
                <span className="sr-only">Vymazať</span>
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="container max-w-2xl mx-auto px-4 py-4">
        {/* Search suggestions when focused */}
        {isSearchFocused && !query && (
          <div className="animate-in fade-in slide-in-from-top-2 duration-200">
            {/* Recent searches */}
            {recentSearches.length > 0 && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm font-semibold text-muted-foreground">Nedávne vyhľadávania</h2>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-xs h-auto p-0"
                    onClick={() => setRecentSearches([])}
                  >
                    Vymazať
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((search) => (
                    <button
                      key={search}
                      onClick={() => handleSearch(search)}
                      className="px-3 py-1.5 bg-secondary rounded-full text-sm hover:bg-secondary/80 transition-colors"
                    >
                      {search}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Trending searches */}
            <div className="mb-6">
              <h2 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                Trendy
              </h2>
              <div className="space-y-2">
                {trendingSearches.map((search, index) => (
                  <button
                    key={search}
                    onClick={() => handleSearch(search)}
                    className="flex items-center gap-3 w-full p-3 bg-card border border-border rounded-xl hover:border-primary/30 transition-colors text-left"
                  >
                    <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">
                      {index + 1}
                    </span>
                    <span className="font-medium">{search}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quick city selection */}
            <div>
              <h2 className="text-sm font-semibold text-muted-foreground mb-3">Mestá</h2>
              <div className="flex flex-wrap gap-2">
                {slovakCities.slice(0, 6).map((city) => (
                  <button
                    key={city}
                    onClick={() => handleSearch(city)}
                    className="px-3 py-1.5 bg-secondary rounded-full text-sm hover:bg-secondary/80 transition-colors"
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Results view */}
        {!isSearchFocused && (
          <>
            {/* Categories */}
            <section className="mb-4">
              <CategoryChips 
                selectedCategories={selectedCategories}
                onCategoryToggle={handleCategoryToggle}
              />
            </section>

            {/* Filters */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted-foreground">
                {showResults ? `${filteredEvents.length} výsledkov` : 'Zadaj hľadaný výraz'}
              </span>
              <FilterSheet 
                filters={filters}
                onFiltersChange={setFilters}
                activeFiltersCount={activeFiltersCount}
              />
            </div>

            {/* Results */}
            {showResults && (
              <div className="space-y-4">
                {filteredEvents.length === 0 ? (
                  <div className="text-center py-12">
                    <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-lg font-medium mb-2">Žiadne výsledky</p>
                    <p className="text-muted-foreground">
                      Skúste zmeniť hľadaný výraz alebo filtre
                    </p>
                  </div>
                ) : (
                  filteredEvents.map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))
                )}
              </div>
            )}

            {/* Empty state when no search */}
            {!showResults && (
              <div className="text-center py-12">
                <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-lg font-medium mb-2">Objavuj eventy</p>
                <p className="text-muted-foreground">
                  Použi vyhľadávanie alebo vyber kategóriu
                </p>
              </div>
            )}
          </>
        )}
      </main>

      <BottomNav />
    </div>
  )
}
