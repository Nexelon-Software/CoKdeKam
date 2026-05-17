"use client";

import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Search } from "lucide-react";

import { formatEventDate } from "@cokdekam/validators";
import { Badge } from "@cokdekam/ui/badge";
import { Button } from "@cokdekam/ui/button";
import { Input } from "@cokdekam/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@cokdekam/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@cokdekam/ui/table";
import { toast } from "@cokdekam/ui/toast";

import { useTRPC } from "~/trpc/react";

type AdminEvent = {
  id: string;
  title: string;
  city: string;
  date: string;
  time: string;
  status: string;
  isPromoted: boolean;
  promotionType?: "featured" | "top" | "spotlight" | null;
};

export default function AdminEventsPage() {
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");

  const { data: events = [], isLoading } = useQuery(
    trpc.event.admin.list.queryOptions(),
  );

  const setStatus = useMutation(
    trpc.event.admin.setStatus.mutationOptions({
      onSuccess: () => {
        void queryClient.invalidateQueries(trpc.event.admin.pathFilter());
        toast.success("Stav eventu bol aktualizovaný");
      },
    }),
  );

  const setPromotion = useMutation(
    trpc.event.admin.setPromotion.mutationOptions({
      onSuccess: () => {
        void queryClient.invalidateQueries(trpc.event.admin.pathFilter());
        toast.success("Propagácia bola aktualizovaná");
      },
    }),
  );

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    if (!q) return events as AdminEvent[];
    return (events as AdminEvent[]).filter(
      (e) =>
        e.title.toLowerCase().includes(q) || e.city.toLowerCase().includes(q),
    );
  }, [events, search]);

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold">Eventy</h1>
        <p className="text-muted-foreground">
          Správa eventov pre Čo? Kde? Kam?
        </p>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Hľadať podľa názvu alebo mesta..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      {isLoading ? (
        <p className="text-muted-foreground">Načítavam eventy...</p>
      ) : (
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Názov</TableHead>
                <TableHead>Mesto</TableHead>
                <TableHead>Dátum</TableHead>
                <TableHead>Stav</TableHead>
                <TableHead>Propagácia</TableHead>
                <TableHead className="text-right">Akcie</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((event) => (
                <TableRow key={event.id}>
                  <TableCell className="font-medium">{event.title}</TableCell>
                  <TableCell>{event.city}</TableCell>
                  <TableCell>{formatEventDate(event.date, event.time)}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{event.status}</Badge>
                  </TableCell>
                  <TableCell>
                    {event.promotionType ? (
                      <Badge>{event.promotionType}</Badge>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Select
                        value={event.status}
                        onValueChange={(status) =>
                          setStatus.mutate({
                            eventId: event.id,
                            status: status as "draft" | "published" | "hidden",
                          })
                        }
                      >
                        <SelectTrigger className="h-8 w-[120px]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="published">Publikovaný</SelectItem>
                          <SelectItem value="draft">Koncept</SelectItem>
                          <SelectItem value="hidden">Skrytý</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select
                        value={event.promotionType ?? "none"}
                        onValueChange={(value) =>
                          setPromotion.mutate({
                            eventId: event.id,
                            promotionType:
                              value === "none"
                                ? null
                                : (value as "featured" | "top" | "spotlight"),
                          })
                        }
                      >
                        <SelectTrigger className="h-8 w-[130px]">
                          <SelectValue placeholder="Propagácia" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="none">Žiadna</SelectItem>
                          <SelectItem value="top">Top</SelectItem>
                          <SelectItem value="featured">Featured</SelectItem>
                          <SelectItem value="spotlight">Spotlight</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button variant="outline" size="sm" asChild>
                        <a href={`/event/${event.id}`} target="_blank" rel="noreferrer">
                          Zobraziť
                        </a>
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
