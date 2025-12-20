import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import { connectDB } from "./config/db.js";

await connectDB();

app.listen(3000, () =>
  console.log(" Backend running on port 3000")
);
