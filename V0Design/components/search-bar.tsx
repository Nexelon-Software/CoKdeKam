'use client'

import { useState } from 'react'
import { Search, MapPin, X } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface SearchBarProps {
  className?: string
  placeholder?: string
  currentCity?: string
  onSearch?: (query: string) => void
  onCityClick?: () => void
}

export function SearchBar({ 
  className, 
  placeholder = 'Hľadaj eventy...', 
  currentCity = 'Bratislava',
  onSearch,
  onCityClick,
}: SearchBarProps) {
  const [query, setQuery] = useState('')

  const handleClear = () => {
    setQuery('')
    onSearch?.('')
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setQuery(value)
    onSearch?.(value)
  }

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder={placeholder}
          value={query}
          onChange={handleChange}
          className="pl-10 pr-10 h-11 bg-secondary border-0 rounded-xl"
        />
        {query && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
            onClick={handleClear}
          >
            <X className="h-4 w-4" />
            <span className="sr-only">Vymazať</span>
          </Button>
        )}
      </div>
      
      <Button
        variant="ghost"
        className="justify-start px-3 py-2 h-auto text-sm font-normal text-muted-foreground hover:text-foreground"
        onClick={onCityClick}
      >
        <MapPin className="h-4 w-4 mr-2 text-primary" />
        <span>{currentCity}</span>
        <span className="ml-1 text-xs text-muted-foreground">• Zmeniť lokalitu</span>
      </Button>
    </div>
  )
}
