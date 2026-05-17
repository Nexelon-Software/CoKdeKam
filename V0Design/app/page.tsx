'use client'

import { useState, useEffect } from 'react'
import { WelcomeScreen } from '@/components/welcome-screen'
import { HomeScreen } from '@/components/home-screen'
import { BottomNav } from '@/components/bottom-nav'

export default function Home() {
  const [showWelcome, setShowWelcome] = useState(true)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check if user has already completed onboarding
    const hasOnboarded = localStorage.getItem('cokdekam-onboarded')
    if (hasOnboarded) {
      setShowWelcome(false)
    }
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse">
          <div className="text-xl font-bold">
            <span className="text-primary">Čo?</span>
            <span className="text-foreground mx-0.5">Kde?</span>
            <span className="text-primary">Kam?</span>
          </div>
        </div>
      </div>
    )
  }

  if (showWelcome) {
    return <WelcomeScreen onComplete={() => setShowWelcome(false)} />
  }

  return (
    <>
      <HomeScreen />
      <BottomNav />
    </>
  )
}
