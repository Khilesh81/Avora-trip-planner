
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const createTrip = mutation({
  args: {
    userId: v.string(),
    tripPlan: v.any(),
  },

  handler: async (ctx, args) => {
    const plan = args.tripPlan;

    const destination =
      plan.destination ||
      plan.trip?.destination ||
      "Unknown Destination";

    const tripId = await ctx.db.insert("trips", {
      userId: args.userId,
      title: plan.title || `Trip to ${destination}`,
      destination,
      tripPlan: plan,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    return tripId;
  },
});

export const getTripById = query({
  args: {
    tripId: v.id("trips"),
    userId: v.string(),
  },

  handler: async (ctx, args) => {
    const trip = await ctx.db.get(args.tripId);

    if (!trip || trip.userId !== args.userId) {
      return null;
    }

    return trip;
  },
});
