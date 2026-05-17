import { z } from "zod/v4";

export const eventCategorySchema = z.enum([
  "koncerty",
  "festivaly",
  "jedlo-pitie",
  "rodina",
  "sport",
  "biznis",
  "kultura",
  "nocny-zivot",
]);

export type EventCategory = z.infer<typeof eventCategorySchema>;

export type EventPublic = {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  category: EventCategory;
  date: string;
  time: string;
  endTime?: string | null;
  venue: string;
  address: string;
  city: string;
  price: string;
  priceValue?: number | null;
  imageUrl: string | null;
  organizerId: string | null;
  organizerName: string;
  organizerLogo?: string | null;
  isPromoted: boolean;
  promotionType?: "featured" | "top" | "spotlight" | null;
  ticketUrl?: string | null;
  distance?: string | null;
  tags?: string[];
  attendees?: number | null;
  isFree: boolean;
  isIndoor: boolean;
  isSaved?: boolean;
};

export const eventStatusSchema = z.enum(["draft", "published", "hidden"]);

export const promotionTypeSchema = z.enum(["featured", "top", "spotlight"]);

export const eventFilterSchema = z.object({
  query: z.string().optional(),
  categories: z.array(eventCategorySchema).optional(),
  cities: z.array(z.string()).optional(),
  dateRange: z
    .enum(["dnes", "zajtra", "vikend", "tyzden", "mesiac", "vsetko"])
    .optional(),
  priceRange: z.enum(["vsetko", "zadarmo", "platene"]).optional(),
  location: z.enum(["indoor", "outdoor", "vsetko"]).optional(),
  distance: z.number().optional(),
  limit: z.number().min(1).max(100).optional(),
  offset: z.number().min(0).optional(),
});

export const eventCreateSchema = z.object({
  title: z.string().min(3).max(200),
  description: z.string().min(10).max(10000),
  shortDescription: z.string().min(5).max(300),
  category: eventCategorySchema,
  date: z.string(),
  time: z.string(),
  endTime: z.string().optional(),
  venue: z.string().min(1).max(200),
  address: z.string().min(1).max(500),
  city: z.string().min(1).max(100),
  price: z.string().max(50),
  priceValue: z.number().optional(),
  imageUrl: z.string().url().optional(),
  imageKey: z.string().optional(),
  ticketUrl: z.string().url().optional().or(z.literal("")),
  isFree: z.boolean().default(false),
  isIndoor: z.boolean().default(false),
  tags: z.array(z.string()).optional(),
});

export const promotionPlanSchema = z.object({
  planId: z.enum(["basic", "top", "featured", "spotlight"]),
  eventId: z.string(),
});

export const categories = [
  { id: "koncerty" as const, label: "Koncerty", icon: "🎵", color: "bg-pink-500" },
  {
    id: "festivaly" as const,
    label: "Festivaly",
    icon: "🎪",
    color: "bg-purple-500",
  },
  {
    id: "jedlo-pitie" as const,
    label: "Jedlo a pitie",
    icon: "🍽️",
    color: "bg-orange-500",
  },
  { id: "rodina" as const, label: "Rodina", icon: "👨‍👩‍👧", color: "bg-green-500" },
  { id: "sport" as const, label: "Šport", icon: "⚽", color: "bg-blue-500" },
  { id: "biznis" as const, label: "Biznis", icon: "💼", color: "bg-slate-500" },
  { id: "kultura" as const, label: "Kultúra", icon: "🎭", color: "bg-amber-500" },
  {
    id: "nocny-zivot" as const,
    label: "Nočný život",
    icon: "🌙",
    color: "bg-indigo-500",
  },
] as const;

export const slovakCities = [
  "Bratislava",
  "Košice",
  "Žilina",
  "Nitra",
  "Trnava",
  "Banská Bystrica",
  "Prešov",
  "Trenčín",
  "Martin",
  "Poprad",
] as const;

export const promotionPlans = [
  {
    id: "basic",
    name: "Základné",
    price: 0,
    duration: "Navždy",
    features: ["Zverejnenie eventu", "Základné zobrazenie v zozname"],
  },
  {
    id: "top",
    name: "Top pozícia",
    price: 29,
    duration: "7 dní",
    features: [
      "Prioritné umiestnenie vo vyhľadávaní",
      "Badge Top pozícia",
      "Zvýšená viditeľnosť",
    ],
  },
  {
    id: "featured",
    name: "Odporúčané",
    price: 49,
    duration: "7 dní",
    features: [
      "Sekcia Odporúčané na domovskej stránke",
      "Badge Odporúčané",
      "Väčšia karta v zozname",
    ],
    isPopular: true,
  },
  {
    id: "spotlight",
    name: "Spotlight",
    price: 99,
    duration: "3 dni",
    features: [
      "Spotlight carousel na domovskej stránke",
      "Maximálna viditeľnosť",
      "Prémiové umiestnenie",
    ],
  },
] as const;

export function formatEventDate(dateStr: string, timeStr?: string): string {
  const date = new Date(dateStr);
  const formatted = date.toLocaleDateString("sk-SK", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
  return timeStr ? `${formatted} · ${timeStr}` : formatted;
}

export function formatFullEventDate(
  dateStr: string,
  timeStr: string,
  endTime?: string,
): string {
  const date = new Date(dateStr);
  const formatted = date.toLocaleDateString("sk-SK", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  if (endTime) {
    return `${formatted}, ${timeStr} – ${endTime}`;
  }
  return `${formatted}, ${timeStr}`;
}

export function applyEventFilters<
  T extends {
    category: EventCategory;
    city: string;
    isFree: boolean;
    isIndoor: boolean;
    date: string;
    title: string;
    description: string;
    shortDescription: string;
  },
>(events: T[], filters: z.infer<typeof eventFilterSchema>): T[] {
  let result = [...events];

  if (filters.query?.trim()) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        e.shortDescription.toLowerCase().includes(q) ||
        e.city.toLowerCase().includes(q),
    );
  }

  if (filters.categories?.length) {
    result = result.filter((e) => filters.categories!.includes(e.category));
  }

  if (filters.cities?.length) {
    result = result.filter((e) => filters.cities!.includes(e.city));
  }

  if (filters.priceRange === "zadarmo") {
    result = result.filter((e) => e.isFree);
  } else if (filters.priceRange === "platene") {
    result = result.filter((e) => !e.isFree);
  }

  if (filters.location === "indoor") {
    result = result.filter((e) => e.isIndoor);
  } else if (filters.location === "outdoor") {
    result = result.filter((e) => !e.isIndoor);
  }

  if (filters.dateRange && filters.dateRange !== "vsetko") {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    result = result.filter((e) => {
      const eventDate = new Date(e.date);
      const eventDay = new Date(
        eventDate.getFullYear(),
        eventDate.getMonth(),
        eventDate.getDate(),
      );
      switch (filters.dateRange) {
        case "dnes":
          return eventDay.getTime() === today.getTime();
        case "zajtra": {
          const tomorrow = new Date(today);
          tomorrow.setDate(tomorrow.getDate() + 1);
          return eventDay.getTime() === tomorrow.getTime();
        }
        case "vikend": {
          const day = eventDay.getDay();
          const diff = (day === 0 ? 0 : 7 - day) + (6 - day);
          const weekendEnd = new Date(today);
          weekendEnd.setDate(today.getDate() + diff);
          return eventDay >= today && eventDay <= weekendEnd && day !== 1;
        }
        case "tyzden": {
          const weekEnd = new Date(today);
          weekEnd.setDate(weekEnd.getDate() + 7);
          return eventDay >= today && eventDay <= weekEnd;
        }
        case "mesiac": {
          const monthEnd = new Date(today);
          monthEnd.setMonth(monthEnd.getMonth() + 1);
          return eventDay >= today && eventDay <= monthEnd;
        }
        default:
          return true;
      }
    });
  }

  return result;
}
