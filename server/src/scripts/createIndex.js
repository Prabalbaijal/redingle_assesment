import { esClient } from "../config/elastic.js";

const createIndex = async () => {
  const exists = await esClient.indices.exists({ index: "pokemon" });

  if (!exists) {
    await esClient.indices.create({
      index: "pokemon",
      mappings: {
        properties: {
          name: { type: "text" },
          types: { type: "keyword" },
          abilities: { type: "text" },
          "stats.attack": { type: "integer" }
        }
      }
    });
  }

  console.log("✅ ElasticSearch index ready");
};

createIndex();
