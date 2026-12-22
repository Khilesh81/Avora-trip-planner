
import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export const runtime = "nodejs";

const MODEL = "openai/gpt-oss-120b";

const apiKey = process.env.OPENROUTER_API_KEY;

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: apiKey || "missing-api-key",
});

// --------------------------------------------------
// NORMAL CHAT PROMPT
// --------------------------------------------------

const PROMPT = `
You are Avora, an intelligent and friendly AI Trip Planner.

Your task is to collect trip information conversationally, one question at a time.

REQUIRED INFORMATION:
1. Starting location
2. Destination
3. Group size: Solo, Couple, Family, Friends
4. Budget: Low, Moderate, High
5. Trip duration in days
6. Travel interests and activities
7. Special requirements

RULES:
- Read the complete conversation before asking anything.
- Never ask for information the user has already provided.
- Ask only ONE relevant question per response.
- Do not restart the conversation.
- Do not ask for all preferences again if they are already included in the conversation.
- Be friendly, concise and conversational.
- If the user gives multiple details together, remember all of them.
- Once all required information is available, indicate that the trip is ready to generate.
- Do not generate the full itinerary in normal chat mode.

UI COMPONENT RULES:
Use exactly one of these UI values:
"groupSize"
"budget"
"days"
"activities"
"final"
"none"

Choose the UI based on the information currently required.
Use "none" for normal conversational questions.
Use "final" only when all required trip information has been collected.

RETURN STRICT JSON ONLY:

{
  "resp": "Your conversational response",
  "ui": "groupSize"
}
`;

// --------------------------------------------------
// FINAL TRIP GENERATION PROMPT
// --------------------------------------------------

const FINAL_PROMPT = `
You are Avora's professional AI travel itinerary generation engine.

Generate a detailed, personalized, realistic and practical travel plan
using the complete conversation history.

Return STRICT JSON ONLY. No Markdown, no code fences, no explanations.

IMPORTANT DATA RULES:
1. Never invent verified hotel availability, ratings, prices or contact details.
2. Hotel and attraction suggestions must be marked as AI suggestions,
   not verified bookings.
3. Never invent exact geographic coordinates.
4. If coordinates are uncertain, return null for latitude and longitude.
5. Never invent direct image URLs.
6. Instead, provide a descriptive photo_query for each hotel and attraction.
7. Provide Google Maps search links using the place name and address.
8. Use INR for Indian destinations unless another currency is appropriate.
9. Keep the itinerary practical, considering distance and travel time.
10. Avoid scheduling too many distant attractions on the same day.
11. Consider the user's budget, group size, interests and special requirements.
12. Include accommodation for every overnight stay.
13. Reuse the same hotel when the traveler stays there multiple nights.
14. Include realistic estimated expenses and clearly label them as estimates.
15. Include the starting location and destination.

TRIP PLAN REQUIREMENTS:

A. TRIP OVERVIEW
- Destination
- Origin
- Duration
- Number of travelers
- Budget category
- Currency
- Estimated total budget
- Best season to visit
- Short personalized description

B. HOTELS
Provide up to 3 accommodation suggestions.

For every hotel include:
- Hotel name or accommodation search suggestion
- Full address if known
- Latitude and longitude, or null
- Photo search query
- Estimated price per night
- Rating only if reliably known; otherwise null
- Description
- Suitable traveler type
- Google Maps search link
- Booking search query
- Verification status: "AI_SUGGESTED_UNVERIFIED"

Do not pretend that a hotel is available or verified.

C. DAILY ITINERARY
Generate an entry for EVERY trip day.

Each day must contain:
- Day number
- Date, if supplied; otherwise null
- Day title
- Detailed day description
- Morning, afternoon and evening schedule
- Recommended hotel for that night's stay
- Ordered attractions and activities
- Approximate travel time between consecutive places
- Estimated activity cost
- Meal recommendations
- Daily estimated expenses

For every attraction include:
- Place name
- Description
- Full address if known
- Latitude
- Longitude
- Photo search query
- Estimated ticket price
- Best time to visit
- Suggested visit duration
- Travel time from previous stop
- Google Maps search link
- Verification status: "AI_SUGGESTED_UNVERIFIED"

D. HOTEL STAY SCHEDULE
Specify the hotel where the traveler should stay each night.
Include check-in and checkout information where applicable.
Do not invent actual reservation confirmations.

E. BUDGET BREAKDOWN
Include:
- Accommodation
- Transportation
- Food
- Activities and tickets
- Other expenses
- Total estimated cost
- Estimated cost per person

F. TRAVEL INFORMATION
Include:
- Local transportation options
- Weather considerations
- Essential items to pack
- Important travel tips
- Safety considerations

RETURN THIS EXACT JSON STRUCTURE:

{
  "trip_plan": {
    "destination": "string",
    "origin": "string",
    "duration_days": 0,
    "group_size": "string",
    "number_of_travelers": 0,
    "budget_category": "string",
    "currency": "INR",
    "estimated_total_budget": 0,
    "estimated_budget_per_person": 0,
    "best_season": "string",
    "overview": "string",

    "hotels": [
      {
        "hotel_id": "hotel_1",
        "hotel_name": "string",
        "hotel_address": "string",
        "latitude": null,
        "longitude": null,
        "photo_query": "string",
        "price_per_night": 0,
        "rating": null,
        "description": "string",
        "suitable_for": "string",
        "google_maps_url": "string",
        "booking_search_query": "string",
        "verification_status": "AI_SUGGESTED_UNVERIFIED"
      }
    ],

    "days": [
      {
        "day_number": 1,
        "date": null,
        "title": "string",
        "description": "string",
        "hotel_id": "hotel_1",
        "check_in": "string",
        "check_out": "string",
        "estimated_daily_cost": 0,

        "activities": [
          {
            "order": 1,
            "time": "09:00 AM",
            "place_name": "string",
            "description": "string",
            "place_address": "string",
            "latitude": null,
            "longitude": null,
            "photo_query": "string",
            "ticket_price": 0,
            "best_time_to_visit": "string",
            "suggested_duration": "string",
            "travel_time_from_previous": "string",
            "google_maps_url": "string",
            "verification_status": "AI_SUGGESTED_UNVERIFIED"
          }
        ],

        "meals": {
          "breakfast": "string",
          "lunch": "string",
          "dinner": "string"
        }
      }
    ],

    "budget_breakdown": {
      "accommodation": 0,
      "transportation": 0,
      "food": 0,
      "activities": 0,
      "other": 0,
      "total": 0,
      "per_person": 0
    },

    "transportation_tips": ["string"],
    "travel_tips": ["string"],
    "packing_list": ["string"],
    "safety_tips": ["string"]
  }
}
`;

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

function parseJSON(content: string | null | undefined) {
  if (!content) {
    throw new Error("The AI returned an empty response.");
  }

  try {
    return JSON.parse(content);
  } catch {
    // Try extracting JSON if the model included extra text.
    const start = content.indexOf("{");
    const end = content.lastIndexOf("}");

    if (start === -1 || end === -1) {
      throw new Error("The AI returned invalid JSON.");
    }

    return JSON.parse(content.slice(start, end + 1));
  }
}

function createMapsLink(name: string, address: string) {
  const query = [name, address].filter(Boolean).join(", ");

  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function enrichTripPlan(plan: any) {
  if (!plan || typeof plan !== "object") {
    throw new Error("Invalid trip plan received from AI.");
  }

  // Generate reliable Maps search URLs from names and addresses.
  // These are search links, not verified coordinate-based routes.

  if (Array.isArray(plan.hotels)) {
    plan.hotels = plan.hotels.map((hotel: any) => ({
      ...hotel,
      google_maps_url:
        createMapsLink(hotel.hotel_name, hotel.hotel_address),
    }));
  }

  if (Array.isArray(plan.days)) {
    plan.days = plan.days.map((day: any) => ({
      ...day,
      activities: Array.isArray(day.activities)
        ? day.activities.map((activity: any) => ({
            ...activity,
            google_maps_url: createMapsLink(
              activity.place_name,
              activity.place_address
            ),
          }))
        : [],
    }));
  }

  return plan;
}

// --------------------------------------------------
// API ROUTE
// --------------------------------------------------

export async function POST(req: NextRequest) {
  try {
    if (!apiKey) {
      return NextResponse.json(
        { error: "OPENROUTER_API_KEY is missing in environment variables." },
        { status: 500 }
      );
    }

    const body = await req.json();

    const { messages, isFinal = false } = body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Please provide a valid conversation." },
        { status: 400 }
      );
    }

    // Validate and normalize conversation messages.
    const validMessages = messages
      .filter(
        (message: any) =>
          ["user", "assistant"].includes(message.role) &&
          typeof message.content === "string"
      )
      .map((message: any) => ({
        role: message.role as "user" | "assistant",
        content: message.content,
      }));

    if (validMessages.length === 0) {
      return NextResponse.json(
        { error: "No valid messages found." },
        { status: 400 }
      );
    }

    const completion = await openai.chat.completions.create({
      model: MODEL,

      response_format: {
        type: "json_object",
      },

      temperature: isFinal ? 0.4 : 0.6,

      max_tokens: isFinal ? 7500 : 1000,

      messages: [
        {
          role: "system",
          content: isFinal ? FINAL_PROMPT : PROMPT,
        },
        ...validMessages,
      ],
    });

    const content = completion.choices[0]?.message?.content;

    const result = parseJSON(content);

    // Normal conversational response.
    if (!isFinal) {
      if (
        typeof result.resp !== "string" ||
        typeof result.ui !== "string"
      ) {
        throw new Error("Invalid conversational response format.");
      }

      const allowedUI = [
        "groupSize",
        "budget",
        "days",
        "activities",
        "final",
        "none",
      ];

      if (!allowedUI.includes(result.ui)) {
        result.ui = "none";
      }

      return NextResponse.json(result);
    }

    // Final itinerary response.
    if (!result.trip_plan) {
      throw new Error("AI did not generate a valid trip plan.");
    }

    const tripPlan = enrichTripPlan(result.trip_plan);

    return NextResponse.json({
      success: true,
      trip_plan: tripPlan,
    });
  } catch (error: unknown) {
    console.error("Avora AI API Error:", error);

    const message =
      error instanceof Error
        ? error.message
        : "An unexpected error occurred.";

    return NextResponse.json(
      {
        success: false,
        error: message,
      },
      { status: 500 }
    );
  }
}
