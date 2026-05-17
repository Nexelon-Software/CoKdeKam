"use client";

import { MapPin, Search, X } from "lucide-react";

import { cn } from "@cokdekam/ui";
import { Button } from "@cokdekam/ui/button";
import { Input } from "@cokdekam/ui/input";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  city?: string;
  placeholder?: string;
  className?: string;
  onCityClick?: () => void;
}

export function SearchBar({
  value,
  onChange,
  city = "Bratislava",
  placeholder = "Hľadaj eventy...",
  className,
  onCityClick,
}: SearchBarProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-11 rounded-xl border-0 bg-secondary pl-10 pr-10"
        />
        {value ? (
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-1 top-1/2 h-8 w-8 -translate-y-1/2"
            onClick={() => onChange("")}
          >
            <X className="h-4 w-4" />
            <span className="sr-only">Vymazať</span>
          </Button>
        ) : null}
      </div>

      <Button
        variant="ghost"
        className="h-auto justify-start px-3 py-2 text-sm font-normal text-muted-foreground hover:text-foreground"
        onClick={onCityClick}
      >
        <MapPin className="mr-2 h-4 w-4 text-primary" />
        <span>{city}</span>
        <span className="ml-1 text-xs text-muted-foreground">• Zmeniť lokalitu</span>
      </Button>
    </div>
  );
}
