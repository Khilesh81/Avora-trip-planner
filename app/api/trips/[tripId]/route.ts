
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";

const convex = new ConvexHttpClient(
  process.env.NEXT_PUBLIC_CONVEX_URL!
);

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ tripId: string }> }
) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { tripId } = await params;

    const trip = await convex.query(
      api.trips.getTripById,
      {
        tripId: tripId as Id<"trips">,
        userId,
      }
    );

    if (!trip) {
      return NextResponse.json(
        { success: false, error: "Trip not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      trip,
    });

  } catch (error) {
    console.error("Get Trip Error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to retrieve trip.",
      },
      { status: 500 }
    );
  }
}
