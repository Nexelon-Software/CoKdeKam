'use client'

import { useState, useMemo } from 'react'
import { Bell } from 'lucide-react'
import { Logo } from '@/components/logo'
import { SearchBar } from '@/components/search-bar'
import { CategoryChips } from '@/components/category-chips'
import { FeaturedCarousel } from '@/components/featured-carousel'
import { EventCard } from '@/components/event-card'
import { ViewToggle } from '@/components/view-toggle'
import { FilterSheet } from '@/components/filter-sheet'
import { Button } from '@/components/ui/button'
import { mockEvents } from '@/lib/mock-data'
import { EventCategory, FilterState } from '@/lib/types'

const defaultFilters: FilterState = {
  categories: [],
  cities: [],
  dateRange: 'vsetko',
  priceRange: 'vsetko',
  location: 'vsetko',
  distance: undefined,
}

export function HomeScreen() {
  const [view, setView] = useState<'list' | 'map'>('list')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategories, setSelectedCategories] = useState<EventCategory[]>([])
  const [filters, setFilters] = useState<FilterState>(defaultFilters)
  const [savedEvents, setSavedEvents] = useState<string[]>([])

  // Get featured/promoted events for carousel
  const featuredEvents = useMemo(() => 
    mockEvents.filter(e => e.isPromoted && (e.promotionType === 'spotlight' || e.promotionType === 'featured')),
    []
  )

  // Filter events based on all criteria
  const filteredEvents = useMemo(() => {
    return mockEvents.filter(event => {
      // Search query filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesSearch = 
          event.title.toLowerCase().includes(query) ||
          event.description.toLowerCase().includes(query) ||
          event.city.toLowerCase().includes(query) ||
          event.venue.toLowerCase().includes(query)
        if (!matchesSearch) return false
      }

      // Category filter (from chips)
      if (selectedCategories.length > 0) {
        if (!selectedCategories.includes(event.category)) return false
      }

      // Additional category filter (from filter sheet)
      if (filters.categories.length > 0) {
        if (!filters.categories.includes(event.category)) return false
      }

      // City filter
      if (filters.cities.length > 0) {
        if (!filters.cities.includes(event.city)) return false
      }

      // Price filter
      if (filters.priceRange === 'zadarmo' && !event.isFree) return false
      if (filters.priceRange === 'platene' && event.isFree) return false

      // Location filter
      if (filters.location === 'indoor' && !event.isIndoor) return false
      if (filters.location === 'outdoor' && event.isIndoor) return false

      return true
    })
  }, [searchQuery, selectedCategories, filters])

  // Sort events: promoted first, then by date
  const sortedEvents = useMemo(() => {
    return [...filteredEvents].sort((a, b) => {
      // Promoted events first
      if (a.isPromoted && !b.isPromoted) return -1
      if (!a.isPromoted && b.isPromoted) return 1
      
      // Then by promotion type
      const promotionOrder = { spotlight: 0, featured: 1, top: 2 }
      if (a.isPromoted && b.isPromoted) {
        const aOrder = a.promotionType ? promotionOrder[a.promotionType] : 3
        const bOrder = b.promotionType ? promotionOrder[b.promotionType] : 3
        if (aOrder !== bOrder) return aOrder - bOrder
      }

      // Then by date
      return new Date(a.date).getTime() - new Date(b.date).getTime()
    })
  }, [filteredEvents])

  const handleCategoryToggle = (category: EventCategory) => {
    setSelectedCategories(prev => 
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    )
  }

  const handleSaveEvent = (eventId: string) => {
    setSavedEvents(prev => 
      prev.includes(eventId)
        ? prev.filter(id => id !== eventId)
        : [...prev, eventId]
    )
  }

  const activeFiltersCount = 
    filters.categories.length +
    filters.cities.length +
    (filters.dateRange !== 'vsetko' ? 1 : 0) +
    (filters.priceRange !== 'vsetko' ? 1 : 0) +
    (filters.location !== 'vsetko' ? 1 : 0) +
    (filters.distance ? 1 : 0)

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="container max-w-2xl mx-auto px-4">
          <div className="flex items-center justify-between h-14">
            <Logo size="sm" />
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
              <span className="sr-only">Notifikácie</span>
            </Button>
          </div>

          {/* Search */}
          <div className="pb-4">
            <SearchBar 
              onSearch={setSearchQuery}
              currentCity="Bratislava"
            />
          </div>
        </div>
      </header>

      <main className="container max-w-2xl mx-auto px-4 py-4">
        {/* Categories */}
        <section className="mb-6">
          <CategoryChips 
            selectedCategories={selectedCategories}
            onCategoryToggle={handleCategoryToggle}
          />
        </section>

        {/* Featured Carousel - only show when no search/filters active */}
        {!searchQuery && selectedCategories.length === 0 && activeFiltersCount === 0 && (
          <section className="mb-8">
            <FeaturedCarousel 
              events={featuredEvents}
              title="Spotlight"
            />
          </section>
        )}

        {/* View toggle and filters */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">
              {sortedEvents.length} {sortedEvents.length === 1 ? 'event' : 'eventov'}
            </span>
            <FilterSheet 
              filters={filters}
              onFiltersChange={setFilters}
              activeFiltersCount={activeFiltersCount}
            />
          </div>
          <ViewToggle view={view} onViewChange={setView} />
        </div>

        {/* Event list or map */}
        {view === 'list' ? (
          <div className="space-y-4">
            {sortedEvents.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-lg font-medium mb-2">Žiadne eventy</p>
                <p className="text-muted-foreground">
                  Skúste zmeniť filtre alebo vyhľadávacie kritériá
                </p>
              </div>
            ) : (
              sortedEvents.map((event) => (
                <EventCard 
                  key={event.id} 
                  event={event}
                  onSave={handleSaveEvent}
                  isSaved={savedEvents.includes(event.id)}
                />
              ))
            )}
          </div>
        ) : (
          <div className="rounded-xl overflow-hidden border border-border bg-muted h-[400px] flex items-center justify-center">
            <div className="text-center">
              <p className="text-muted-foreground mb-2">Mapový náhľad</p>
              <p className="text-sm text-muted-foreground">
                Tu sa zobrazí interaktívna mapa s eventami
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
