// lib/db.ts
import { neon } from "@neondatabase/serverless";
import { SquareChevronLeftIcon } from "lucide-react";

export const sql = neon(process.env.DATABASE_URL!);
console.log(SquareChevronLeftIcon);
