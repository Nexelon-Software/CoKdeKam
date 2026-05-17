"use client";

import { List, Map } from "lucide-react";

import { cn } from "@cokdekam/ui";
import { Button } from "@cokdekam/ui/button";

interface ViewToggleProps {
  view: "list" | "map";
  onViewChange: (view: "list" | "map") => void;
  className?: string;
}

export function ViewToggle({ view, onViewChange, className }: ViewToggleProps) {
  return (
    <div className={cn("flex gap-1 rounded-lg bg-secondary p-1", className)}>
      <Button
        variant="ghost"
        size="sm"
        className={cn(
          "h-8 rounded-md px-3",
          view === "list" && "bg-card shadow-sm",
        )}
        onClick={() => onViewChange("list")}
      >
        <List className="mr-1.5 h-4 w-4" />
        Zoznam
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className={cn(
          "h-8 rounded-md px-3",
          view === "map" && "bg-card shadow-sm",
        )}
        onClick={() => onViewChange("map")}
      >
        <Map className="mr-1.5 h-4 w-4" />
        Mapa
      </Button>
    </div>
  );
}
