'use client'

import { useState } from 'react'
import { X, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Slider } from '@/components/ui/slider'
import { categories, slovakCities } from '@/lib/mock-data'
import { EventCategory, FilterState } from '@/lib/types'
import { cn } from '@/lib/utils'
import { SlidersHorizontal } from 'lucide-react'

const dateOptions = [
  { value: 'vsetko', label: 'Všetky dátumy' },
  { value: 'dnes', label: 'Dnes' },
  { value: 'zajtra', label: 'Zajtra' },
  { value: 'vikend', label: 'Tento víkend' },
  { value: 'tyzden', label: 'Tento týždeň' },
  { value: 'mesiac', label: 'Tento mesiac' },
] as const

const priceOptions = [
  { value: 'vsetko', label: 'Všetky ceny' },
  { value: 'zadarmo', label: 'Len zadarmo' },
  { value: 'platene', label: 'Platené' },
] as const

const locationOptions = [
  { value: 'vsetko', label: 'Všetko' },
  { value: 'indoor', label: 'Interiér' },
  { value: 'outdoor', label: 'Exteriér' },
] as const

interface FilterSheetProps {
  filters: FilterState
  onFiltersChange: (filters: FilterState) => void
  activeFiltersCount?: number
}

export function FilterSheet({ filters, onFiltersChange, activeFiltersCount = 0 }: FilterSheetProps) {
  const [open, setOpen] = useState(false)
  const [localFilters, setLocalFilters] = useState<FilterState>(filters)

  const handleCategoryToggle = (categoryId: EventCategory) => {
    const newCategories = localFilters.categories.includes(categoryId)
      ? localFilters.categories.filter(c => c !== categoryId)
      : [...localFilters.categories, categoryId]
    setLocalFilters({ ...localFilters, categories: newCategories })
  }

  const handleCityToggle = (city: string) => {
    const newCities = localFilters.cities.includes(city)
      ? localFilters.cities.filter(c => c !== city)
      : [...localFilters.cities, city]
    setLocalFilters({ ...localFilters, cities: newCities })
  }

  const handleApply = () => {
    onFiltersChange(localFilters)
    setOpen(false)
  }

  const handleReset = () => {
    const resetFilters: FilterState = {
      categories: [],
      cities: [],
      dateRange: 'vsetko',
      priceRange: 'vsetko',
      location: 'vsetko',
      distance: undefined,
    }
    setLocalFilters(resetFilters)
    onFiltersChange(resetFilters)
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 relative">
          <SlidersHorizontal className="h-4 w-4" />
          Filtre
          {activeFiltersCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
              {activeFiltersCount}
            </span>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent side="bottom" className="h-[85vh] rounded-t-3xl">
        <SheetHeader className="text-left pb-4 border-b">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-xl">Filtre</SheetTitle>
            <Button variant="ghost" size="sm" onClick={handleReset}>
              Resetovať
            </Button>
          </div>
        </SheetHeader>

        <div className="overflow-y-auto h-[calc(100%-140px)] py-4 space-y-6">
          {/* Categories */}
          <div>
            <Label className="text-sm font-semibold mb-3 block">Kategórie</Label>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategoryToggle(category.id)}
                  className={cn(
                    'px-3 py-1.5 rounded-full border text-sm transition-colors',
                    localFilters.categories.includes(category.id)
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-card border-border hover:border-primary/50'
                  )}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          {/* Date Range */}
          <div>
            <Label className="text-sm font-semibold mb-3 block">Dátum</Label>
            <div className="flex flex-wrap gap-2">
              {dateOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setLocalFilters({ ...localFilters, dateRange: option.value })}
                  className={cn(
                    'px-3 py-1.5 rounded-full border text-sm transition-colors',
                    localFilters.dateRange === option.value
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-card border-border hover:border-primary/50'
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Cities */}
          <div>
            <Label className="text-sm font-semibold mb-3 block">Mestá</Label>
            <div className="grid grid-cols-2 gap-2">
              {slovakCities.map((city) => (
                <label
                  key={city}
                  className={cn(
                    'flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-colors',
                    localFilters.cities.includes(city)
                      ? 'bg-primary/10 border-primary'
                      : 'bg-card border-border hover:border-primary/50'
                  )}
                >
                  <Checkbox
                    checked={localFilters.cities.includes(city)}
                    onCheckedChange={() => handleCityToggle(city)}
                  />
                  <span className="text-sm">{city}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <Label className="text-sm font-semibold mb-3 block">Cena</Label>
            <div className="flex gap-2">
              {priceOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setLocalFilters({ ...localFilters, priceRange: option.value })}
                  className={cn(
                    'flex-1 px-3 py-2 rounded-lg border text-sm transition-colors',
                    localFilters.priceRange === option.value
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-card border-border hover:border-primary/50'
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Indoor/Outdoor */}
          <div>
            <Label className="text-sm font-semibold mb-3 block">Typ miesta</Label>
            <div className="flex gap-2">
              {locationOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setLocalFilters({ ...localFilters, location: option.value })}
                  className={cn(
                    'flex-1 px-3 py-2 rounded-lg border text-sm transition-colors',
                    localFilters.location === option.value
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-card border-border hover:border-primary/50'
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Distance */}
          <div>
            <Label className="text-sm font-semibold mb-3 block">
              Maximálna vzdialenosť: {localFilters.distance || 'Neobmedzená'} {localFilters.distance ? 'km' : ''}
            </Label>
            <Slider
              value={[localFilters.distance || 100]}
              onValueChange={([value]) => setLocalFilters({ ...localFilters, distance: value === 100 ? undefined : value })}
              max={100}
              step={5}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>5 km</span>
              <span>100+ km</span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4 bg-background border-t safe-bottom">
          <Button className="w-full h-12" onClick={handleApply}>
            Zobraziť výsledky
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
