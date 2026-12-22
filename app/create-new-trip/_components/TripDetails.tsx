
"use client";

import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import {
  CalendarDays,
  MapPin,
  Users,
  Wallet,
  Hotel,
  Clock,
  Plane,
  Sparkles,
  ExternalLink,
  Navigation,
  ArrowUpRight,
} from "lucide-react";

import type { MapPlace } from "@/app/create-new-trip/_components/Trip-Map";

const TripMap = dynamic(
  () => import("@/app/create-new-trip/_components/Trip-Map"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[420px] items-center justify-center rounded-2xl bg-muted">
        Loading map...
      </div>
    ),
  }
);

type Props = {
  trip: {
    title: string;
    destination: string;
    tripPlan: Record<string, any>;
    createdAt: number;
  };
};

function mapsLink(name: string, address = "") {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${name} ${address}`
  )}`;
}

function formatMoney(value: any, currency = "INR") {
  if (typeof value !== "number") {
    return value || "Not specified";
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

export default function TripDetails({ trip }: Props) {
  const plan = trip.tripPlan || {};
  const days = Array.isArray(plan.days) ? plan.days : [];
  const hotels = Array.isArray(plan.hotels) ? plan.hotels : [];

  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedPlace, setSelectedPlace] = useState<string | null>(
    null
  );

  const selectedDayData =
    selectedDay === 0
      ? days
      : days.filter(
          (day: any) => day.day_number === selectedDay
        );

  const places: MapPlace[] = useMemo(() => {
    return selectedDayData.flatMap((day: any, dayIndex: number) =>
      (Array.isArray(day.activities) ? day.activities : [])
        .map((activity: any, index: number) => ({
          id: `${day.day_number || dayIndex + 1}-${index}`,
          name: activity.place_name || activity.name || "Unnamed place",
          address: activity.place_address || "",
          description: activity.description || "",
          time: activity.time || "",
          latitude: Number(activity.latitude),
          longitude: Number(activity.longitude),
          day: day.day_number || dayIndex + 1,
          photoQuery: activity.photo_query || "",
          mapsUrl:
            activity.google_maps_url ||
            mapsLink(
              activity.place_name || activity.name || "",
              activity.place_address || ""
            ),
        }))
        .filter(
          (place: MapPlace) =>
            Number.isFinite(place.latitude) &&
            Number.isFinite(place.longitude) &&
            place.latitude !== 0 &&
            place.longitude !== 0
        )
    );
  }, [selectedDayData]);

  const selectedActivity = selectedDayData
    .flatMap((day: any) => day.activities || [])
    .find((activity: any, index: number) => {
      const day = selectedDayData.find((d: any) =>
        (d.activities || []).includes(activity)
      );

      return (
        `${day?.day_number || 1}-${index}` === selectedPlace
      );
    });

  const currency = plan.currency || "INR";

  const overview = [
    {
      label: "Duration",
      value: `${plan.duration_days || days.length || "—"} Days`,
      icon: CalendarDays,
    },
    {
      label: "Travelers",
      value: plan.group_size || plan.number_of_travelers || "Not specified",
      icon: Users,
    },
    {
      label: "Budget",
      value: formatMoney(plan.estimated_total_budget, currency),
      icon: Wallet,
    },
    {
      label: "Destination",
      value: plan.destination || trip.destination,
      icon: MapPin,
    },
  ];

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-[1600px] space-y-6 px-4 py-6 lg:px-8">

        {/* Header */}
        <header className="space-y-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Plane className="h-4 w-4" />
            Avora / My Trips / Trip Details
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="mb-2 flex items-center gap-2 text-primary">
                <Sparkles className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Your Adventure
                </span>
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {trip.title || `Trip to ${trip.destination}`}
              </h1>

              <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                {plan.destination || trip.destination}
              </p>
            </div>

            <span className="rounded-full bg-primary/10 px-4 py-2 text-xs font-medium text-primary">
              Saved itinerary
            </span>
          </div>
        </header>

        {/* Overview */}
        <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          {overview.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border bg-card p-4"
            >
              <item.icon className="mb-3 h-5 w-5 text-primary" />
              <p className="text-xs text-muted-foreground">
                {item.label}
              </p>
              <p className="mt-1 break-words text-sm font-semibold">
                {item.value}
              </p>
            </div>
          ))}
        </section>

        {/* About */}
        {plan.overview && (
          <section className="rounded-2xl border bg-card p-5">
            <h2 className="mb-2 text-lg font-bold">
              About Your Trip
            </h2>
            <p className="text-sm leading-7 text-muted-foreground">
              {plan.overview}
            </p>
          </section>
        )}

        {/* Main Explorer */}
        <section className="grid items-start gap-6 xl:grid-cols-[1.1fr_0.9fr]">

          {/* Left: Itinerary */}
          <div className="min-w-0 space-y-5">
            <div>
              <h2 className="text-2xl font-bold">
                Your Journey
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Explore your stops and daily activities.
              </p>
            </div>

            {/* Day Selector */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => {
                  setSelectedDay(0);
                  setSelectedPlace(null);
                }}
                className={`rounded-full px-4 py-2 text-sm font-medium ${
                  selectedDay === 0
                    ? "bg-primary text-primary-foreground"
                    : "border bg-card hover:bg-muted"
                }`}
              >
                All Days
              </button>

              {days.map((day: any, index: number) => {
                const number = day.day_number || index + 1;

                return (
                  <button
                    key={number}
                    onClick={() => {
                      setSelectedDay(number);
                      setSelectedPlace(null);
                    }}
                    className={`rounded-full px-4 py-2 text-sm font-medium ${
                      selectedDay === number
                        ? "bg-primary text-primary-foreground"
                        : "border bg-card hover:bg-muted"
                    }`}
                  >
                    Day {number}
                  </button>
                );
              })}
            </div>

            {/* Day Cards */}
            <div className="space-y-5">
              {selectedDayData.map((day: any, index: number) => {
                const dayNumber = day.day_number || index + 1;
                const activities = Array.isArray(day.activities)
                  ? day.activities
                  : [];

                return (
                  <article
                    key={dayNumber}
                    className="overflow-hidden rounded-2xl border bg-card"
                  >
                    <div className="border-b bg-muted/30 p-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 font-bold text-primary">
                          {dayNumber}
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase text-primary">
                            Day {dayNumber}
                          </p>
                          <h3 className="font-bold">
                            {day.title || `Explore ${trip.destination}`}
                          </h3>
                        </div>
                      </div>

                      {day.description && (
                        <p className="mt-3 text-sm leading-6 text-muted-foreground">
                          {day.description}
                        </p>
                      )}
                    </div>

                    <div className="space-y-3 p-4">
                      {activities.map((activity: any, i: number) => {
                        const id = `${dayNumber}-${i}`;
                        const name =
                          activity.place_name || activity.name || "Activity";

                        const url =
                          activity.google_maps_url ||
                          mapsLink(name, activity.place_address);

                        const hasCoords =
                          Number.isFinite(Number(activity.latitude)) &&
                          Number.isFinite(Number(activity.longitude)) &&
                          Number(activity.latitude) !== 0 &&
                          Number(activity.longitude) !== 0;

                        return (
                          <div
                            key={id}
                            className={`rounded-xl border p-3 transition ${
                              selectedPlace === id
                                ? "border-primary bg-primary/5"
                                : "border-transparent bg-muted/30"
                            }`}
                          >
                            <div className="flex gap-3">
                              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-background">
                                <Clock className="h-4 w-4 text-primary" />
                              </div>

                              <div className="min-w-0 flex-1">
                                <p className="text-xs font-medium text-primary">
                                  {activity.time || "Scheduled activity"}
                                </p>

                                <h4 className="mt-1 font-semibold">
                                  {name}
                                </h4>

                                {activity.description && (
                                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                                    {activity.description}
                                  </p>
                                )}

                                {activity.place_address && (
                                  <p className="mt-2 text-xs text-muted-foreground">
                                    <MapPin className="mr-1 inline h-3 w-3" />
                                    {activity.place_address}
                                  </p>
                                )}

                                <div className="mt-3 flex flex-wrap gap-2">
                                  <a
                                    href={url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1 rounded-lg border bg-background px-3 py-2 text-xs font-medium hover:bg-muted"
                                  >
                                    <Navigation className="h-3.5 w-3.5" />
                                    Navigate
                                    <ArrowUpRight className="h-3 w-3" />
                                  </a>

                                  {hasCoords && (
                                    <button
                                      onClick={() =>
                                        setSelectedPlace(id)
                                      }
                                      className="rounded-lg bg-primary/10 px-3 py-2 text-xs font-medium text-primary"
                                    >
                                      Show on map
                                    </button>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Right: Sticky Map */}
          <aside className="space-y-4 xl:sticky xl:top-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">
                  Explore the Map
                </h2>
                <p className="text-xs text-muted-foreground">
                  {places.length} mapped stops
                </p>
              </div>
              <MapPin className="h-5 w-5 text-primary" />
            </div>

            <TripMap
              places={places}
              selectedPlace={selectedPlace}
              onSelectPlace={setSelectedPlace}
            />

            {selectedActivity && (
              <div className="rounded-xl border bg-card p-4">
                <p className="text-xs text-muted-foreground">
                  Selected destination
                </p>
                <h3 className="mt-1 font-bold">
                  {selectedActivity.place_name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {selectedActivity.description}
                </p>
              </div>
            )}

            <p className="text-xs text-muted-foreground">
              Map data © OpenStreetMap contributors.
            </p>
          </aside>
        </section>

        {/* Hotels */}
        <section className="space-y-4">
          <div>
            <h2 className="text-2xl font-bold">
              Recommended Stays
            </h2>
            <p className="text-sm text-muted-foreground">
              Accommodation suggestions for your journey.
            </p>
          </div>

          {hotels.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {hotels.map((hotel: any, index: number) => (
                <article
                  key={hotel.hotel_id || index}
                  className="overflow-hidden rounded-2xl border bg-card"
                >
                  <div className="flex h-44 items-center justify-center bg-muted">
                    <Hotel className="h-10 w-10 text-muted-foreground" />
                  </div>

                  <div className="space-y-3 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold">
                        {hotel.hotel_name}
                      </h3>
                      <span className="rounded-full bg-amber-500/10 px-2 py-1 text-[10px] font-medium text-amber-700">
                        AI suggestion
                      </span>
                    </div>

                    <p className="text-sm text-muted-foreground">
                      {hotel.description}
                    </p>

                    <p className="text-xs text-muted-foreground">
                      <MapPin className="mr-1 inline h-3 w-3" />
                      {hotel.hotel_address}
                    </p>

                    <p className="font-semibold">
                      {formatMoney(hotel.price_per_night, currency)}
                      <span className="ml-1 text-xs font-normal text-muted-foreground">
                        / night (estimated)
                      </span>
                    </p>

                    <div className="flex gap-2">
                      <a
                        href={
                          hotel.google_maps_url ||
                          mapsLink(
                            hotel.hotel_name,
                            hotel.hotel_address
                          )
                        }
                        target="_blank"
                        rel="noreferrer"
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium hover:bg-muted"
                      >
                        <MapPin className="h-4 w-4" />
                        View location
                      </a>

                      <a
                        href={`https://www.google.com/search?q=${encodeURIComponent(
                          hotel.booking_search_query ||
                            `${hotel.hotel_name} booking`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-3 py-2 text-xs font-medium text-primary-foreground"
                      >
                        Booking search
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="rounded-xl border p-5 text-sm text-muted-foreground">
              No accommodation suggestions are available.
            </p>
          )}
        </section>

        {/* Budget */}
        {plan.budget_breakdown && (
          <section className="rounded-2xl border bg-card p-5">
            <h2 className="mb-4 text-xl font-bold">
              Estimated Budget Breakdown
            </h2>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {Object.entries(plan.budget_breakdown)
                .filter(([key]) => key !== "currency")
                .map(([key, value]) => (
                  <div key={key}>
                    <p className="text-xs capitalize text-muted-foreground">
                      {key.replaceAll("_", " ")}
                    </p>
                    <p className="mt-1 font-semibold">
                      {formatMoney(value, currency)}
                    </p>
                  </div>
                ))}
            </div>
          </section>
        )}

        <p className="pb-5 text-center text-xs text-muted-foreground">
          Planned with Avora AI · Created{" "}
          {new Date(trip.createdAt).toLocaleDateString()}
        </p>
      </div>
    </main>
  );
}
