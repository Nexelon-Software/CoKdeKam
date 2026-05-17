'use client'

import { useRef, useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Event } from '@/lib/types'
import { EventCard } from '@/components/event-card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface FeaturedCarouselProps {
  events: Event[]
  title?: string
  className?: string
}

export function FeaturedCarousel({ 
  events, 
  title = 'Odporúčané eventy',
  className 
}: FeaturedCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const updateScrollButtons = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
      setCanScrollLeft(scrollLeft > 0)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10)
    }
  }

  useEffect(() => {
    updateScrollButtons()
    const scrollEl = scrollRef.current
    if (scrollEl) {
      scrollEl.addEventListener('scroll', updateScrollButtons)
      return () => scrollEl.removeEventListener('scroll', updateScrollButtons)
    }
  }, [])

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      })
    }
  }

  if (events.length === 0) return null

  return (
    <section className={cn('relative', className)}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">{title}</h2>
        <div className="hidden md:flex gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="sr-only">Predchádzajúce</span>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
          >
            <ChevronRight className="h-4 w-4" />
            <span className="sr-only">Ďalšie</span>
          </Button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide -mx-4 px-4 snap-x snap-mandatory"
      >
        {events.map((event) => (
          <div key={event.id} className="snap-start">
            <EventCard event={event} variant="featured" />
          </div>
        ))}
      </div>

      {/* Scroll indicators for mobile */}
      <div className="flex justify-center gap-1.5 mt-4 md:hidden">
        {events.map((_, index) => (
          <div
            key={index}
            className={cn(
              'h-1.5 rounded-full transition-all',
              index === 0 ? 'w-4 bg-primary' : 'w-1.5 bg-muted'
            )}
          />
        ))}
      </div>
    </section>
  )
}
