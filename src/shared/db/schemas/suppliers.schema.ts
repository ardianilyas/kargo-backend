import {
  pgTable,
  uuid,
  varchar,
  text,
  boolean,
  timestamp,
} from "drizzle-orm/pg-core";
import { v7 as uuidv7 } from "uuid";

export const suppliers = pgTable("suppliers", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv7()),

  code: varchar("code", { length: 50 }).notNull().unique(),
  name: varchar("name", { length: 150 }).notNull(),

  contactPerson: varchar("contact_person", { length: 100 }),
  phone: varchar("phone", { length: 30 }),
  email: varchar("email", { length: 150 }),
  address: text("address"),

  isActive: boolean("is_active").default(true).notNull(),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().$onUpdate(() => new Date()).notNull(),
});
