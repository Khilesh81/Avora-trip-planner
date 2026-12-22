import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  UserTable: defineTable({
    name: v.string(),
    imageUrl: v.string(),
    email: v.string(),
    subscription: v.optional(v.string()),
  }),

  trips: defineTable({
  userId: v.string(),
  title: v.string(),
  destination: v.string(),
  tripPlan: v.any(),
  createdAt: v.number(),
  updatedAt: v.number(),
}),
});
