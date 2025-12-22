import express from "express";
import { elasticSearch } from "../services/search.service.js";
import { getCache, setCache } from "../cache/redis.cache.js"
import Pokemon from "../models/Pokemon.js";

const router = express.Router();

router.get("/search", async (req, res) => {
  const cacheKey = `pokemon:search:${JSON.stringify(req.query)}`;

  try {
    //  Redis cache
    const cached = await getCache(cacheKey);
    if (cached) {
      return res.json(cached);
    }

    // Elastic search
    const data = await elasticSearch(req.query);

    if (data.length) {
      await setCache(cacheKey, data);
      return res.json(data);
    }

    // Mongo fallback (edge case)
    const fallback = await Pokemon.find().limit(20);
    res.json(fallback);

  } catch (err) {
    console.error("Search failed:", err);

    // Final fallback
    const fallback = await Pokemon.find().limit(20);
    res.json(fallback);
  }
});

export default router;
