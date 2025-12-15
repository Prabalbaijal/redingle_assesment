/**
 * One-time ingestion script
 * PokeAPI → MongoDB → ElasticSearch
 */

import axios from "axios";
import Pokemon from "../models/Pokemon.js";
import { connectDB } from "../config/db.js";
import { esClient } from "../config/elastic.js";

const BASE_URL = "https://pokeapi.co/api/v2/pokemon?limit=151";

const extractStats = (stats) => {
  const map = {};
  stats.forEach(s => map[s.stat.name] = s.base_stat);
  return {
    hp: map.hp,
    attack: map.attack,
    defense: map.defense,
    speed: map.speed
  };
};

const ingest = async () => {
  await connectDB();
  const { data } = await axios.get(BASE_URL);

  for (const p of data.results) {
    const res = await axios.get(p.url);
    const d = res.data;

    const doc = {
      pokemonId: d.id,
      name: d.name,
      height: d.height,
      weight: d.weight,
      types: d.types.map(t => t.type.name),
      abilities: d.abilities.map(a => a.ability.name),
      stats: extractStats(d.stats)
    };

    await Pokemon.updateOne(
      { pokemonId: d.id },
      doc,
      { upsert: true }
    );

    await esClient.index({
      index: "pokemon",
      id: d.id,
      document: doc
    });

    console.log(`Inserted ${d.name}`);
  }

  process.exit(0);
};

ingest();
