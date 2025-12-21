import express from "express";
import pokemonRoutes from "./routes/pokemon.routes.js";
import cors from "cors";

const app = express();

app.use(
  cors({
    origin: (origin, callback) => {
      const allowedOrigins = [
        "http://localhost:5173",
        "https://redingle-assesment.vercel.app"
      ];

      // allow server-to-server / postman
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true
  })
);

app.use(express.json());
app.use("/api/pokemon", pokemonRoutes);

export default app;
