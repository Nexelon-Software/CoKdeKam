'use client'

import Link from 'next/link'
import { CheckCircle, ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { BottomNav } from '@/components/bottom-nav'

export default function AddEventSuccessPage() {
  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      <main className="container max-w-2xl mx-auto px-4 py-12">
        <div className="text-center">
          <div className="w-20 h-20 mx-auto mb-6 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
            <CheckCircle className="h-10 w-10 text-green-600 dark:text-green-400" />
          </div>
          
          <h1 className="text-2xl font-bold mb-2">Event bol publikovaný!</h1>
          <p className="text-muted-foreground mb-8">
            Tvoj event je teraz viditeľný pre všetkých používateľov.
          </p>

          <div className="space-y-4 mb-8">
            <Link href="/">
              <Button className="w-full h-12 gap-2">
                Zobraziť event
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            
            <Link href="/pridat/promovat">
              <Button variant="outline" className="w-full h-12 gap-2">
                <Sparkles className="h-4 w-4" />
                Propagovať event
              </Button>
            </Link>
          </div>

          <div className="p-4 bg-secondary rounded-xl">
            <p className="text-sm text-muted-foreground">
              Tip: Propagovaný event má až 5x väčší dosah a zobrazuje sa na popredných miestach.
            </p>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  )
}
