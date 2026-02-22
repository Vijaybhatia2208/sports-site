import express from "express";
import "dotenv/config";

import { drizzle } from "drizzle-orm/node-postgres";
const db = drizzle(process.env.DATABASE_URL!);
// const app = express();

// app.get("/", (req, res) => {
//   return res.send({ hello: "bello" });
// });
