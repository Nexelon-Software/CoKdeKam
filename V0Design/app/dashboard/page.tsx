'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  ArrowLeft,
  Plus,
  Eye,
  MousePointerClick,
  TrendingUp,
  Calendar,
  Sparkles,
  MoreVertical,
  Edit,
  Trash2,
  BarChart3,
  Users
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu'
import { BottomNav } from '@/components/bottom-nav'
import { mockEvents, formatDate } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

type Tab = 'aktivne' | 'minule' | 'koncepty'

// Mock organizer events
const organizerEvents = mockEvents.slice(0, 4).map((event, index) => ({
  ...event,
  views: Math.floor(Math.random() * 5000) + 500,
  clicks: Math.floor(Math.random() * 500) + 50,
  saves: Math.floor(Math.random() * 200) + 20,
  status: index === 3 ? 'draft' : 'active',
}))

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<Tab>('aktivne')

  // Mock stats
  const totalViews = organizerEvents.reduce((sum, e) => sum + e.views, 0)
  const totalClicks = organizerEvents.reduce((sum, e) => sum + e.clicks, 0)
  const totalSaves = organizerEvents.reduce((sum, e) => sum + e.saves, 0)

  const activeEvents = organizerEvents.filter(e => e.status === 'active')
  const draftEvents = organizerEvents.filter(e => e.status === 'draft')

  const displayedEvents = activeTab === 'aktivne' ? activeEvents : 
                          activeTab === 'koncepty' ? draftEvents : []

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      {/* Header */}
      <header className="bg-background border-b border-border">
        <div className="container max-w-2xl mx-auto px-4">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center">
              <Link href="/profil">
                <Button variant="ghost" size="icon" className="mr-2">
                  <ArrowLeft className="h-5 w-5" />
                  <span className="sr-only">Späť</span>
                </Button>
              </Link>
              <h1 className="text-lg font-semibold">Dashboard organizátora</h1>
            </div>
            <Link href="/pridat">
              <Button size="sm" className="gap-1">
                <Plus className="h-4 w-4" />
                Nový event
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container max-w-2xl mx-auto px-4 py-4">
        {/* Stats overview */}
        <section className="mb-6">
          <h2 className="font-semibold mb-3">Prehľad (posledných 30 dní)</h2>
          <div className="grid grid-cols-3 gap-3">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Eye className="h-4 w-4 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Zobrazenia</span>
                </div>
                <p className="text-2xl font-bold">{totalViews.toLocaleString('sk-SK')}</p>
                <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                  <TrendingUp className="h-3 w-3" />
                  +12%
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <MousePointerClick className="h-4 w-4 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Kliknutia</span>
                </div>
                <p className="text-2xl font-bold">{totalClicks.toLocaleString('sk-SK')}</p>
                <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                  <TrendingUp className="h-3 w-3" />
                  +8%
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Uloženia</span>
                </div>
                <p className="text-2xl font-bold">{totalSaves.toLocaleString('sk-SK')}</p>
                <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                  <TrendingUp className="h-3 w-3" />
                  +23%
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Chart placeholder */}
        <section className="mb-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Vývoj zobrazení</CardTitle>
              <CardDescription>Posledných 7 dní</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[120px] flex items-end justify-between gap-2">
                {[40, 65, 45, 80, 55, 90, 70].map((height, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center gap-1">
                    <div 
                      className="w-full bg-primary/20 rounded-t"
                      style={{ height: `${height}%` }}
                    >
                      <div 
                        className="w-full bg-primary rounded-t transition-all"
                        style={{ height: `${height * 0.7}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-muted-foreground">
                      {['Po', 'Ut', 'St', 'Št', 'Pi', 'So', 'Ne'][index]}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Events tabs */}
        <section>
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setActiveTab('aktivne')}
              className={cn(
                'flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors',
                activeTab === 'aktivne'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-muted-foreground hover:text-foreground'
              )}
            >
              Aktívne ({activeEvents.length})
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
              Minulé (0)
            </button>
            <button
              onClick={() => setActiveTab('koncepty')}
              className={cn(
                'flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors',
                activeTab === 'koncepty'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-muted-foreground hover:text-foreground'
              )}
            >
              Koncepty ({draftEvents.length})
            </button>
          </div>

          {/* Event list */}
          <div className="space-y-3">
            {displayedEvents.length === 0 ? (
              <div className="text-center py-12">
                <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-lg font-medium mb-2">Žiadne eventy</p>
                <p className="text-muted-foreground mb-4">
                  {activeTab === 'koncepty' 
                    ? 'Nemáš žiadne rozpracované eventy'
                    : 'V tejto kategórii nemáš žiadne eventy'
                  }
                </p>
                <Link href="/pridat">
                  <Button className="gap-2">
                    <Plus className="h-4 w-4" />
                    Vytvoriť event
                  </Button>
                </Link>
              </div>
            ) : (
              displayedEvents.map((event) => (
                <Card key={event.id}>
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      {/* Image */}
                      <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={event.imageUrl}
                          alt={event.title}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-semibold line-clamp-1">{event.title}</h3>
                            <p className="text-sm text-muted-foreground">
                              {formatDate(event.date)} • {event.city}
                            </p>
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreVertical className="h-4 w-4" />
                                <span className="sr-only">Možnosti</span>
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Edit className="h-4 w-4 mr-2" />
                                Upraviť
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <BarChart3 className="h-4 w-4 mr-2" />
                                Štatistiky
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Sparkles className="h-4 w-4 mr-2" />
                                Propagovať
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-destructive">
                                <Trash2 className="h-4 w-4 mr-2" />
                                Odstrániť
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>

                        {/* Stats */}
                        <div className="flex items-center gap-4 mt-2">
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {event.views.toLocaleString('sk-SK')}
                          </span>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <MousePointerClick className="h-3 w-3" />
                            {event.clicks}
                          </span>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {event.saves}
                          </span>
                        </div>

                        {/* Promotion status */}
                        <div className="flex items-center gap-2 mt-2">
                          {event.isPromoted ? (
                            <Badge className="bg-primary text-primary-foreground text-xs">
                              <Sparkles className="h-3 w-3 mr-1" />
                              Propagovaný
                            </Badge>
                          ) : (
                            <Link href="/pridat/promovat">
                              <Badge variant="outline" className="text-xs cursor-pointer hover:bg-secondary">
                                Propagovať
                              </Badge>
                            </Link>
                          )}
                          {event.status === 'draft' && (
                            <Badge variant="secondary" className="text-xs">
                              Koncept
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  )
}
