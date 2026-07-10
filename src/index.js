import express from "express";
import "dotenv/config";
import { matchRouter } from "./routes/matches.js";

const app = express();
const PORT = 9000;

app.use(express.json());
app.use(matchRouter);

app.listen(PORT, function (err) {
  if (err) console.log(err);
  console.log("Server listening on PORT", PORT);
});
