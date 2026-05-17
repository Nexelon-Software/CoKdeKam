'use client'

import { use, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { 
  ArrowLeft, 
  Heart, 
  Share2, 
  Calendar, 
  Clock, 
  MapPin, 
  Ticket,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Star,
  Users
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { EventCard } from '@/components/event-card'
import { BottomNav } from '@/components/bottom-nav'
import { mockEvents, mockOrganizers, formatFullDate } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import { notFound } from 'next/navigation'

export default function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const [isSaved, setIsSaved] = useState(false)

  const event = mockEvents.find(e => e.id === resolvedParams.id)
  
  if (!event) {
    notFound()
  }

  const organizer = mockOrganizers.find(o => o.id === event.organizerId)
  const similarEvents = mockEvents
    .filter(e => e.category === event.category && e.id !== event.id)
    .slice(0, 3)

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: event.title,
          text: event.shortDescription,
          url: window.location.href,
        })
      } catch {
        // User cancelled or error
      }
    }
  }

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-8">
      {/* Hero Image */}
      <div className="relative h-[300px] md:h-[400px]">
        <Image
          src={event.imageUrl}
          alt={event.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        
        {/* Back button */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <Link href="/">
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-10 w-10 rounded-full bg-black/30 backdrop-blur-sm text-white hover:bg-black/50"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="sr-only">Späť</span>
            </Button>
          </Link>
          
          <div className="flex gap-2">
            <Button 
              variant="ghost" 
              size="icon"
              className={cn(
                'h-10 w-10 rounded-full bg-black/30 backdrop-blur-sm hover:bg-black/50',
                isSaved ? 'text-primary' : 'text-white'
              )}
              onClick={() => setIsSaved(!isSaved)}
            >
              <Heart className={cn('h-5 w-5', isSaved && 'fill-current')} />
              <span className="sr-only">Uložiť</span>
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              className="h-10 w-10 rounded-full bg-black/30 backdrop-blur-sm text-white hover:bg-black/50"
              onClick={handleShare}
            >
              <Share2 className="h-5 w-5" />
              <span className="sr-only">Zdieľať</span>
            </Button>
          </div>
        </div>

        {/* Promotion badge */}
        {event.isPromoted && (
          <div className="absolute bottom-4 left-4">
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
          </div>
        )}
      </div>

      {/* Content */}
      <main className="container max-w-2xl mx-auto px-4 -mt-8 relative z-10">
        <div className="bg-card rounded-t-3xl border border-border p-6">
          {/* Category & Free badge */}
          <div className="flex items-center gap-2 mb-3">
            <Badge variant="outline">
              {event.category === 'jedlo-pitie' ? 'Jedlo a pitie' : 
               event.category === 'nocny-zivot' ? 'Nočný život' :
               event.category.charAt(0).toUpperCase() + event.category.slice(1)}
            </Badge>
            {event.isFree && (
              <Badge className="bg-green-500 text-white border-0">Zadarmo</Badge>
            )}
          </div>

          {/* Title */}
          <h1 className="text-2xl font-bold mb-4 text-balance">{event.title}</h1>

          {/* Date, Time, Location */}
          <div className="space-y-3 mb-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Calendar className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium">{formatFullDate(event.date)}</p>
                {event.endTime && event.endTime.includes('-') && (
                  <p className="text-sm text-muted-foreground">
                    do {formatFullDate(event.endTime)}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium">{event.time}</p>
                {event.endTime && !event.endTime.includes('-') && (
                  <p className="text-sm text-muted-foreground">do {event.endTime}</p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium">{event.venue}</p>
                <p className="text-sm text-muted-foreground">{event.address}</p>
              </div>
            </div>

            {event.attendees && (
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">{event.attendees.toLocaleString('sk-SK')}+ záujemcov</p>
                  <p className="text-sm text-muted-foreground">Očakávaná účasť</p>
                </div>
              </div>
            )}
          </div>

          {/* Price & CTA */}
          <div className="flex items-center justify-between p-4 bg-secondary rounded-xl mb-6">
            <div>
              <p className="text-sm text-muted-foreground">Cena</p>
              <p className="text-xl font-bold text-primary">{event.price}</p>
            </div>
            {event.ticketUrl ? (
              <Button asChild className="gap-2">
                <a href={event.ticketUrl} target="_blank" rel="noopener noreferrer">
                  <Ticket className="h-4 w-4" />
                  Kúpiť lístok
                  <ExternalLink className="h-3 w-3" />
                </a>
              </Button>
            ) : (
              <Button className="gap-2">
                <Ticket className="h-4 w-4" />
                Viac info
              </Button>
            )}
          </div>

          {/* Description */}
          <div className="mb-6">
            <h2 className="font-semibold mb-2">O evente</h2>
            <p className="text-muted-foreground leading-relaxed">{event.description}</p>
          </div>

          {/* Tags */}
          {event.tags && event.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {event.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">
                  #{tag}
                </Badge>
              ))}
            </div>
          )}

          {/* Map Preview */}
          <div className="mb-6">
            <h2 className="font-semibold mb-2">Kde nás nájdete</h2>
            <div className="rounded-xl overflow-hidden border border-border bg-muted h-[180px] flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">{event.venue}</p>
                <p className="text-xs text-muted-foreground">{event.city}</p>
              </div>
            </div>
          </div>

          {/* Organizer */}
          <div className="mb-6">
            <h2 className="font-semibold mb-3">Organizátor</h2>
            <Link 
              href={`/organizator/${event.organizerId}`}
              className="flex items-center justify-between p-4 bg-secondary rounded-xl hover:bg-secondary/80 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={organizer?.logo} />
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {event.organizerName.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{event.organizerName}</p>
                  {organizer && (
                    <p className="text-sm text-muted-foreground">
                      {organizer.eventsCount} eventov • {organizer.followersCount.toLocaleString('sk-SK')} sledovateľov
                    </p>
                  )}
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </Link>
          </div>

          {/* Similar Events */}
          {similarEvents.length > 0 && (
            <div>
              <h2 className="font-semibold mb-3">Podobné eventy</h2>
              <div className="space-y-3">
                {similarEvents.map((e) => (
                  <EventCard key={e.id} event={e} variant="compact" />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <BottomNav />
    </div>
  )
}
