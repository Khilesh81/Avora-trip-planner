
"use client";

import { useState } from "react";
import ChatBox from "./_components/ChatBox";
import TripPreview from "./_components/Trip-Preview";

type TripPlan = Record<string, any>;

export default function CreateNewTrip() {
  const [tripPlan, setTripPlan] = useState<TripPlan | null>(null);

  return (
    <main className="h-[calc(100vh-64px)] overflow-hidden">
      <div className="grid h-full grid-cols-1 lg:grid-cols-[40%_60%]">
        <section className="min-h-0 overflow-hidden border-r">
          <ChatBox onTripPlanChange={setTripPlan} />
        </section>

        <section className="hidden min-h-0 overflow-hidden bg-muted/20 lg:block">
          <TripPreview tripPlan={tripPlan} />
        </section>
      </div>
    </main>
  );
}
