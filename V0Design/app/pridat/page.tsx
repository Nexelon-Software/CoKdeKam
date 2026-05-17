'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { 
  ArrowLeft, 
  ArrowRight, 
  Calendar,
  Clock,
  MapPin,
  Image as ImageIcon,
  Link as LinkIcon,
  Check,
  Upload,
  X
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { BottomNav } from '@/components/bottom-nav'
import { categories, slovakCities } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import Link from 'next/link'

interface EventFormData {
  title: string
  description: string
  category: string
  date: string
  time: string
  endDate: string
  endTime: string
  venue: string
  address: string
  city: string
  isFree: boolean
  price: string
  ticketUrl: string
  imageUrl: string
  contactEmail: string
  contactPhone: string
}

const initialFormData: EventFormData = {
  title: '',
  description: '',
  category: '',
  date: '',
  time: '',
  endDate: '',
  endTime: '',
  venue: '',
  address: '',
  city: '',
  isFree: false,
  price: '',
  ticketUrl: '',
  imageUrl: '',
  contactEmail: '',
  contactPhone: '',
}

const steps = [
  { id: 1, title: 'Základné info', icon: '1' },
  { id: 2, title: 'Dátum a miesto', icon: '2' },
  { id: 3, title: 'Vstupenky', icon: '3' },
  { id: 4, title: 'Médiá', icon: '4' },
  { id: 5, title: 'Náhľad', icon: '5' },
]

export default function AddEventPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<EventFormData>(initialFormData)
  const [errors, setErrors] = useState<Partial<Record<keyof EventFormData, string>>>({})

  const updateField = <K extends keyof EventFormData>(field: K, value: EventFormData[K]) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  const validateStep = (step: number): boolean => {
    const newErrors: Partial<Record<keyof EventFormData, string>> = {}

    if (step === 1) {
      if (!formData.title.trim()) newErrors.title = 'Názov je povinný'
      if (!formData.description.trim()) newErrors.description = 'Popis je povinný'
      if (!formData.category) newErrors.category = 'Kategória je povinná'
    }

    if (step === 2) {
      if (!formData.date) newErrors.date = 'Dátum je povinný'
      if (!formData.time) newErrors.time = 'Čas je povinný'
      if (!formData.venue.trim()) newErrors.venue = 'Miesto je povinné'
      if (!formData.city) newErrors.city = 'Mesto je povinné'
    }

    if (step === 3) {
      if (!formData.isFree && !formData.price.trim()) {
        newErrors.price = 'Cena je povinná pre platené eventy'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length))
    }
  }

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1))
  }

  const handleSubmit = () => {
    // In a real app, this would submit to the backend
    router.push('/pridat/uspech')
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="container max-w-2xl mx-auto px-4">
          <div className="flex items-center h-14">
            <Link href="/">
              <Button variant="ghost" size="icon" className="mr-2">
                <ArrowLeft className="h-5 w-5" />
                <span className="sr-only">Späť</span>
              </Button>
            </Link>
            <h1 className="text-lg font-semibold">Pridať event</h1>
          </div>

          {/* Progress steps */}
          <div className="flex items-center justify-between pb-4">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <button
                  onClick={() => currentStep > step.id && setCurrentStep(step.id)}
                  disabled={currentStep < step.id}
                  className={cn(
                    'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors',
                    currentStep === step.id && 'bg-primary text-primary-foreground',
                    currentStep > step.id && 'bg-green-500 text-white',
                    currentStep < step.id && 'bg-secondary text-muted-foreground'
                  )}
                >
                  {currentStep > step.id ? <Check className="h-4 w-4" /> : step.id}
                </button>
                {index < steps.length - 1 && (
                  <div 
                    className={cn(
                      'w-8 h-0.5 mx-1',
                      currentStep > step.id ? 'bg-green-500' : 'bg-secondary'
                    )}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </header>

      <main className="container max-w-2xl mx-auto px-4 py-6">
        {/* Step 1: Basic Info */}
        {currentStep === 1 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right duration-300">
            <div>
              <h2 className="text-xl font-bold mb-1">Základné informácie</h2>
              <p className="text-muted-foreground text-sm">Povedz nám o svojom evente</p>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Názov eventu *</Label>
                <Input
                  id="title"
                  placeholder="Napr. Jazz Night Bratislava"
                  value={formData.title}
                  onChange={(e) => updateField('title', e.target.value)}
                  className={cn(errors.title && 'border-destructive')}
                />
                {errors.title && <p className="text-sm text-destructive mt-1">{errors.title}</p>}
              </div>

              <div>
                <Label htmlFor="description">Popis *</Label>
                <Textarea
                  id="description"
                  placeholder="Opíš, o čom je tvoj event..."
                  rows={5}
                  value={formData.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  className={cn(errors.description && 'border-destructive')}
                />
                {errors.description && <p className="text-sm text-destructive mt-1">{errors.description}</p>}
              </div>

              <div>
                <Label htmlFor="category">Kategória *</Label>
                <Select value={formData.category} onValueChange={(v) => updateField('category', v)}>
                  <SelectTrigger className={cn(errors.category && 'border-destructive')}>
                    <SelectValue placeholder="Vyber kategóriu" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id}>
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.category && <p className="text-sm text-destructive mt-1">{errors.category}</p>}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Date & Location */}
        {currentStep === 2 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right duration-300">
            <div>
              <h2 className="text-xl font-bold mb-1">Dátum a miesto</h2>
              <p className="text-muted-foreground text-sm">Kedy a kde sa event koná?</p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="date">Dátum začiatku *</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => updateField('date', e.target.value)}
                      className={cn('pl-10', errors.date && 'border-destructive')}
                    />
                  </div>
                  {errors.date && <p className="text-sm text-destructive mt-1">{errors.date}</p>}
                </div>
                <div>
                  <Label htmlFor="time">Čas začiatku *</Label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="time"
                      type="time"
                      value={formData.time}
                      onChange={(e) => updateField('time', e.target.value)}
                      className={cn('pl-10', errors.time && 'border-destructive')}
                    />
                  </div>
                  {errors.time && <p className="text-sm text-destructive mt-1">{errors.time}</p>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="endDate">Dátum konca</Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => updateField('endDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="endTime">Čas konca</Label>
                  <Input
                    id="endTime"
                    type="time"
                    value={formData.endTime}
                    onChange={(e) => updateField('endTime', e.target.value)}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="venue">Miesto konania *</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="venue"
                    placeholder="Napr. Stará tržnica"
                    value={formData.venue}
                    onChange={(e) => updateField('venue', e.target.value)}
                    className={cn('pl-10', errors.venue && 'border-destructive')}
                  />
                </div>
                {errors.venue && <p className="text-sm text-destructive mt-1">{errors.venue}</p>}
              </div>

              <div>
                <Label htmlFor="address">Adresa</Label>
                <Input
                  id="address"
                  placeholder="Námestie SNP 25, 811 01 Bratislava"
                  value={formData.address}
                  onChange={(e) => updateField('address', e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="city">Mesto *</Label>
                <Select value={formData.city} onValueChange={(v) => updateField('city', v)}>
                  <SelectTrigger className={cn(errors.city && 'border-destructive')}>
                    <SelectValue placeholder="Vyber mesto" />
                  </SelectTrigger>
                  <SelectContent>
                    {slovakCities.map((city) => (
                      <SelectItem key={city} value={city}>
                        {city}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.city && <p className="text-sm text-destructive mt-1">{errors.city}</p>}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Tickets */}
        {currentStep === 3 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right duration-300">
            <div>
              <h2 className="text-xl font-bold mb-1">Vstupenky</h2>
              <p className="text-muted-foreground text-sm">Nastav cenu a predaj lístkov</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-secondary rounded-xl">
                <div>
                  <p className="font-medium">Event je zadarmo</p>
                  <p className="text-sm text-muted-foreground">Vstup bez poplatku</p>
                </div>
                <Switch
                  checked={formData.isFree}
                  onCheckedChange={(checked) => updateField('isFree', checked)}
                />
              </div>

              {!formData.isFree && (
                <>
                  <div>
                    <Label htmlFor="price">Cena vstupenky *</Label>
                    <Input
                      id="price"
                      placeholder="Napr. 15€ alebo od 10€"
                      value={formData.price}
                      onChange={(e) => updateField('price', e.target.value)}
                      className={cn(errors.price && 'border-destructive')}
                    />
                    {errors.price && <p className="text-sm text-destructive mt-1">{errors.price}</p>}
                  </div>

                  <div>
                    <Label htmlFor="ticketUrl">Odkaz na predaj lístkov</Label>
                    <div className="relative">
                      <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="ticketUrl"
                        type="url"
                        placeholder="https://..."
                        value={formData.ticketUrl}
                        onChange={(e) => updateField('ticketUrl', e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <Label htmlFor="contactEmail">Kontaktný email</Label>
                <Input
                  id="contactEmail"
                  type="email"
                  placeholder="info@example.sk"
                  value={formData.contactEmail}
                  onChange={(e) => updateField('contactEmail', e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="contactPhone">Kontaktný telefón</Label>
                <Input
                  id="contactPhone"
                  type="tel"
                  placeholder="+421 900 123 456"
                  value={formData.contactPhone}
                  onChange={(e) => updateField('contactPhone', e.target.value)}
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Media */}
        {currentStep === 4 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right duration-300">
            <div>
              <h2 className="text-xl font-bold mb-1">Médiá</h2>
              <p className="text-muted-foreground text-sm">Pridaj úvodnú fotku eventu</p>
            </div>

            <div className="space-y-4">
              <div>
                <Label>Úvodná fotka</Label>
                <div className="mt-2">
                  {formData.imageUrl ? (
                    <div className="relative aspect-video rounded-xl overflow-hidden border border-border">
                      <img
                        src={formData.imageUrl}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                      <Button
                        variant="destructive"
                        size="icon"
                        className="absolute top-2 right-2 h-8 w-8"
                        onClick={() => updateField('imageUrl', '')}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center aspect-video rounded-xl border-2 border-dashed border-border hover:border-primary/50 cursor-pointer transition-colors">
                      <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                      <p className="text-sm font-medium">Nahrať fotku</p>
                      <p className="text-xs text-muted-foreground">PNG, JPG do 5MB</p>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0]
                          if (file) {
                            // In a real app, this would upload to storage
                            const url = URL.createObjectURL(file)
                            updateField('imageUrl', url)
                          }
                        }}
                      />
                    </label>
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="imageUrl">Alebo vlož URL obrázka</Label>
                <div className="relative">
                  <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="imageUrl"
                    type="url"
                    placeholder="https://..."
                    value={formData.imageUrl}
                    onChange={(e) => updateField('imageUrl', e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 5: Preview */}
        {currentStep === 5 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right duration-300">
            <div>
              <h2 className="text-xl font-bold mb-1">Náhľad</h2>
              <p className="text-muted-foreground text-sm">Skontroluj svoj event pred publikovaním</p>
            </div>

            <div className="bg-card rounded-xl border border-border overflow-hidden">
              {formData.imageUrl && (
                <div className="aspect-video relative">
                  <img
                    src={formData.imageUrl}
                    alt={formData.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              
              <div className="p-4 space-y-4">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                    {categories.find(c => c.id === formData.category)?.label || 'Kategória'}
                  </p>
                  <h3 className="text-xl font-bold">{formData.title || 'Názov eventu'}</h3>
                </div>

                <div className="space-y-2 text-sm">
                  <p className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    {formData.date || 'Dátum'} o {formData.time || 'čas'}
                  </p>
                  <p className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    {formData.venue || 'Miesto'}, {formData.city || 'Mesto'}
                  </p>
                </div>

                <p className="text-muted-foreground text-sm line-clamp-3">
                  {formData.description || 'Popis eventu...'}
                </p>

                <div className="pt-2 border-t border-border">
                  <p className="text-lg font-bold text-primary">
                    {formData.isFree ? 'Zadarmo' : formData.price || 'Cena'}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900 rounded-xl">
              <p className="text-sm text-amber-800 dark:text-amber-200">
                Po publikovaní môžeš event propagovať pre väčší dosah. 
                <Link href="/pridat/promovat" className="underline font-medium ml-1">
                  Zobraziť možnosti propagácie
                </Link>
              </p>
            </div>
          </div>
        )}

        {/* Navigation buttons */}
        <div className="flex gap-3 mt-8">
          {currentStep > 1 && (
            <Button variant="outline" onClick={prevStep} className="flex-1">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Späť
            </Button>
          )}
          
          {currentStep < steps.length ? (
            <Button onClick={nextStep} className="flex-1">
              Ďalej
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          ) : (
            <Button onClick={handleSubmit} className="flex-1">
              Publikovať event
              <Check className="h-4 w-4 ml-2" />
            </Button>
          )}
        </div>
      </main>

      <BottomNav />
    </div>
  )
}
