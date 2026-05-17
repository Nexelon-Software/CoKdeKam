'use client'

import { useState, useMemo } from 'react'
import { Heart, Calendar, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { EventCard } from '@/components/event-card'
import { BottomNav } from '@/components/bottom-nav'
import { mockEvents } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

type Tab = 'nadchadzajuce' | 'minule'

export default function SavedEventsPage() {
  const [activeTab, setActiveTab] = useState<Tab>('nadchadzajuce')
  const [savedEventIds, setSavedEventIds] = useState<string[]>(['1', '2', '5', '9'])

  const savedEvents = useMemo(() => {
    return mockEvents.filter(e => savedEventIds.includes(e.id))
  }, [savedEventIds])

  const now = new Date()
  const upcomingEvents = savedEvents.filter(e => new Date(e.date) >= now)
  const pastEvents = savedEvents.filter(e => new Date(e.date) < now)

  const displayedEvents = activeTab === 'nadchadzajuce' ? upcomingEvents : pastEvents

  const handleRemove = (eventId: string) => {
    setSavedEventIds(prev => prev.filter(id => id !== eventId))
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="container max-w-2xl mx-auto px-4 py-4">
          <h1 className="text-xl font-bold mb-4">Uložené eventy</h1>

          {/* Tabs */}
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('nadchadzajuce')}
              className={cn(
                'flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors',
                activeTab === 'nadchadzajuce'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-muted-foreground hover:text-foreground'
              )}
            >
              Nadchádzajúce ({upcomingEvents.length})
            </button>
            <button
              onClick={() => setActiveTab('minule')}
              className={cn(
                'flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors',
                activeTab === 'minule'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-muted-foreground hover:text-foreground'
              )}
            >
              Minulé ({pastEvents.length})
            </button>
          </div>
        </div>
      </header>

      <main className="container max-w-2xl mx-auto px-4 py-4">
        {displayedEvents.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 bg-secondary rounded-full flex items-center justify-center">
              {activeTab === 'nadchadzajuce' ? (
                <Calendar className="h-8 w-8 text-muted-foreground" />
              ) : (
                <Heart className="h-8 w-8 text-muted-foreground" />
              )}
            </div>
            <p className="text-lg font-medium mb-2">
              {activeTab === 'nadchadzajuce' 
                ? 'Žiadne nadchádzajúce eventy'
                : 'Žiadne minulé eventy'
              }
            </p>
            <p className="text-muted-foreground mb-6">
              {activeTab === 'nadchadzajuce'
                ? 'Ulož si eventy, aby si ich nezmeškal/a'
                : 'Tu sa zobrazia eventy, ktoré si navštívil/a'
              }
            </p>
            <Button asChild>
              <a href="/">Objavuj eventy</a>
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {displayedEvents.map((event) => (
              <div key={event.id} className="relative">
                <EventCard event={event} />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 h-8 w-8 bg-card/80 backdrop-blur-sm hover:bg-destructive hover:text-destructive-foreground"
                  onClick={() => handleRemove(event.id)}
                >
                  <Trash2 className="h-4 w-4" />
                  <span className="sr-only">Odstrániť</span>
                </Button>
              </div>
            ))}
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  )
}
