'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  User,
  Settings,
  Bell,
  Heart,
  MapPin,
  ChevronRight,
  LogOut,
  Moon,
  Sun,
  HelpCircle,
  Shield,
  FileText,
  Building2,
  Plus
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { BottomNav } from '@/components/bottom-nav'
import { categories, slovakCities } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

export default function ProfilePage() {
  const [darkMode, setDarkMode] = useState(false)
  const [notifications, setNotifications] = useState(true)
  const [followedCategories, setFollowedCategories] = useState(['koncerty', 'festivaly'])
  const [followedCities, setFollowedCities] = useState(['Bratislava', 'Košice'])

  // Mock user data
  const user = {
    name: 'Ján Novák',
    email: 'jan.novak@email.sk',
    avatar: null,
    isOrganizer: false,
    savedEventsCount: 12,
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      {/* Header */}
      <header className="bg-background border-b border-border">
        <div className="container max-w-2xl mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={user.avatar || undefined} />
              <AvatarFallback className="bg-primary text-primary-foreground text-xl">
                {user.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h1 className="text-xl font-bold">{user.name}</h1>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
            <Button variant="ghost" size="icon">
              <Settings className="h-5 w-5" />
              <span className="sr-only">Nastavenia</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="container max-w-2xl mx-auto px-4 py-4">
        {/* Quick stats */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <Link 
            href="/ulozene"
            className="p-4 bg-card border border-border rounded-xl hover:border-primary/30 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Heart className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{user.savedEventsCount}</p>
                <p className="text-xs text-muted-foreground">Uložených</p>
              </div>
            </div>
          </Link>
          
          {user.isOrganizer ? (
            <Link 
              href="/dashboard"
              className="p-4 bg-card border border-border rounded-xl hover:border-primary/30 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Building2 className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">Dashboard</p>
                  <p className="text-xs text-muted-foreground">Organizátor</p>
                </div>
              </div>
            </Link>
          ) : (
            <Link 
              href="/organizator/registracia"
              className="p-4 bg-card border border-border rounded-xl hover:border-primary/30 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                  <Plus className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium">Staň sa organizátorom</p>
                  <p className="text-xs text-muted-foreground">Pridávaj eventy</p>
                </div>
              </div>
            </Link>
          )}
        </div>

        {/* Followed categories */}
        <section className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold">Sledované kategórie</h2>
            <Button variant="ghost" size="sm" className="text-xs">
              Upraviť
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setFollowedCategories(prev => 
                    prev.includes(cat.id)
                      ? prev.filter(c => c !== cat.id)
                      : [...prev, cat.id]
                  )
                }}
                className={cn(
                  'px-3 py-1.5 rounded-full border text-sm transition-colors',
                  followedCategories.includes(cat.id)
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-card border-border hover:border-primary/50'
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </section>

        {/* Followed cities */}
        <section className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold">Sledované mestá</h2>
            <Button variant="ghost" size="sm" className="text-xs">
              Upraviť
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {slovakCities.slice(0, 7).map((city) => (
              <button
                key={city}
                onClick={() => {
                  setFollowedCities(prev => 
                    prev.includes(city)
                      ? prev.filter(c => c !== city)
                      : [...prev, city]
                  )
                }}
                className={cn(
                  'px-3 py-1.5 rounded-full border text-sm transition-colors flex items-center gap-1.5',
                  followedCities.includes(city)
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-card border-border hover:border-primary/50'
                )}
              >
                <MapPin className="h-3 w-3" />
                {city}
              </button>
            ))}
          </div>
        </section>

        <Separator className="my-6" />

        {/* Settings */}
        <section className="space-y-1">
          <h2 className="font-semibold mb-3">Nastavenia</h2>

          {/* Notifications */}
          <div className="flex items-center justify-between p-4 bg-card border border-border rounded-xl">
            <div className="flex items-center gap-3">
              <Bell className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="font-medium">Notifikácie</p>
                <p className="text-xs text-muted-foreground">Push notifikácie o eventoch</p>
              </div>
            </div>
            <Switch
              checked={notifications}
              onCheckedChange={setNotifications}
            />
          </div>

          {/* Dark mode */}
          <div className="flex items-center justify-between p-4 bg-card border border-border rounded-xl">
            <div className="flex items-center gap-3">
              {darkMode ? (
                <Moon className="h-5 w-5 text-muted-foreground" />
              ) : (
                <Sun className="h-5 w-5 text-muted-foreground" />
              )}
              <div>
                <p className="font-medium">Tmavý režim</p>
                <p className="text-xs text-muted-foreground">Prepnúť vzhľad aplikácie</p>
              </div>
            </div>
            <Switch
              checked={darkMode}
              onCheckedChange={setDarkMode}
            />
          </div>
        </section>

        <Separator className="my-6" />

        {/* Links */}
        <section className="space-y-1">
          <Link 
            href="/pomoc"
            className="flex items-center justify-between p-4 bg-card border border-border rounded-xl hover:border-primary/30 transition-colors"
          >
            <div className="flex items-center gap-3">
              <HelpCircle className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium">Pomoc a podpora</span>
            </div>
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          </Link>

          <Link 
            href="/sukromie"
            className="flex items-center justify-between p-4 bg-card border border-border rounded-xl hover:border-primary/30 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Shield className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium">Súkromie</span>
            </div>
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          </Link>

          <Link 
            href="/podmienky"
            className="flex items-center justify-between p-4 bg-card border border-border rounded-xl hover:border-primary/30 transition-colors"
          >
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium">Podmienky používania</span>
            </div>
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          </Link>
        </section>

        {/* Logout */}
        <div className="mt-8">
          <Button variant="outline" className="w-full gap-2 text-destructive hover:text-destructive">
            <LogOut className="h-4 w-4" />
            Odhlásiť sa
          </Button>
        </div>

        {/* Version */}
        <p className="text-center text-xs text-muted-foreground mt-6">
          Čo? Kde? Kam? v1.0.0 • cokdekam.sk
        </p>
      </main>

      <BottomNav />
    </div>
  )
}
