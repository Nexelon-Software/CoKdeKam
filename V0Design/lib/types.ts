export interface Event {
  id: string
  title: string
  description: string
  shortDescription: string
  category: EventCategory
  date: string
  time: string
  endTime?: string
  venue: string
  address: string
  city: string
  price: string
  priceValue?: number
  imageUrl: string
  organizerId: string
  organizerName: string
  organizerLogo?: string
  isPromoted: boolean
  promotionType?: 'featured' | 'top' | 'spotlight'
  ticketUrl?: string
  distance?: string
  tags?: string[]
  attendees?: number
  isFree: boolean
  isIndoor: boolean
}

export type EventCategory = 
  | 'koncerty'
  | 'festivaly'
  | 'jedlo-pitie'
  | 'rodina'
  | 'sport'
  | 'biznis'
  | 'kultura'
  | 'nocny-zivot'

export interface CategoryInfo {
  id: EventCategory
  label: string
  icon: string
  color: string
}

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  savedEvents: string[]
  followedCategories: EventCategory[]
  followedCities: string[]
  isOrganizer: boolean
}

export interface Organizer {
  id: string
  name: string
  logo?: string
  description: string
  website?: string
  eventsCount: number
  followersCount: number
}

export interface FilterState {
  categories: EventCategory[]
  cities: string[]
  dateRange: 'dnes' | 'zajtra' | 'vikend' | 'tyzden' | 'mesiac' | 'vsetko'
  priceRange: 'vsetko' | 'zadarmo' | 'platene'
  location: 'indoor' | 'outdoor' | 'vsetko'
  distance?: number
}

export interface PromotionPlan {
  id: string
  name: string
  price: number
  duration: string
  features: string[]
  isPopular?: boolean
}
