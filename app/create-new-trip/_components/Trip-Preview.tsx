
"use client";

import React from "react";
import { MapPin, CalendarDays, Wallet, Hotel, ExternalLink, Clock } from "lucide-react";
import Image from "next/image";

type TripPreviewProps = {
  tripPlan: Record<string, any> | null;
};

const getText = (value: any, fallback = "Not specified") => {
  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }
  return fallback;
};

export default function TripPreview({ tripPlan }: TripPreviewProps) {
  if (!tripPlan) {
    return (
      

<div className="flex h-full min-h-125 w-full items-center justify-center p-3 sm:p-4">

  {/* Image container - control width and height here */}
  <div className="relative flex h-[95%] min-h-120 w-[98%] flex-col justify-end overflow-hidden rounded-2xl shadow-xl">

    {/* Background image */}
    <Image
      src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1600"
      alt="Beautiful mountain lake landscape"
      fill
      priority
      sizes="(max-width: 768px) 90vw, 85vw"
      className="object-cover"
    />

    {/* Gradient overlay */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />

    {/* Text content */}
    <div className="relative z-10 p-7 text-white sm:p-10">

      <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1.5 text-xs font-medium tracking-wider backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        YOUR NEXT ADVENTURE
      </span>

      <h2 className="max-w-sm text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
        Where do you want to go next?
      </h2>

      <p className="mt-4 max-w-sm text-sm leading-7 text-white/80">
        Discover beautiful destinations, explore new places, and
        create unforgettable memories with Avora.
      </p>

      <div className="mt-7 flex items-center gap-2 text-sm font-medium text-white/90">
        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
        Your journey starts here
      </div>

    </div>
  </div>
</div>

    );
  }

  const days = Array.isArray(tripPlan.days) ? tripPlan.days : [];
  const hotels = Array.isArray(tripPlan.hotels) ? tripPlan.hotels : [];

  const destination = getText(tripPlan.destination);
  const duration = getText(tripPlan.duration_days ?? days.length);
  const budget = getText(
    tripPlan.estimated_total_budget ??
      tripPlan.budget_category ??
      tripPlan.budget
  );

  return (
    <div className="h-full overflow-y-auto">
      {/* Header */}
      <div className="border-b p-5 sm:p-7">
        <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
          <MapPin className="h-4 w-4" />
          Your personalized journey
        </div>

        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          {destination}
        </h1>

        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {getText(tripPlan.overview, "Your personalized travel itinerary.")}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border bg-background p-3">
            <CalendarDays className="mb-2 h-4 w-4 text-primary" />
            <p className="text-lg font-bold">{duration}</p>
            <p className="text-xs text-muted-foreground">Days</p>
          </div>

          <div className="rounded-xl border bg-background p-3">
            <Wallet className="mb-2 h-4 w-4 text-primary" />
            <p className="truncate text-lg font-bold">{budget}</p>
            <p className="text-xs text-muted-foreground">Estimated budget</p>
          </div>

          <div className="col-span-2 rounded-xl border bg-background p-3 sm:col-span-1">
            <MapPin className="mb-2 h-4 w-4 text-primary" />
            <p className="text-lg font-bold">
              {getText(tripPlan.number_of_travelers ?? tripPlan.group_size, "—")}
            </p>
            <p className="text-xs text-muted-foreground">Travelers</p>
          </div>
        </div>
      </div>

      {/* Map placeholder */}
      <div className="p-5 pb-0 sm:p-7 sm:pb-0">
        <div className="flex min-h-[180px] flex-col items-center justify-center rounded-2xl border bg-muted/30 p-6 text-center">
          <MapPin className="mb-3 h-8 w-8 text-primary" />
          <h2 className="font-semibold">Interactive trip map</h2>
          <p className="mt-1 max-w-sm text-xs leading-5 text-muted-foreground">
            Your destination markers and travel routes will appear here when
            we connect the map component.
          </p>

          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destination)}`}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-primary hover:underline"
          >
            Explore destination on Google Maps
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>

      {/* Hotels */}
      {hotels.length > 0 && (
        <section className="p-5 sm:p-7">
          <div className="mb-4 flex items-center gap-2">
            <Hotel className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-bold">Recommended stays</h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {hotels.map((hotel: any, index: number) => {
              const name = getText(hotel.hotel_name ?? hotel.name, "Hotel");
              const address = getText(hotel.hotel_address ?? hotel.address, "");

              const mapsUrl =
                hotel.google_maps_url ||
                `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `${name} ${address} ${destination}`
                )}`;

              return (
                <div
                  key={hotel.hotel_id ?? index}
                  className="rounded-xl border bg-background p-4"
                >
                  <h3 className="font-semibold">{name}</h3>

                  {address && (
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                      {address}
                    </p>
                  )}

                  {hotel.price_per_night != null && (
                    <p className="mt-3 text-sm font-semibold">
                      {getText(hotel.price_per_night)}
                      <span className="ml-1 text-xs font-normal text-muted-foreground">
                        / night
                      </span>
                    </p>
                  )}

                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    View location <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Day-wise itinerary */}
      <section className="p-5 pt-0 sm:p-7 sm:pt-0">
        <h2 className="mb-5 text-lg font-bold">Your day-wise itinerary</h2>

        {days.length === 0 ? (
          <p className="rounded-xl border p-4 text-sm text-muted-foreground">
            No day-wise itinerary was returned. Check the generated trip data.
          </p>
        ) : (
          <div className="space-y-5">
            {days.map((day: any, dayIndex: number) => {
              const activities = Array.isArray(day.activities)
                ? day.activities
                : [];

              return (
                <div
                  key={day.day_number ?? dayIndex}
                  className="relative rounded-2xl border bg-background p-4 sm:p-5"
                >
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                        Day {day.day_number ?? dayIndex + 1}
                      </p>
                      <h3 className="mt-1 font-bold">
                        {getText(day.title, "Explore your destination")}
                      </h3>
                    </div>

                    {day.date && (
                      <span className="text-xs text-muted-foreground">
                        {getText(day.date)}
                      </span>
                    )}
                  </div>

                  {day.description && (
                    <p className="mb-4 text-sm leading-6 text-muted-foreground">
                      {getText(day.description)}
                    </p>
                  )}

                  <div className="space-y-4">
                    {activities.map((activity: any, activityIndex: number) => {
                      const place = getText(
                        activity.place_name ?? activity.title ?? activity.name,
                        "Activity"
                      );

                      const address = getText(
                        activity.place_address ?? activity.location,
                        ""
                      );

                      const mapsUrl =
                        activity.google_maps_url ||
                        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          `${place} ${address} ${destination}`
                        )}`;

                      return (
                        <div
                          key={activity.order ?? activityIndex}
                          className="flex gap-3"
                        >
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                            {activityIndex + 1}
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="text-sm font-semibold">
                                {place}
                              </h4>

                              {activity.time && (
                                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                                  <Clock className="h-3 w-3" />
                                  {getText(activity.time)}
                                </span>
                              )}
                            </div>

                            {activity.description && (
                              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                                {getText(activity.description)}
                              </p>
                            )}

                            {address && (
                              <p className="mt-1 text-xs text-muted-foreground">
                                {address}
                              </p>
                            )}

                            <a
                              href={mapsUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                            >
                              Open in Maps
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {day.meals && (
                    <div className="mt-4 rounded-xl bg-muted/40 p-3">
                      <p className="mb-2 text-xs font-semibold">Meals</p>
                      <p className="text-xs leading-5 text-muted-foreground">
                        {typeof day.meals === "string"
                          ? day.meals
                          : Object.entries(day.meals)
                              .map(([key, value]) => `${key}: ${value}`)
                              .join(" • ")}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
