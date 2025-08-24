import { pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

export const MockInterview = pgTable("mock_interview", {
  id: serial("id").primaryKey(),
  jsonMockRes: text("json_mock_res").notNull(),
  jobPosition: text("job_position").notNull(),
  jobDescription: text("job_description").notNull(),
  jobExperience: text("job_experience").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
  mockId: varchar("mock_id").notNull(),
});
