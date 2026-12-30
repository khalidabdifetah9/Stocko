import {
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  index,
} from "drizzle-orm/pg-core";
import { branch } from "./branch";
import { user } from "./auth";

export const branchMembers = pgTable(
  "branch_members",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    branchId: text("branch_id")
      .notNull()
      .references(() => branch.id, { onDelete: "cascade" }),
    role: text("role").default("staff").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [
    uniqueIndex("branch_members_user_branch_idx").on(t.userId, t.branchId),
    index("branch_members_branch_idx").on(t.branchId),
  ]
);
