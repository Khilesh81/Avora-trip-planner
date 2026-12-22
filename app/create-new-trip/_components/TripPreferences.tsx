
'use client';

import React, { useState } from 'react';
import {
  SelectTravellersList,
  SelectBudgetOptions,
} from './TripOptions';

import {
  Plus,
  Minus,
  Check,
  Mountain,
  Camera,
  Utensils,
  ShoppingBag,
  Tent,
  Waves,
  Compass,
  Heart,
  Sparkles,
  Plane,
  Loader2,
} from 'lucide-react';

interface TripPreferencesProps {
  onChange?: (preferences: {
    travelers: string;
    budget: string;
    days: number;
    activities: string[];
    requirements: string;
  }) => void;

  onPlan?: (preferences: {
    travelers: string;
    budget: string;
    days: number;
    activities: string[];
    requirements: string;
  }) => void | Promise<void>;
}

const ActivityOptions = [
  {
    id: 1,
    title: 'Adventure',
    desc: 'Trekking, hiking & thrills',
    icon: Mountain,
  },
  {
    id: 2,
    title: 'Sightseeing',
    desc: 'Explore famous places',
    icon: Camera,
  },
  {
    id: 3,
    title: 'Food & Cuisine',
    desc: 'Local food experiences',
    icon: Utensils,
  },
  {
    id: 4,
    title: 'Shopping',
    desc: 'Markets & local stores',
    icon: ShoppingBag,
  },
  {
    id: 5,
    title: 'Camping',
    desc: 'Nature & outdoor stays',
    icon: Tent,
  },
  {
    id: 6,
    title: 'Relaxation',
    desc: 'Beaches, spas & peaceful stays',
    icon: Waves,
  },
  {
    id: 7,
    title: 'Culture',
    desc: 'History, art & traditions',
    icon: Compass,
  },
  {
    id: 8,
    title: 'Romantic',
    desc: 'Special couple experiences',
    icon: Heart,
  },
];

export default function TripPreferences({
  onChange,
  onPlan,
}: TripPreferencesProps) {

  const [travelers, setTravelers] = useState('Just Me');
  const [budget, setBudget] = useState('Moderate');
  const [days, setDays] = useState(5);
  const [activities, setActivities] = useState<string[]>([]);
  const [requirements, setRequirements] = useState('');
  const [isPlanning, setIsPlanning] = useState(false);

  const getPreferences = (
    overrides: Partial<{
      travelers: string;
      budget: string;
      days: number;
      activities: string[];
      requirements: string;
    }> = {}
  ) => ({
    travelers,
    budget,
    days,
    activities,
    requirements,
    ...overrides,
  });

  const updatePreferences = (
    type: 'travelers' | 'budget',
    value: string
  ) => {
    const preferences = getPreferences({
      [type]: value,
    });

    if (type === 'travelers') setTravelers(value);
    else setBudget(value);

    onChange?.(preferences);
  };

  const updateDays = (value: number) => {
    const newDays = Math.min(30, Math.max(1, value));

    setDays(newDays);

    onChange?.(getPreferences({ days: newDays }));
  };

  const toggleActivity = (activity: string) => {
    const updatedActivities = activities.includes(activity)
      ? activities.filter((item) => item !== activity)
      : [...activities, activity];

    setActivities(updatedActivities);

    onChange?.(
      getPreferences({ activities: updatedActivities })
    );
  };

  const updateRequirements = (value: string) => {
    setRequirements(value);

    onChange?.(
      getPreferences({ requirements: value })
    );
  };

  const handlePlan = async () => {
    if (isPlanning) return;

    const preferences = getPreferences();

    setIsPlanning(true);

    try {
      await onPlan?.(preferences);
    } catch (error) {
      console.error('Trip planning error:', error);
    } finally {
      setIsPlanning(false);
    }
  };

  return (
    <div className="w-full space-y-7">

      {/* TRAVELERS */}
      <div>
        <h3 className="text-lg font-semibold mb-1">
          Who is travelling?
        </h3>

        <p className="text-sm text-muted-foreground mb-4">
          Select the people joining your adventure.
        </p>

        <div className="grid grid-cols-2 gap-3">
          {SelectTravellersList.map((item) => (
            <button
              key={item.id}
              type="button"
              disabled={isPlanning}
              onClick={() =>
                updatePreferences('travelers', item.title)
              }
              className={`rounded-xl border p-4 text-left transition-all
                ${
                  travelers === item.title
                    ? 'border-primary bg-primary/10 ring-1 ring-primary'
                    : 'border-border hover:border-primary/50'
                }`}
            >
              <div className="text-2xl mb-2">
                {item.icon}
              </div>

              <h4 className="font-semibold text-sm">
                {item.title}
              </h4>

              <p className="text-xs text-muted-foreground mt-1">
                {item.desc}
              </p>

              <p className="text-xs mt-2 font-medium">
                {item.people}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* BUDGET */}
      <div>
        <h3 className="text-lg font-semibold mb-1">
          What's your budget?
        </h3>

        <p className="text-sm text-muted-foreground mb-4">
          Choose a budget that suits your trip.
        </p>

        <div className="grid grid-cols-3 gap-3">
          {SelectBudgetOptions.map((item) => (
            <button
              key={item.id}
              type="button"
              disabled={isPlanning}
              onClick={() =>
                updatePreferences('budget', item.title)
              }
              className={`rounded-xl border p-3 text-center transition-all
                ${
                  budget === item.title
                    ? 'border-primary bg-primary/10 ring-1 ring-primary'
                    : 'border-border hover:border-primary/50'
                }`}
            >
              <div className="text-2xl mb-2">
                {item.icon}
              </div>

              <h4 className="font-semibold text-sm">
                {item.title}
              </h4>

              <p className="text-xs text-muted-foreground mt-1">
                {item.desc}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* TRIP DURATION */}
      <div>
        <h3 className="text-lg font-semibold mb-1">
          How long is your trip?
        </h3>

        <p className="text-sm text-muted-foreground mb-4">
          Select the total duration of your adventure.
        </p>

        <div className="border rounded-xl p-4 flex items-center justify-between">

          <div>
            <p className="text-sm font-medium">
              Trip Duration
            </p>

            <p className="text-xs text-muted-foreground mt-1">
              Choose between 1 and 30 days.
            </p>
          </div>

          <div className="flex items-center gap-4">

            <button
              type="button"
              disabled={days <= 1 || isPlanning}
              onClick={() => updateDays(days - 1)}
              className="h-9 w-9 rounded-full border flex items-center justify-center hover:bg-primary/10 disabled:opacity-30"
            >
              <Minus className="w-4 h-4" />
            </button>

            <div className="text-center min-w-12">
              <p className="text-2xl font-bold tabular-nums">
                {days}
              </p>

              <p className="text-xs text-muted-foreground">
                {days === 1 ? 'Day' : 'Days'}
              </p>
            </div>

            <button
              type="button"
              disabled={days >= 30 || isPlanning}
              onClick={() => updateDays(days + 1)}
              className="h-9 w-9 rounded-full border flex items-center justify-center hover:bg-primary/10 disabled:opacity-30"
            >
              <Plus className="w-4 h-4" />
            </button>

          </div>
        </div>
      </div>

      {/* ACTIVITIES */}
      <div>
        <h3 className="text-lg font-semibold mb-1">
          What activities interest you?
        </h3>

        <p className="text-sm text-muted-foreground mb-4">
          Select multiple activities you would love to experience.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">

          {ActivityOptions.map((item) => {
            const Icon = item.icon;
            const selected = activities.includes(item.title);

            return (
              <button
                key={item.id}
                type="button"
                disabled={isPlanning}
                onClick={() => toggleActivity(item.title)}
                className={`relative rounded-xl border p-3 text-left transition-all
                  ${
                    selected
                      ? 'border-primary bg-primary/10 ring-1 ring-primary'
                      : 'border-border hover:border-primary/50'
                  }`}
              >
                {selected && (
                  <Check className="absolute top-3 right-3 w-4 h-4 text-primary" />
                )}

                <Icon className="w-5 h-5 mb-3 text-primary" />

                <h4 className="font-semibold text-sm">
                  {item.title}
                </h4>

                <p className="text-xs text-muted-foreground mt-1">
                  {item.desc}
                </p>
              </button>
            );
          })}

        </div>

        <p className="text-xs text-muted-foreground mt-3">
          {activities.length} activities selected
        </p>
      </div>

      {/* SPECIFIC REQUIREMENTS */}
      <div>
        <h3 className="text-lg font-semibold mb-1">
          Any specific requirements?
        </h3>

        <p className="text-sm text-muted-foreground mb-4">
          Tell us your preferences to make your trip more personalized.
        </p>

        <textarea
          value={requirements}
          onChange={(e) => updateRequirements(e.target.value)}
          disabled={isPlanning}
          placeholder="e.g. Vegetarian food, hotels near mountains, avoid crowded places, prefer public transport..."
          className="w-full min-h-28 rounded-xl border border-border bg-background p-3 text-sm resize-y outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary/30 disabled:opacity-50"
        />

        <p className="text-xs text-muted-foreground mt-2">
          Optional — add anything else you'd like us to consider.
        </p>
      </div>

      {/* PLAN MY TRIP */}
      <div className="space-y-3">

        <button
          type="button"
          onClick={handlePlan}
          disabled={isPlanning}
          className="w-full rounded-xl bg-primary text-primary-foreground py-3.5 px-5 font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-all disabled:opacity-60"
        >
          {isPlanning ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Planning Your Trip...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Plan My Trip
              <Plane className="w-5 h-5" />
            </>
          )}
        </button>

        {isPlanning && (
          <div className="rounded-xl border bg-muted/40 p-4 text-center space-y-3">

            <Plane className="w-8 h-8 mx-auto text-primary animate-bounce" />

            <div>
              <p className="font-semibold text-sm">
                Your trip is being planned...
              </p>

              <p className="text-xs text-muted-foreground mt-1">
                Avora is preparing your personalized travel itinerary.
                Please wait for a while.
              </p>
            </div>

            <Loader2 className="w-4 h-4 animate-spin mx-auto text-primary" />

          </div>
        )}

      </div>

    </div>
  );
}
