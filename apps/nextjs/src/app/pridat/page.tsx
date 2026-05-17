"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Image as ImageIcon,
  Link as LinkIcon,
  MapPin,
  X,
} from "lucide-react";

import type { EventCategory } from "@cokdekam/validators";
import { categories, slovakCities } from "@cokdekam/validators";
import { cn } from "@cokdekam/ui";
import { Button } from "@cokdekam/ui/button";
import { Input } from "@cokdekam/ui/input";
import { Label } from "@cokdekam/ui/label";
import { Textarea } from "@cokdekam/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@cokdekam/ui/select";
import { Switch } from "@cokdekam/ui/switch";
import { toast } from "@cokdekam/ui/toast";

import { UploadButton } from "~/lib/uploadthing";
import { useTRPC } from "~/trpc/react";

interface EventFormData {
  title: string;
  description: string;
  category: EventCategory | "";
  date: string;
  time: string;
  endTime: string;
  venue: string;
  address: string;
  city: string;
  isFree: boolean;
  price: string;
  ticketUrl: string;
  imageUrl: string;
  imageKey: string;
}

const initialFormData: EventFormData = {
  title: "",
  description: "",
  category: "",
  date: "",
  time: "",
  endTime: "",
  venue: "",
  address: "",
  city: "",
  isFree: false,
  price: "",
  ticketUrl: "",
  imageUrl: "",
  imageKey: "",
};

const steps = [
  { id: 1, title: "Základné info" },
  { id: 2, title: "Dátum a miesto" },
  { id: 3, title: "Vstupenky" },
  { id: 4, title: "Médiá" },
  { id: 5, title: "Náhľad" },
];

export default function AddEventPage() {
  const router = useRouter();
  const trpc = useTRPC();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<EventFormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<Record<keyof EventFormData, string>>>({});

  const createMutation = useMutation(
    trpc.event.create.mutationOptions({
      onSuccess: (created) => {
        sessionStorage.setItem("cokdekam-last-event-id", created.id);
        toast.success("Event bol publikovaný");
        router.push("/pridat/uspech");
      },
      onError: (err) => {
        toast.error(err.message);
      },
    }),
  );

  const updateField = <K extends keyof EventFormData>(
    field: K,
    value: EventFormData[K],
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Partial<Record<keyof EventFormData, string>> = {};

    if (step === 1) {
      if (!formData.title.trim()) newErrors.title = "Názov je povinný";
      if (!formData.description.trim()) newErrors.description = "Popis je povinný";
      if (!formData.category) newErrors.category = "Kategória je povinná";
    }
    if (step === 2) {
      if (!formData.date) newErrors.date = "Dátum je povinný";
      if (!formData.time) newErrors.time = "Čas je povinný";
      if (!formData.venue.trim()) newErrors.venue = "Miesto je povinné";
      if (!formData.address.trim()) newErrors.address = "Adresa je povinná";
      if (!formData.city) newErrors.city = "Mesto je povinné";
    }
    if (step === 3 && !formData.isFree && !formData.price.trim()) {
      newErrors.price = "Cena je povinná pre platené eventy";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, steps.length));
    }
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = () => {
    if (!validateStep(3) || !formData.category) return;

    const shortDescription =
      formData.description.length > 300
        ? `${formData.description.slice(0, 297)}...`
        : formData.description;

    createMutation.mutate({
      title: formData.title,
      description: formData.description,
      shortDescription,
      category: formData.category,
      date: formData.date,
      time: formData.time,
      endTime: formData.endTime || undefined,
      venue: formData.venue,
      address: formData.address,
      city: formData.city,
      price: formData.isFree ? "Zadarmo" : formData.price,
      imageUrl: formData.imageUrl || undefined,
      imageKey: formData.imageKey || undefined,
      ticketUrl: formData.ticketUrl || "",
      isFree: formData.isFree,
      isIndoor: false,
    });
  };

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-8">
      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="container mx-auto max-w-2xl px-4">
          <div className="flex h-14 items-center">
            <Link href="/">
              <Button variant="ghost" size="icon" className="mr-2">
                <ArrowLeft className="h-5 w-5" />
                <span className="sr-only">Späť</span>
              </Button>
            </Link>
            <h1 className="text-lg font-semibold">Pridať event</h1>
          </div>

          <div className="flex items-center justify-between pb-4">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <button
                  type="button"
                  onClick={() => currentStep > step.id && setCurrentStep(step.id)}
                  disabled={currentStep < step.id}
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium transition-colors",
                    currentStep === step.id && "bg-primary text-primary-foreground",
                    currentStep > step.id && "bg-green-500 text-white",
                    currentStep < step.id && "bg-secondary text-muted-foreground",
                  )}
                >
                  {currentStep > step.id ? <Check className="h-4 w-4" /> : step.id}
                </button>
                {index < steps.length - 1 ? (
                  <div
                    className={cn(
                      "mx-1 h-0.5 w-8",
                      currentStep > step.id ? "bg-green-500" : "bg-secondary",
                    )}
                  />
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </header>

      <main className="container mx-auto max-w-2xl px-4 py-6">
        {currentStep === 1 ? (
          <div className="space-y-6">
            <div>
              <h2 className="mb-1 text-xl font-bold">Základné informácie</h2>
              <p className="text-sm text-muted-foreground">Povedz nám o svojom evente</p>
            </div>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Názov eventu *</Label>
                <Input
                  id="title"
                  placeholder="Napr. Jazz Night Bratislava"
                  value={formData.title}
                  onChange={(e) => updateField("title", e.target.value)}
                  className={cn(errors.title && "border-destructive")}
                />
                {errors.title ? (
                  <p className="mt-1 text-sm text-destructive">{errors.title}</p>
                ) : null}
              </div>
              <div>
                <Label htmlFor="description">Popis *</Label>
                <Textarea
                  id="description"
                  placeholder="Opíš, o čom je tvoj event..."
                  rows={5}
                  value={formData.description}
                  onChange={(e) => updateField("description", e.target.value)}
                  className={cn(errors.description && "border-destructive")}
                />
                {errors.description ? (
                  <p className="mt-1 text-sm text-destructive">{errors.description}</p>
                ) : null}
              </div>
              <div>
                <Label>Kategória *</Label>
                <Select
                  value={formData.category}
                  onValueChange={(v) => updateField("category", v as EventCategory)}
                >
                  <SelectTrigger className={cn(errors.category && "border-destructive")}>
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
                {errors.category ? (
                  <p className="mt-1 text-sm text-destructive">{errors.category}</p>
                ) : null}
              </div>
            </div>
          </div>
        ) : null}

        {currentStep === 2 ? (
          <div className="space-y-6">
            <div>
              <h2 className="mb-1 text-xl font-bold">Dátum a miesto</h2>
              <p className="text-sm text-muted-foreground">Kedy a kde sa event koná?</p>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="date">Dátum začiatku *</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => updateField("date", e.target.value)}
                      className={cn("pl-10", errors.date && "border-destructive")}
                    />
                  </div>
                  {errors.date ? (
                    <p className="mt-1 text-sm text-destructive">{errors.date}</p>
                  ) : null}
                </div>
                <div>
                  <Label htmlFor="time">Čas začiatku *</Label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="time"
                      type="time"
                      value={formData.time}
                      onChange={(e) => updateField("time", e.target.value)}
                      className={cn("pl-10", errors.time && "border-destructive")}
                    />
                  </div>
                  {errors.time ? (
                    <p className="mt-1 text-sm text-destructive">{errors.time}</p>
                  ) : null}
                </div>
              </div>
              <div>
                <Label htmlFor="endTime">Čas konca</Label>
                <Input
                  id="endTime"
                  type="time"
                  value={formData.endTime}
                  onChange={(e) => updateField("endTime", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="venue">Miesto konania *</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="venue"
                    placeholder="Napr. Stará tržnica"
                    value={formData.venue}
                    onChange={(e) => updateField("venue", e.target.value)}
                    className={cn("pl-10", errors.venue && "border-destructive")}
                  />
                </div>
                {errors.venue ? (
                  <p className="mt-1 text-sm text-destructive">{errors.venue}</p>
                ) : null}
              </div>
              <div>
                <Label htmlFor="address">Adresa *</Label>
                <Input
                  id="address"
                  placeholder="Námestie SNP 25, 811 01 Bratislava"
                  value={formData.address}
                  onChange={(e) => updateField("address", e.target.value)}
                  className={cn(errors.address && "border-destructive")}
                />
                {errors.address ? (
                  <p className="mt-1 text-sm text-destructive">{errors.address}</p>
                ) : null}
              </div>
              <div>
                <Label>Mesto *</Label>
                <Select
                  value={formData.city}
                  onValueChange={(v) => updateField("city", v)}
                >
                  <SelectTrigger className={cn(errors.city && "border-destructive")}>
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
                {errors.city ? (
                  <p className="mt-1 text-sm text-destructive">{errors.city}</p>
                ) : null}
              </div>
            </div>
          </div>
        ) : null}

        {currentStep === 3 ? (
          <div className="space-y-6">
            <div>
              <h2 className="mb-1 text-xl font-bold">Vstupenky</h2>
              <p className="text-sm text-muted-foreground">Nastav cenu a predaj lístkov</p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-xl bg-secondary p-4">
                <div>
                  <p className="font-medium">Event je zadarmo</p>
                  <p className="text-sm text-muted-foreground">Vstup bez poplatku</p>
                </div>
                <Switch
                  checked={formData.isFree}
                  onCheckedChange={(checked) => updateField("isFree", checked)}
                />
              </div>
              {!formData.isFree ? (
                <>
                  <div>
                    <Label htmlFor="price">Cena vstupenky *</Label>
                    <Input
                      id="price"
                      placeholder="Napr. 15€"
                      value={formData.price}
                      onChange={(e) => updateField("price", e.target.value)}
                      className={cn(errors.price && "border-destructive")}
                    />
                    {errors.price ? (
                      <p className="mt-1 text-sm text-destructive">{errors.price}</p>
                    ) : null}
                  </div>
                  <div>
                    <Label htmlFor="ticketUrl">Odkaz na predaj lístkov</Label>
                    <div className="relative">
                      <LinkIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="ticketUrl"
                        type="url"
                        placeholder="https://..."
                        value={formData.ticketUrl}
                        onChange={(e) => updateField("ticketUrl", e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                </>
              ) : null}
            </div>
          </div>
        ) : null}

        {currentStep === 4 ? (
          <div className="space-y-6">
            <div>
              <h2 className="mb-1 text-xl font-bold">Médiá</h2>
              <p className="text-sm text-muted-foreground">Pridaj úvodnú fotku eventu</p>
            </div>
            <div className="space-y-4">
              {formData.imageUrl ? (
                <div className="relative aspect-video overflow-hidden rounded-xl border border-border">
                  <Image
                    src={formData.imageUrl}
                    alt="Preview"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                  <Button
                    variant="destructive"
                    size="icon"
                    className="absolute right-2 top-2 h-8 w-8"
                    onClick={() => {
                      updateField("imageUrl", "");
                      updateField("imageKey", "");
                    }}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <UploadButton
                  endpoint="imageUploader"
                  onClientUploadComplete={(res) => {
                    const file = res[0];
                    if (file) {
                      updateField("imageUrl", file.url);
                      updateField("imageKey", file.key);
                    }
                  }}
                  onUploadError={(err) => {
                    toast.error(err.message);
                  }}
                />
              )}
              <div>
                <Label htmlFor="imageUrl">Alebo vlož URL obrázka</Label>
                <div className="relative">
                  <ImageIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="imageUrl"
                    type="url"
                    placeholder="https://..."
                    value={formData.imageUrl}
                    onChange={(e) => updateField("imageUrl", e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {currentStep === 5 ? (
          <div className="space-y-6">
            <div>
              <h2 className="mb-1 text-xl font-bold">Náhľad</h2>
              <p className="text-sm text-muted-foreground">
                Skontroluj svoj event pred publikovaním
              </p>
            </div>
            <div className="overflow-hidden rounded-xl border border-border bg-card">
              {formData.imageUrl ? (
                <div className="relative aspect-video">
                  <Image
                    src={formData.imageUrl}
                    alt={formData.title}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
              ) : null}
              <div className="space-y-4 p-4">
                <div>
                  <p className="mb-1 text-xs uppercase tracking-wider text-muted-foreground">
                    {categories.find((c) => c.id === formData.category)?.label ??
                      "Kategória"}
                  </p>
                  <h3 className="text-xl font-bold">{formData.title || "Názov eventu"}</h3>
                </div>
                <p className="line-clamp-3 text-sm text-muted-foreground">
                  {formData.description || "Popis eventu..."}
                </p>
                <p className="text-lg font-bold text-primary">
                  {formData.isFree ? "Zadarmo" : formData.price || "Cena"}
                </p>
              </div>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950/20">
              <p className="text-sm text-amber-800 dark:text-amber-200">
                Po publikovaní môžeš event propagovať pre väčší dosah.{" "}
                <Link href="/pridat/promovat" className="ml-1 font-medium underline">
                  Zobraziť možnosti propagácie
                </Link>
              </p>
            </div>
          </div>
        ) : null}

        <div className="mt-8 flex gap-3">
          {currentStep > 1 ? (
            <Button variant="outline" onClick={prevStep} className="flex-1">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Späť
            </Button>
          ) : null}
          {currentStep < steps.length ? (
            <Button onClick={nextStep} className="flex-1">
              Ďalej
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              className="flex-1"
              disabled={createMutation.isPending}
            >
              Publikovať event
              <Check className="ml-2 h-4 w-4" />
            </Button>
          )}
        </div>
      </main>
    </div>
  );
}
