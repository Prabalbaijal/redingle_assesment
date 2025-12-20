/**
 * One-time ingestion script
 * PokeAPI → MongoDB → Elasticsearch
 * Stable + rate-limit safe
 */

import axios from "axios";
import https from "https";
import Pokemon from "../models/Pokemon.js";
import { connectDB } from "../config/db.js";
import esClient from "../config/elastic.js";

const TOTAL_POKEMON = 151;

// ---- Axios (very conservative) ----
const axiosClient = axios.create({
  timeout: 30000,
  httpsAgent: new https.Agent({
    keepAlive: false
  })
});

// ---- Wait for Elasticsearch ----
const waitForElastic = async () => {
  while (true) {
    try {
      await esClient.ping();
      console.log("Elasticsearch is ready");
      break;
    } catch {
      console.log("Waiting for Elasticsearch...");
      await new Promise(r => setTimeout(r, 2000));
    }
  }
};

const extractStats = (stats) => {
  const map = {};
  stats.forEach(s => (map[s.stat.name] = s.base_stat));
  return {
    hp: map.hp,
    attack: map.attack,
    defense: map.defense,
    speed: map.speed,
  };
};

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

const ingest = async () => {
  await connectDB();
  console.log("MongoDB connected");

  await waitForElastic();

  const bulkBody = [];

  for (let id = 1; id <= TOTAL_POKEMON; id++) {
    try {
      const { data: d } = await axiosClient.get(
        `https://pokeapi.co/api/v2/pokemon/${id}`
      );

      const doc = {
        pokemonId: d.id,
        name: d.name,
        height: d.height,
        weight: d.weight,
        types: d.types.map(t => t.type.name),
        abilities: d.abilities.map(a => a.ability.name),
        stats: extractStats(d.stats),
      };

      // Mongo upsert
      await Pokemon.updateOne(
        { pokemonId: d.id },
        { $set: doc },
        { upsert: true }
      );

      // Elastic bulk
      bulkBody.push({ index: { _index: "pokemon", _id: d.id } });
      bulkBody.push(doc);

      console.log(`Prepared ${d.name}`);

      // ---- HARD rate limit ----
      await sleep(400);

    } catch (err) {
      console.warn(`Skipped Pokémon ID ${id} due to API issue`);
      await sleep(1000);
    }
  }

  const bulkResponse = await esClient.bulk({
    refresh: true,
    body: bulkBody,
  });

  if (bulkResponse.errors) {
    console.error("Bulk insert completed with partial errors");
  } else {
    console.log("Indexed Pokémon successfully");
  }

  process.exit(0);
};

ingest().catch(err => {
  console.error("Ingestion failed:", err.message);
  process.exit(1);
});
