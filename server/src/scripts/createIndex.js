import  esClient  from "../config/elastic.js";

const createIndex = async () => {
  const exists = await esClient.indices.exists({ index: "pokemon" });

  if (!exists) {
    await esClient.indices.create({
  index: "pokemon",
  settings: {
    analysis: {
      tokenizer: {
        edge_ngram_tokenizer: {
          type: "edge_ngram",
          min_gram: 2,
          max_gram: 15,
          token_chars: ["letter"]
        }
      },
      analyzer: {
        edge_ngram_analyzer: {
          type: "custom",
          tokenizer: "edge_ngram_tokenizer",
          filter: ["lowercase"]
        }
      }
    }
  },
  mappings: {
    properties: {
      name: {
        type: "text",
        fields: {
          keyword: { type: "keyword" },
          ngram: {
            type: "text",
            analyzer: "edge_ngram_analyzer",
            search_analyzer: "standard"
          }
        }
      },
      types: { type: "keyword" },
      abilities: { type: "text" },
      stats: {
        properties: {
          attack: { type: "integer" }
        }
      }
    }
  }
});

  }

  console.log(" ElasticSearch index ready");
};

createIndex();
