import express from "express";
import { elasticSearch } from "../services/search.service.js";
import Pokemon from "../models/Pokemon.js";

const router = express.Router();

router.get("/search", async (req, res) => {
  try {
    const data = await elasticSearch(req.query);
    res.json(data);
  } catch {
    // Fallback to MongoDB
    const data = await Pokemon.find().limit(20);
    res.json(data);
  }
});

export default router;
