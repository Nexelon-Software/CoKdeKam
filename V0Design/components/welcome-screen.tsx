'use client'

import { useState } from 'react'
import { MapPin, Sparkles, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Logo } from '@/components/logo'
import { cn } from '@/lib/utils'

interface WelcomeScreenProps {
  onComplete: () => void
}

export function WelcomeScreen({ onComplete }: WelcomeScreenProps) {
  const [step, setStep] = useState(0)
  const [locationGranted, setLocationGranted] = useState(false)

  const handleLocationRequest = async () => {
    try {
      // In a real app, this would request actual geolocation
      // For demo purposes, we simulate it
      await new Promise(resolve => setTimeout(resolve, 500))
      setLocationGranted(true)
      setTimeout(() => setStep(1), 500)
    } catch {
      // User denied or error
      setStep(1)
    }
  }

  const handleSkipLocation = () => {
    setStep(1)
  }

  const handleComplete = () => {
    // Store that user has completed onboarding
    if (typeof window !== 'undefined') {
      localStorage.setItem('cokdekam-onboarded', 'true')
    }
    onComplete()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex flex-col">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 relative z-10">
        {step === 0 && (
          <div className="w-full max-w-sm text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Logo */}
            <div className="mb-8">
              <Logo size="lg" asLink={false} />
              <p className="text-muted-foreground mt-2">Objavuj lokálne eventy</p>
            </div>

            {/* Illustration placeholder */}
            <div className="relative w-64 h-64 mx-auto mb-8">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl rotate-6" />
              <div className="absolute inset-0 bg-card rounded-3xl shadow-xl flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                    <MapPin className="h-10 w-10 text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground px-4">
                    Nájdi koncerty, festivaly a ďalšie udalosti vo svojom okolí
                  </p>
                </div>
              </div>
            </div>

            {/* Location request */}
            <div className="space-y-3">
              <Button 
                size="lg" 
                className="w-full h-14 text-base gap-2"
                onClick={handleLocationRequest}
                disabled={locationGranted}
              >
                {locationGranted ? (
                  <>
                    <Sparkles className="h-5 w-5" />
                    Lokalita povolená
                  </>
                ) : (
                  <>
                    <MapPin className="h-5 w-5" />
                    Povoliť prístup k polohe
                  </>
                )}
              </Button>
              
              <p className="text-xs text-muted-foreground">
                Potrebujeme tvoju polohu, aby sme ti ukázali eventy v okolí
              </p>

              <Button 
                variant="ghost" 
                className="text-sm"
                onClick={handleSkipLocation}
              >
                Preskočiť
              </Button>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="w-full max-w-sm text-center animate-in fade-in slide-in-from-right duration-500">
            <div className="mb-8">
              <div className="w-24 h-24 mx-auto mb-6 bg-primary rounded-full flex items-center justify-center">
                <Sparkles className="h-12 w-12 text-primary-foreground" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Vitaj!</h2>
              <p className="text-muted-foreground">
                Si pripravený/á objavovať najlepšie eventy na Slovensku
              </p>
            </div>

            {/* Feature highlights */}
            <div className="space-y-4 mb-8 text-left">
              {[
                { title: 'Objavuj', desc: 'Koncerty, festivaly, šport a viac' },
                { title: 'Ukladaj', desc: 'Vytvor si zoznam obľúbených eventov' },
                { title: 'Zdieľaj', desc: 'Pozvi priateľov na eventy' },
              ].map((feature, i) => (
                <div 
                  key={i}
                  className={cn(
                    'flex items-center gap-4 p-4 bg-card rounded-xl border border-border',
                    'animate-in fade-in slide-in-from-right duration-500',
                  )}
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                    {i + 1}
                  </div>
                  <div>
                    <p className="font-semibold">{feature.title}</p>
                    <p className="text-sm text-muted-foreground">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button 
              size="lg" 
              className="w-full h-14 text-base gap-2"
              onClick={handleComplete}
            >
              Začať objavovať
              <ArrowRight className="h-5 w-5" />
            </Button>
          </div>
        )}
      </div>

      {/* Step indicators */}
      <div className="flex justify-center gap-2 pb-8 relative z-10">
        {[0, 1].map((s) => (
          <button
            key={s}
            onClick={() => setStep(s)}
            className={cn(
              'h-2 rounded-full transition-all',
              step === s ? 'w-8 bg-primary' : 'w-2 bg-muted'
            )}
          />
        ))}
      </div>
    </div>
  )
}
