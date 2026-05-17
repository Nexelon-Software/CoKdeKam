'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Heart, MapPin, Calendar, Star, Sparkles } from 'lucide-react'
import { Event } from '@/lib/types'
import { formatDate } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

interface EventCardProps {
  event: Event
  variant?: 'default' | 'featured' | 'compact'
  className?: string
  onSave?: (eventId: string) => void
  isSaved?: boolean
}

export function EventCard({ 
  event, 
  variant = 'default', 
  className,
  onSave,
  isSaved = false,
}: EventCardProps) {
  const handleSaveClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    onSave?.(event.id)
  }

  if (variant === 'featured') {
    return (
      <Link href={`/event/${event.id}`} className="block">
        <article 
          className={cn(
            'relative rounded-2xl overflow-hidden min-w-[280px] h-[360px] group',
            className
          )}
        >
          <Image
            src={event.imageUrl}
            alt={event.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          
          {/* Promotion badge */}
          {event.isPromoted && event.promotionType === 'spotlight' && (
            <div className="absolute top-3 left-3">
              <Badge className="bg-primary text-primary-foreground gap-1">
                <Sparkles className="h-3 w-3" />
                Spotlight
              </Badge>
            </div>
          )}
          
          {/* Save button */}
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              'absolute top-3 right-3 h-9 w-9 rounded-full bg-black/30 backdrop-blur-sm',
              isSaved ? 'text-primary' : 'text-white hover:text-primary'
            )}
            onClick={handleSaveClick}
          >
            <Heart className={cn('h-5 w-5', isSaved && 'fill-current')} />
            <span className="sr-only">Uložiť event</span>
          </Button>

          <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="secondary" className="bg-white/20 text-white border-0 text-xs">
                {event.category === 'jedlo-pitie' ? 'Jedlo' : 
                 event.category === 'nocny-zivot' ? 'Nočný život' :
                 event.category.charAt(0).toUpperCase() + event.category.slice(1)}
              </Badge>
              {event.isFree && (
                <Badge className="bg-green-500 text-white border-0 text-xs">
                  Zadarmo
                </Badge>
              )}
            </div>
            
            <h3 className="font-bold text-lg leading-tight mb-2 line-clamp-2">
              {event.title}
            </h3>
            
            <div className="flex items-center gap-3 text-sm text-white/80">
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {formatDate(event.date)}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {event.city}
              </span>
            </div>
            
            <div className="flex items-center justify-between mt-3">
              <span className="font-semibold">{event.price}</span>
              {event.attendees && (
                <span className="text-sm text-white/70">
                  {event.attendees.toLocaleString('sk-SK')}+ záujemcov
                </span>
              )}
            </div>
          </div>
        </article>
      </Link>
    )
  }

  if (variant === 'compact') {
    return (
      <Link href={`/event/${event.id}`} className="block">
        <article 
          className={cn(
            'flex gap-3 p-3 bg-card rounded-xl border border-border hover:border-primary/30 transition-colors',
            className
          )}
        >
          <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
            <Image
              src={event.imageUrl}
              alt={event.title}
              fill
              className="object-cover"
            />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold text-sm line-clamp-1">{event.title}</h3>
              {event.isPromoted && (
                <Star className="h-4 w-4 text-primary flex-shrink-0 fill-primary" />
              )}
            </div>
            
            <p className="text-xs text-muted-foreground mt-0.5">
              {formatDate(event.date)} • {event.time}
            </p>
            
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {event.city}
              </span>
              <span className="text-xs font-medium text-primary">
                {event.price}
              </span>
            </div>
          </div>
        </article>
      </Link>
    )
  }

  // Default variant
  return (
    <Link href={`/event/${event.id}`} className="block">
      <article 
        className={cn(
          'bg-card rounded-xl border border-border overflow-hidden hover:border-primary/30 transition-all hover:shadow-lg group',
          className
        )}
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={event.imageUrl}
            alt={event.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          
          {/* Promotion badges */}
          {event.isPromoted && (
            <div className="absolute top-2 left-2">
              {event.promotionType === 'spotlight' && (
                <Badge className="bg-primary text-primary-foreground gap-1">
                  <Sparkles className="h-3 w-3" />
                  Spotlight
                </Badge>
              )}
              {event.promotionType === 'featured' && (
                <Badge className="bg-amber-500 text-white gap-1">
                  <Star className="h-3 w-3 fill-current" />
                  Odporúčané
                </Badge>
              )}
              {event.promotionType === 'top' && (
                <Badge variant="secondary" className="gap-1">
                  Top pozícia
                </Badge>
              )}
            </div>
          )}
          
          {/* Save button */}
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              'absolute top-2 right-2 h-8 w-8 rounded-full bg-black/30 backdrop-blur-sm',
              isSaved ? 'text-primary' : 'text-white hover:text-primary'
            )}
            onClick={handleSaveClick}
          >
            <Heart className={cn('h-4 w-4', isSaved && 'fill-current')} />
            <span className="sr-only">Uložiť event</span>
          </Button>
          
          {/* Free badge */}
          {event.isFree && (
            <div className="absolute bottom-2 left-2">
              <Badge className="bg-green-500 text-white border-0">
                Zadarmo
              </Badge>
            </div>
          )}
        </div>
        
        <div className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="text-xs font-normal">
              {event.category === 'jedlo-pitie' ? 'Jedlo a pitie' : 
               event.category === 'nocny-zivot' ? 'Nočný život' :
               event.category.charAt(0).toUpperCase() + event.category.slice(1)}
            </Badge>
            {event.distance && (
              <span className="text-xs text-muted-foreground">{event.distance}</span>
            )}
          </div>
          
          <h3 className="font-semibold text-base leading-tight line-clamp-2 mb-1">
            {event.title}
          </h3>
          
          <p className="text-sm text-muted-foreground line-clamp-1 mb-3">
            {event.shortDescription}
          </p>
          
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-3 text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {formatDate(event.date)}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {event.city}
              </span>
            </div>
            <span className="font-semibold text-foreground">{event.price}</span>
          </div>
        </div>
      </article>
    </Link>
  )
}
