
"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

import {
  Loader,
  Send,
  Plus,
  Minus,
  X,
  Check,
  ArrowLeft,
  MapPin,
  Sparkles,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

import EmptyBoxState from "./EmptyBoxState";
import TripPreferences from "./TripPreferences";

/* ================= TYPES ================= */

type UiType = "groupSize" | "budget" | "days" | "activities" | "final";

type Message = {
  role: "user" | "assistant";
  content: string;
  ui?: UiType;
  tripId?: string;
};

type Preferences = {
  travelers: string;
  budget: string;
  days: number;
  activities: string[];
  requirements: string;
};

type TripPlan = Record<string, any>;

type ChatBoxProps = {
  onTripPlanChange: (plan: TripPlan) => void;
};

/* ================= CONSTANTS ================= */

const MIN_DAYS = 1;
const MAX_DAYS = 30;

const TRAVELERS = [
  {
    id: 1,
    title: "Just Me",
    desc: "A solo traveler in exploration",
    icon: "✈️",
    people: "1 Person",
  },
  {
    id: 2,
    title: "A Couple",
    desc: "Two travelers in tandem",
    icon: "🥂",
    people: "2 People",
  },
  {
    id: 3,
    title: "Family",
    desc: "A group of fun-loving adventurers",
    icon: "🏡",
    people: "3 to 5 People",
  },
  {
    id: 4,
    title: "Friends",
    desc: "A bunch of thrill-seekers",
    icon: "⛵",
    people: "5 to 10 People",
  },
];

const BUDGETS = [
  {
    id: 1,
    title: "Cheap",
    desc: "Stay conscious of costs",
    icon: "💵",
  },
  {
    id: 2,
    title: "Moderate",
    desc: "Keep cost on the average side",
    icon: "💰",
  },
  {
    id: 3,
    title: "Luxury",
    desc: "Don't worry about cost",
    icon: "💸",
  },
];

const ACTIVITIES = [
  { id: "sightseeing", label: "Sightseeing", icon: "🏛️" },
  { id: "adventure", label: "Adventure", icon: "🧗" },
  { id: "beaches", label: "Beaches", icon: "🏖️" },
  { id: "hiking", label: "Hiking", icon: "🥾" },
  { id: "food", label: "Food & Cafes", icon: "🍜" },
  { id: "shopping", label: "Shopping", icon: "🛍️" },
  { id: "nightlife", label: "Nightlife", icon: "🎉" },
  { id: "culture", label: "Culture & History", icon: "🎭" },
  { id: "wildlife", label: "Wildlife", icon: "🦁" },
  { id: "relaxation", label: "Relaxation & Spa", icon: "🧘" },
];

/* ================= HELPERS ================= */

const normalizeUi = (ui: unknown): UiType | undefined => {
  if (typeof ui !== "string") return undefined;

  const key = ui.toLowerCase().replace(/[^a-z]/g, "");

  const uiTypes: Record<string, UiType> = {
    final: "final",
    tripready: "final",
    plan: "final",
    done: "final",
    groupsize: "groupSize",
    travellers: "groupSize",
    travelers: "groupSize",
    group: "groupSize",
    budget: "budget",
    days: "days",
    day: "days",
    duration: "days",
    tripduration: "days",
    numberofdays: "days",
    activities: "activities",
    activity: "activities",
    interests: "activities",
    preferences: "activities",
  };

  return uiTypes[key];
};

const getErrorMessage = (error: unknown, fallback: string): string => {
  if (axios.isAxiosError(error)) {
    return (
      error.response?.data?.error ||
      error.response?.data?.message ||
      error.message ||
      fallback
    );
  }

  if (error instanceof Error) return error.message;

  return fallback;
};

/* ================= DAYS SELECTOR ================= */

const DaysSelector = ({
  onSubmit,
  disabled,
}: {
  onSubmit: (days: number) => void;
  disabled: boolean;
}) => {
  const [days, setDays] = useState(3);

  return (
    <div className="mt-5 space-y-5">
      <div>
        <p className="text-sm font-semibold">How long is your trip?</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Choose your preferred travel duration.
        </p>
      </div>

      <div className="flex items-center justify-center gap-7 rounded-xl border bg-background/60 p-5">
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="rounded-full"
          disabled={disabled || days <= MIN_DAYS}
          onClick={() => setDays((d) => Math.max(MIN_DAYS, d - 1))}
        >
          <Minus className="h-4 w-4" />
        </Button>

        <div className="min-w-20 text-center">
          <p className="text-4xl font-bold tracking-tight">{days}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            {days === 1 ? "Day" : "Days"}
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          size="icon"
          className="rounded-full"
          disabled={disabled || days >= MAX_DAYS}
          onClick={() => setDays((d) => Math.min(MAX_DAYS, d + 1))}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      <Button
        size="sm"
        disabled={disabled}
        className="w-full rounded-xl"
        onClick={() => onSubmit(days)}
      >
        <Check className="mr-2 h-4 w-4" />
        Confirm {days} {days === 1 ? "day" : "days"}
      </Button>
    </div>
  );
};

/* ================= ACTIVITIES SELECTOR ================= */

const ActivitiesSelector = ({
  onSubmit,
  disabled,
}: {
  onSubmit: (activities: string[]) => void;
  disabled: boolean;
}) => {
  const [selected, setSelected] = useState<string[]>([]);
  const [custom, setCustom] = useState("");

  const toggleActivity = (activity: string) => {
    setSelected((prev) =>
      prev.includes(activity)
        ? prev.filter((item) => item !== activity)
        : [...prev, activity]
    );
  };

  const addCustomActivity = () => {
    const value = custom.trim();

    if (!value) return;

    setSelected((prev) =>
      prev.some((item) => item.toLowerCase() === value.toLowerCase())
        ? prev
        : [...prev, value]
    );

    setCustom("");
  };

  const chipClass = (active: boolean) =>
    `inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-medium transition-all duration-200 ${
      active
        ? "border-primary bg-primary text-primary-foreground shadow-sm"
        : "border-border bg-background hover:border-primary/60 hover:bg-primary/5"
    } disabled:cursor-not-allowed disabled:opacity-50`;

  return (
    <div className="mt-5 space-y-4">
      <div>
        <p className="text-sm font-semibold">What interests you?</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Select one or more activities for your trip.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {ACTIVITIES.map((activity) => {
          const active = selected.includes(activity.label);

          return (
            <button
              key={activity.id}
              type="button"
              disabled={disabled}
              onClick={() => toggleActivity(activity.label)}
              className={chipClass(active)}
            >
              <span>{activity.icon}</span>
              {activity.label}
              {active && <Check className="h-3 w-3" />}
            </button>
          );
        })}

        {selected
          .filter((item) => !ACTIVITIES.some((a) => a.label === item))
          .map((item) => (
            <button
              key={item}
              type="button"
              disabled={disabled}
              onClick={() => toggleActivity(item)}
              className={chipClass(true)}
            >
              {item}
              <X className="h-3 w-3" />
            </button>
          ))}
      </div>

      <div className="flex gap-2">
        <input
          value={custom}
          onChange={(e) => setCustom(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addCustomActivity();
            }
          }}
          placeholder="Add your own activity..."
          disabled={disabled}
          className="min-w-0 flex-1 rounded-xl border bg-background px-3 py-2.5 text-sm outline-none transition-colors focus:border-primary"
        />

        <Button
          type="button"
          variant="outline"
          size="icon"
          className="rounded-xl"
          disabled={disabled || !custom.trim()}
          onClick={addCustomActivity}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex items-center justify-between gap-3">
        <span className="text-xs text-muted-foreground">
          {selected.length} selected
        </span>

        <Button
          size="sm"
          className="rounded-xl"
          disabled={disabled || selected.length === 0}
          onClick={() => onSubmit(selected)}
        >
          <Check className="mr-2 h-4 w-4" />
          Confirm activities
        </Button>
      </div>
    </div>
  );
};

/* ================= CHAT COMPONENT ================= */

const ChatBox = ({ onTripPlanChange }: ChatBoxProps) => {
  const router = useRouter();

  const [messages, setMessages] = useState<Message[]>([]);
  const [userInput, setUserInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [initialPrompt, setInitialPrompt] = useState("");
  const [apiError, setApiError] = useState("");
  const [savingTrip, setSavingTrip] = useState(false);

  const messagesRef = useRef<Message[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const loadingRef = useRef(false);
  const finalizingRef = useRef(false);

  // Keep generated itinerary available for saving and retrying.
  const tripPlanRef = useRef<TripPlan | null>(null);

  // Prevent duplicate saves.
  const savedTripIdRef = useRef<string | null>(null);

  const isEmpty = messages.length === 0;

  /* ================= MESSAGE STATE ================= */

  const updateMessages = (next: Message[]) => {
    messagesRef.current = next;
    setMessages(next);
  };

  const attachTripId = (tripId: string) => {
    savedTripIdRef.current = tripId;

    const current = messagesRef.current;

    let lastAssistantIndex = -1;

    for (let i = current.length - 1; i >= 0; i--) {
      if (
        current[i].role === "assistant" &&
        current[i].ui === "final"
      ) {
        lastAssistantIndex = i;
        break;
      }
    }

    if (lastAssistantIndex === -1) return;

    const next = current.map((message, index) =>
      index === lastAssistantIndex
        ? { ...message, tripId }
        : message
    );

    updateMessages(next);
  };

  /* ================= AUTO SCROLL ================= */

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, loading]);

  /* ================= GENERATE TRIP ================= */

  const generateTrip = async (conversation: Message[]) => {
    const { data } = await axios.post("/api/aimodel", {
      messages: conversation.map(({ role, content }) => ({
        role,
        content,
      })),
      isFinal: true,
    });

    if (!data?.success || !data?.trip_plan) {
      throw new Error(data?.error || "Trip generation failed.");
    }

    // Store itinerary locally.
    tripPlanRef.current = data.trip_plan;

    // Update the parent page and right-side trip preview.
    onTripPlanChange(data.trip_plan);

    return data.trip_plan as TripPlan;
  };

  /* ================= SAVE TRIP ================= */

  const saveGeneratedTrip = async () => {
    if (!tripPlanRef.current) {
      throw new Error("No generated itinerary is available to save.");
    }

    if (savedTripIdRef.current) {
      return savedTripIdRef.current;
    }

    setSavingTrip(true);

    try {
      const { data } = await axios.post("/api/trips", {
        trip_plan: tripPlanRef.current,
      });

      if (!data?.success || !data?.tripId) {
        throw new Error(data?.error || "Trip saving failed.");
      }

      const tripId = String(data.tripId);

      attachTripId(tripId);

      return tripId;
    } finally {
      setSavingTrip(false);
    }
  };

  /* ================= FINALIZE TRIP ================= */

  const finalizeTrip = async (conversation: Message[]) => {
    if (finalizingRef.current) return;

    finalizingRef.current = true;

    try {
      setLoading(true);

      await generateTrip(conversation);

      // Save separately from AI generation.
      return await saveGeneratedTrip();
    } catch (error) {
      console.error("Trip Finalization Error:", error);

      throw new Error(
        getErrorMessage(error, "Your trip could not be saved.")
      );
    } finally {
      finalizingRef.current = false;
      setLoading(false);
    }
  };

  /* ================= SEND MESSAGE ================= */

  const onSend = async (prompt?: string) => {
    const messageText = (prompt ?? userInput).trim();

    if (!messageText || loadingRef.current) return;

    loadingRef.current = true;
    setLoading(true);
    setApiError("");
    setShowPreferences(false);
    setUserInput("");

    const userMessage: Message = {
      role: "user",
      content: messageText,
    };

    const conversation = [...messagesRef.current, userMessage];

    updateMessages(conversation);

    try {
      const { data: result } = await axios.post("/api/aimodel", {
        messages: conversation.map(({ role, content }) => ({
          role,
          content,
        })),
        isFinal: false,
      });

      if (!result || typeof result.resp !== "string") {
        throw new Error("Invalid API response received.");
      }

      const ui = normalizeUi(result.ui);

      const assistantMessage: Message = {
        role: "assistant",
        content:
          ui === "final"
            ? result.resp
                .replace(
                  /Do you have any special requirements[\s\S]*?\?/i,
                  ""
                )
                .trim() || "Your trip plan is ready!"
            : result.resp,
        ui,
      };

      const nextConversation = [...conversation, assistantMessage];

      updateMessages(nextConversation);

      if (ui === "final") {
        await finalizeTrip(nextConversation);
      }
    } catch (error) {
      console.error("Chat API Error:", error);

      setApiError(
        getErrorMessage(
          error,
          "Unable to connect to Avora. Please try again."
        )
      );
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  };

  /* ================= RETRY SAVING ================= */

  const retryFinalization = async () => {
    if (
      loadingRef.current ||
      finalizingRef.current ||
      !tripPlanRef.current ||
      savedTripIdRef.current
    ) {
      return;
    }

    loadingRef.current = true;
    setLoading(true);
    setApiError("");

    try {
      // Retry only database saving.
      // Do not generate the itinerary again.
      const tripId = await saveGeneratedTrip();

      console.log("Trip saved after retry:", tripId);

      setApiError("");
    } catch (error) {
      console.error("Trip Save Retry Error:", error);

      setApiError(
        getErrorMessage(
          error,
          "Unable to save your trip. Please try again."
        )
      );
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  };

  /* ================= TRIP PREFERENCES ================= */

  const openTripPreferences = () => {
    setInitialPrompt("Plan a trip for me");
    setShowPreferences(true);
  };

  const handlePlanTrip = (preferences: Preferences) => {
    const prompt = `
Plan a personalized trip using these details:

Initial Request: ${initialPrompt}
Travelers: ${preferences.travelers}
Budget: ${preferences.budget}
Duration: ${preferences.days} days
Activities: ${preferences.activities.join(", ")}
Additional Requirements: ${preferences.requirements || "None"}

Include the following information in the final trip:

1. Trip destination and starting location (ask if missing).
2. Day-wise itinerary.
3. Recommended hotels and accommodation.
4. Transportation options.
5. Estimated total budget and expense breakdown.
6. Local food and experiences.
7. Important travel information.

Keep the plan realistic, detailed and personalized.
`;

    onSend(prompt);
  };

  /* ================= SUGGESTIONS ================= */

  const handleSuggestionClick = (prompt: string) => {
    onSend(prompt);
  };

  /* ================= KEYBOARD ================= */

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLTextAreaElement>
  ) => {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      onSend();
    }
  };

  /* ================= DYNAMIC UI ================= */

  const shouldShowUi = (message: Message, index: number) => {
    if (!message.ui) return false;
    if (index !== messages.length - 1 || loading) return false;
    return true;
  };

  const renderGenerativeUi = (ui: UiType, message: Message) => {
    switch (ui) {
      case "final":
        return (
          <div className="mt-5 space-y-4 rounded-2xl border bg-background p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>

              <div>
                <h3 className="text-base font-bold">
                  Your Trip Plan is Ready!
                </h3>
                <p className="text-xs text-muted-foreground">
                  Your next adventure starts here.
                </p>
              </div>
            </div>

            <p className="text-sm leading-6 text-muted-foreground">
              Your personalized itinerary is ready with destinations,
              accommodation, transportation and budget details.
            </p>

            {message.tripId ? (
              <Button
                className="w-full rounded-xl"
                onClick={() => router.push(`/trip/${message.tripId}`)}
              >
                <MapPin className="mr-2 h-4 w-4" />
                View Trip Plan
              </Button>
            ) : (
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground">
                  {savingTrip
                    ? "Saving your itinerary..."
                    : "Your itinerary is generated. Save it to view it later."}
                </p>

                <Button
                  variant="outline"
                  className="w-full rounded-xl"
                  disabled={
                    loading ||
                    savingTrip ||
                    !tripPlanRef.current
                  }
                  onClick={retryFinalization}
                >
                  {savingTrip ? (
                    <Loader className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <RefreshCw className="mr-2 h-4 w-4" />
                  )}
                  Retry saving trip
                </Button>
              </div>
            )}
          </div>
        );

      case "days":
        return (
          <DaysSelector
            disabled={loading}
            onSubmit={(days) =>
              onSend(
                `I want to travel for ${days} ${
                  days === 1 ? "day" : "days"
                }.`
              )
            }
          />
        );

      case "activities":
        return (
          <ActivitiesSelector
            disabled={loading}
            onSubmit={(activities) =>
              onSend(
                `My preferred activities are: ${activities.join(", ")}.`
              )
            }
          />
        );

      case "budget":
        return (
          <div className="mt-5 space-y-4">
            <div>
              <p className="text-sm font-semibold">
                Select your travel budget
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Choose the spending style that suits you.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {BUDGETS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  disabled={loading}
                  onClick={() =>
                    onSend(
                      `My travel budget is ${item.title}. ${item.desc}.`
                    )
                  }
                  className="group rounded-xl border bg-background p-3 text-center transition-all duration-200 hover:border-primary hover:bg-primary/5 disabled:opacity-50"
                >
                  <div className="mb-2 text-2xl transition-transform group-hover:scale-110">
                    {item.icon}
                  </div>
                  <p className="text-sm font-semibold">{item.title}</p>
                  <p className="mt-1 text-[10px] leading-4 text-muted-foreground sm:text-xs">
                    {item.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>
        );

      case "groupSize":
        return (
          <div className="mt-5 space-y-4">
            <div>
              <p className="text-sm font-semibold">
                Who is travelling with you?
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Select your travel group.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {TRAVELERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  disabled={loading}
                  onClick={() =>
                    onSend(
                      `I am travelling with: ${item.title}. ${item.people}.`
                    )
                  }
                  className="group rounded-xl border bg-background p-3 text-left transition-all duration-200 hover:border-primary hover:bg-primary/5 disabled:opacity-50"
                >
                  <div className="mb-2 text-2xl transition-transform group-hover:scale-110">
                    {item.icon}
                  </div>
                  <p className="text-sm font-semibold">{item.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {item.desc}
                  </p>
                  <p className="mt-2 text-xs font-medium text-primary">
                    {item.people}
                  </p>
                </button>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  /* ================= MAIN UI ================= */

  return (
    <div className="flex h-full min-h-0 w-full flex-col overflow-hidden">

      {/* EMPTY STATE */}

      {isEmpty && !showPreferences && (
        <div className="min-h-0 flex-1 overflow-y-auto">
          <EmptyBoxState onSuggestionClick={handleSuggestionClick} />
        </div>
      )}

      {/* TRIP PREFERENCES */}

      {showPreferences && isEmpty && (
        <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
          <Button
            variant="ghost"
            size="sm"
            className="rounded-full"
            onClick={() => setShowPreferences(false)}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to chat
          </Button>

          <div className="my-5">
            <div className="mb-2 flex items-center gap-2 text-primary">
              <Sparkles className="h-4 w-4" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Customize your journey
              </span>
            </div>

            <h2 className="text-2xl font-bold tracking-tight">
              Let&apos;s plan your next adventure.
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Tell Avora about your preferences to create a personalized trip.
            </p>

            <div className="mt-4 rounded-xl border bg-muted/30 p-3">
              <p className="text-xs text-muted-foreground">
                Your trip request
              </p>
              <p className="mt-1 text-sm font-medium">
                {initialPrompt}
              </p>
            </div>
          </div>

          <TripPreferences onPlan={handlePlanTrip} />
        </div>
      )}

      {/* CHAT MESSAGES */}

      {!isEmpty && !showPreferences && (
        <section className="min-h-0 flex-1 space-y-6 overflow-y-auto scroll-smooth p-3 sm:p-5">
          {messages.map((message, index) => (
            <div
              key={`${index}-${message.role}`}
              className={`flex w-full ${
                message.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div className="max-w-[95%] sm:max-w-[85%]">
                {message.role === "assistant" && (
                  <div className="mb-2 flex items-center gap-2 px-1">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10">
                      <Sparkles className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-xs font-semibold">Avora</span>
                    <span className="text-[10px] text-muted-foreground">
                      AI Travel Assistant
                    </span>
                  </div>
                )}

                <div
                  className={`rounded-2xl px-4 py-3 text-sm leading-7 whitespace-pre-wrap break-words ${
                    message.role === "user"
                      ? "rounded-br-sm bg-primary text-primary-foreground shadow-sm"
                      : "rounded-bl-sm border bg-muted/60 text-foreground"
                  }`}
                >
                  {message.content}

                  {message.ui &&
                    shouldShowUi(message, index) &&
                    renderGenerativeUi(message.ui, message)}
                </div>
              </div>
            </div>
          ))}

          {/* LOADING */}

          {loading && (
            <div className="flex justify-start">
              <div className="max-w-[85%]">
                <div className="mb-2 flex items-center gap-2 px-1">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10">
                    <Sparkles className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-xs font-semibold">Avora</span>
                </div>

                <div className="flex items-center gap-3 rounded-2xl rounded-bl-sm border bg-muted/60 px-4 py-3">
                  <Loader className="h-4 w-4 animate-spin text-primary" />
                  <span className="text-xs text-muted-foreground">
                    Avora is planning your trip...
                  </span>
                  <span className="flex gap-1">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.3s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.15s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary" />
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* API ERROR */}

          {apiError && (
            <div className="flex justify-center">
              <div className="flex w-full max-w-md items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/5 p-3">
                <AlertCircle className="h-4 w-4 shrink-0 text-destructive" />

                <p className="flex-1 text-xs text-muted-foreground">
                  {apiError}
                </p>

                {tripPlanRef.current && !savedTripIdRef.current && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={retryFinalization}
                    disabled={loading}
                  >
                    Retry
                  </Button>
                )}
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </section>
      )}

      {/* CHAT INPUT */}

      <section className="shrink-0 border-t bg-background/95 px-3 pb-2 pt-3 sm:px-4">
        <div className="relative rounded-2xl border bg-background p-2 shadow-sm transition-all duration-200 focus-within:border-primary/50 focus-within:shadow-md">
          <Textarea
            placeholder="Ask Avora anything..."
            className="min-h-[65px] max-h-36 w-full resize-none border-none bg-transparent px-3 py-2 pr-12 text-sm shadow-none focus-visible:ring-0"
            value={userInput}
            onChange={(event) => setUserInput(event.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />

          <Button
            size="icon"
            className="absolute bottom-3 right-3 rounded-xl shadow-sm"
            onClick={() => onSend()}
            disabled={!userInput.trim() || loading}
            aria-label="Send message"
          >
            {loading ? (
              <Loader className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </Button>
        </div>

        {isEmpty && !showPreferences && (
          <div className="mt-3 flex justify-center">
            <Button
              variant="outline"
              size="sm"
              onClick={openTripPreferences}
              className="rounded-full px-5"
            >
              <Plus className="mr-2 h-4 w-4" />
              Plan a trip
            </Button>
          </div>
        )}

        <p className="mt-2 text-center text-[10px] text-muted-foreground">
          Avora AI can make mistakes. Verify important travel details.
        </p>
      </section>
    </div>
  );
};

export default ChatBox;
