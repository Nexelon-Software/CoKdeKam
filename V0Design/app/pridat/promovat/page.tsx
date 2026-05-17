'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Check, Sparkles, Star, TrendingUp, Zap, Eye, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { BottomNav } from '@/components/bottom-nav'
import { promotionPlans } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

const planIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  basic: Check,
  top: TrendingUp,
  featured: Star,
  spotlight: Sparkles,
}

const planColors: Record<string, string> = {
  basic: 'border-border',
  top: 'border-blue-500',
  featured: 'border-amber-500',
  spotlight: 'border-primary',
}

export default function PromotionPage() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="container max-w-2xl mx-auto px-4">
          <div className="flex items-center h-14">
            <Link href="/pridat">
              <Button variant="ghost" size="icon" className="mr-2">
                <ArrowLeft className="h-5 w-5" />
                <span className="sr-only">Späť</span>
              </Button>
            </Link>
            <h1 className="text-lg font-semibold">Propagácia eventu</h1>
          </div>
        </div>
      </header>

      <main className="container max-w-2xl mx-auto px-4 py-6">
        {/* Hero section */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
            <Zap className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Zvýš dosah svojho eventu</h2>
          <p className="text-muted-foreground">
            Propagovaný event má až 5x väčší dosah a zobrazuje sa na popredných miestach.
          </p>
        </div>

        {/* Stats preview */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="bg-card border border-border rounded-xl p-4 text-center">
            <Eye className="h-5 w-5 mx-auto mb-2 text-primary" />
            <p className="text-2xl font-bold">5x</p>
            <p className="text-xs text-muted-foreground">viac zobrazení</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-4 text-center">
            <Users className="h-5 w-5 mx-auto mb-2 text-primary" />
            <p className="text-2xl font-bold">3x</p>
            <p className="text-xs text-muted-foreground">viac kliknutí</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-4 text-center">
            <TrendingUp className="h-5 w-5 mx-auto mb-2 text-primary" />
            <p className="text-2xl font-bold">Top</p>
            <p className="text-xs text-muted-foreground">pozícia</p>
          </div>
        </div>

        {/* Promotion plans */}
        <div className="space-y-4 mb-8">
          {promotionPlans.map((plan) => {
            const Icon = planIcons[plan.id]
            const isSelected = selectedPlan === plan.id
            
            return (
              <Card 
                key={plan.id}
                className={cn(
                  'cursor-pointer transition-all',
                  isSelected && 'ring-2 ring-primary',
                  plan.isPopular && 'border-2',
                  planColors[plan.id]
                )}
                onClick={() => setSelectedPlan(plan.id)}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        'w-10 h-10 rounded-full flex items-center justify-center',
                        plan.id === 'basic' && 'bg-secondary',
                        plan.id === 'top' && 'bg-blue-100 dark:bg-blue-900/30',
                        plan.id === 'featured' && 'bg-amber-100 dark:bg-amber-900/30',
                        plan.id === 'spotlight' && 'bg-primary/10'
                      )}>
                        <Icon className={cn(
                          'h-5 w-5',
                          plan.id === 'basic' && 'text-muted-foreground',
                          plan.id === 'top' && 'text-blue-600 dark:text-blue-400',
                          plan.id === 'featured' && 'text-amber-600 dark:text-amber-400',
                          plan.id === 'spotlight' && 'text-primary'
                        )} />
                      </div>
                      <div>
                        <CardTitle className="text-base flex items-center gap-2">
                          {plan.name}
                          {plan.isPopular && (
                            <Badge className="bg-primary text-primary-foreground text-xs">
                              Obľúbený
                            </Badge>
                          )}
                        </CardTitle>
                        <CardDescription>{plan.duration}</CardDescription>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">
                        {plan.price === 0 ? 'Zadarmo' : `${plan.price}€`}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm">
                        <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <div className={cn(
                    'w-5 h-5 rounded-full border-2 flex items-center justify-center',
                    isSelected ? 'border-primary bg-primary' : 'border-border'
                  )}>
                    {isSelected && <Check className="h-3 w-3 text-primary-foreground" />}
                  </div>
                </CardFooter>
              </Card>
            )
          })}
        </div>

        {/* Preview section */}
        <div className="mb-8">
          <h3 className="font-semibold mb-4">Ako sa zobrazí tvoj event</h3>
          <div className="space-y-3">
            <div className="p-3 bg-secondary rounded-xl">
              <p className="text-sm text-muted-foreground mb-2">Základný</p>
              <div className="h-16 bg-card rounded-lg border border-border flex items-center px-3">
                <div className="w-12 h-12 bg-muted rounded-lg mr-3" />
                <div className="flex-1">
                  <div className="h-3 bg-muted rounded w-3/4 mb-2" />
                  <div className="h-2 bg-muted rounded w-1/2" />
                </div>
              </div>
            </div>

            <div className="p-3 bg-secondary rounded-xl">
              <p className="text-sm text-muted-foreground mb-2">Top pozícia</p>
              <div className="h-16 bg-card rounded-lg border-2 border-blue-500 flex items-center px-3">
                <div className="w-12 h-12 bg-muted rounded-lg mr-3" />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-3 bg-muted rounded w-1/2" />
                    <Badge variant="secondary" className="text-xs">Top</Badge>
                  </div>
                  <div className="h-2 bg-muted rounded w-1/2" />
                </div>
              </div>
            </div>

            <div className="p-3 bg-secondary rounded-xl">
              <p className="text-sm text-muted-foreground mb-2">Spotlight</p>
              <div className="h-40 bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg border-2 border-primary flex flex-col items-center justify-center">
                <Badge className="bg-primary text-primary-foreground mb-2">
                  <Sparkles className="h-3 w-3 mr-1" />
                  Spotlight
                </Badge>
                <div className="h-3 bg-muted rounded w-1/2 mb-2" />
                <div className="h-2 bg-muted rounded w-1/3" />
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="sticky bottom-20 md:bottom-4 bg-background pt-4">
          <Button 
            className="w-full h-12" 
            disabled={!selectedPlan || selectedPlan === 'basic'}
          >
            {selectedPlan === 'basic' 
              ? 'Základný plán je zadarmo'
              : selectedPlan 
                ? `Pokračovať s ${promotionPlans.find(p => p.id === selectedPlan)?.name}`
                : 'Vyber plán'
            }
          </Button>
          {selectedPlan && selectedPlan !== 'basic' && (
            <p className="text-xs text-center text-muted-foreground mt-2">
              Platba kartou alebo cez Apple Pay / Google Pay
            </p>
          )}
        </div>
      </main>

      <BottomNav />
    </div>
  )
}
