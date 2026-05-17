'use client'

import { List, Map } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface ViewToggleProps {
  view: 'list' | 'map'
  onViewChange: (view: 'list' | 'map') => void
  className?: string
}

export function ViewToggle({ view, onViewChange, className }: ViewToggleProps) {
  return (
    <div className={cn('flex gap-1 p-1 bg-secondary rounded-lg', className)}>
      <Button
        variant="ghost"
        size="sm"
        className={cn(
          'h-8 px-3 rounded-md',
          view === 'list' && 'bg-card shadow-sm'
        )}
        onClick={() => onViewChange('list')}
      >
        <List className="h-4 w-4 mr-1.5" />
        Zoznam
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className={cn(
          'h-8 px-3 rounded-md',
          view === 'map' && 'bg-card shadow-sm'
        )}
        onClick={() => onViewChange('map')}
      >
        <Map className="h-4 w-4 mr-1.5" />
        Mapa
      </Button>
    </div>
  )
}
