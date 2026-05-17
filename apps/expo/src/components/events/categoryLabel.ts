import type { EventCategory } from "@cokdekam/validators";
import { categories } from "@cokdekam/validators";

export function categoryLabel(category: EventCategory | string): string {
  const found = categories.find((c) => c.id === category);
  if (found) return found.label;
  if (category === "jedlo-pitie") return "Jedlo a pitie";
  if (category === "nocny-zivot") return "Nočný život";
  return category.charAt(0).toUpperCase() + category.slice(1);
}
