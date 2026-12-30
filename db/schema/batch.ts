import { pgTable, text, integer, timestamp, index } from "drizzle-orm/pg-core";
import { products } from "./products";

export const batch = pgTable(
  "batch",
  {
    id: text("id").primaryKey(),
    productId: text("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    batchNumber: text("batch_number").notNull(),
    expDate: timestamp("exp_date").notNull(),
    unitCost: integer("unit_cost").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("batch_product_exp_idx").on(t.productId, t.expDate)]
);
