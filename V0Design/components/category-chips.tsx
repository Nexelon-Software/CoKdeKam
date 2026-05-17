'use client'

import { useRef, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { categories } from '@/lib/mock-data'
import { EventCategory } from '@/lib/types'
import { 
  Music, 
  Tent, 
  Utensils, 
  Users, 
  Dumbbell, 
  Briefcase, 
  Theater, 
  Moon 
} from 'lucide-react'

const categoryIcons: Record<EventCategory, React.ComponentType<{ className?: string }>> = {
  'koncerty': Music,
  'festivaly': Tent,
  'jedlo-pitie': Utensils,
  'rodina': Users,
  'sport': Dumbbell,
  'biznis': Briefcase,
  'kultura': Theater,
  'nocny-zivot': Moon,
}

const categoryColors: Record<EventCategory, string> = {
  'koncerty': 'bg-pink-100 text-pink-700 border-pink-200',
  'festivaly': 'bg-purple-100 text-purple-700 border-purple-200',
  'jedlo-pitie': 'bg-orange-100 text-orange-700 border-orange-200',
  'rodina': 'bg-green-100 text-green-700 border-green-200',
  'sport': 'bg-blue-100 text-blue-700 border-blue-200',
  'biznis': 'bg-slate-100 text-slate-700 border-slate-200',
  'kultura': 'bg-amber-100 text-amber-700 border-amber-200',
  'nocny-zivot': 'bg-indigo-100 text-indigo-700 border-indigo-200',
}

const categoryColorsActive: Record<EventCategory, string> = {
  'koncerty': 'bg-pink-600 text-white border-pink-600',
  'festivaly': 'bg-purple-600 text-white border-purple-600',
  'jedlo-pitie': 'bg-orange-600 text-white border-orange-600',
  'rodina': 'bg-green-600 text-white border-green-600',
  'sport': 'bg-blue-600 text-white border-blue-600',
  'biznis': 'bg-slate-600 text-white border-slate-600',
  'kultura': 'bg-amber-600 text-white border-amber-600',
  'nocny-zivot': 'bg-indigo-600 text-white border-indigo-600',
}

interface CategoryChipsProps {
  selectedCategories?: EventCategory[]
  onCategoryToggle?: (category: EventCategory) => void
  className?: string
}

export function CategoryChips({ 
  selectedCategories = [], 
  onCategoryToggle,
  className 
}: CategoryChipsProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Auto-scroll to show active category
    if (scrollRef.current && selectedCategories.length > 0) {
      const activeIndex = categories.findIndex(c => selectedCategories.includes(c.id))
      if (activeIndex > 0) {
        const scrollAmount = activeIndex * 100
        scrollRef.current.scrollTo({ left: scrollAmount, behavior: 'smooth' })
      }
    }
  }, [selectedCategories])

  return (
    <div 
      ref={scrollRef}
      className={cn(
        'flex gap-2 overflow-x-auto scrollbar-hide pb-1 -mx-4 px-4',
        className
      )}
    >
      {categories.map((category) => {
        const Icon = categoryIcons[category.id]
        const isActive = selectedCategories.includes(category.id)
        
        return (
          <button
            key={category.id}
            onClick={() => onCategoryToggle?.(category.id)}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium whitespace-nowrap transition-all',
              isActive 
                ? categoryColorsActive[category.id]
                : categoryColors[category.id],
              'hover:scale-105 active:scale-95'
            )}
          >
            <Icon className="h-4 w-4" />
            <span>{category.label}</span>
          </button>
        )
      })}
    </div>
  )
}
