
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api";

const convex = new ConvexHttpClient(
  process.env.NEXT_PUBLIC_CONVEX_URL!
);

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { success: false, error: "Please sign in." },
        { status: 401 }
      );
    }

    const body = await req.json();

    if (!body.trip_plan) {
      return NextResponse.json(
        { success: false, error: "Trip plan is missing." },
        { status: 400 }
      );
    }

    const tripId = await convex.mutation(
      api.trips.createTrip,
      {
        userId,
        tripPlan: body.trip_plan,
      }
    );

    return NextResponse.json({
      success: true,
      tripId: String(tripId),
    });

  } catch (error) {
    console.error("Save Trip Error:", error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error
          ? error.message
          : "Unable to save trip.",
      },
      { status: 500 }
    );
  }
}
