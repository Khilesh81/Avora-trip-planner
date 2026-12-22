
"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { ArrowLeft, Loader, AlertCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import TripDetails from
  "@/app/create-new-trip/_components/TripDetails";

export default function TripPage() {
  const params = useParams<{ tripId: string }>();
  const router = useRouter();

  const [trip, setTrip] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchTrip = async () => {
      try {
        setLoading(true);

        const response = await axios.get(
          `/api/trips/${encodeURIComponent(params.tripId)}`
        );

        if (!response.data?.success || !response.data?.trip) {
          throw new Error("Trip could not be found.");
        }

        if (active) {
          setTrip(response.data.trip);
        }
      } catch (err) {
        console.error("Fetch Trip Error:", err);

        if (active) {
          setError(
            axios.isAxiosError(err)
              ? err.response?.data?.error || err.message
              : "Unable to load your trip."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    if (params.tripId) fetchTrip();

    return () => {
      active = false;
    };
  }, [params.tripId]);

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3">
        <Loader className="h-8 w-8 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground">
          Loading your adventure...
        </p>
      </div>
    );
  }

  if (error || !trip) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4">
        <AlertCircle className="h-10 w-10 text-destructive" />

        <h2 className="text-xl font-bold">
          Unable to load your trip
        </h2>

        <p className="text-sm text-muted-foreground">
          {error || "This trip does not exist."}
        </p>

        <Button onClick={() => router.back()} variant="outline">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Go Back
        </Button>
      </div>
    );
  }

  return <TripDetails trip={trip} />;
}
