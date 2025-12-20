import esClient from "../config/elastic.js";

export const elasticSearch = async ({ q, type, minAttack }) => {
  const should = [];
  const filter = [];

  // ---- TEXT SEARCH (fuzzy + boosted) ----
  if (q) {
    should.push(
      {
        match: {
          name: {
            query: q,
            fuzziness: "AUTO",
            boost: 3
          }
        }
      },
      {
        match: {
          types: {
            query: q,
            boost: 2
          }
        }
      },
      {
        match: {
          abilities: {
            query: q
          }
        }
      }
    );
  }

  // ---- FILTERS (non-scoring) ----
  if (type) {
    filter.push({
      term: { types: type }
    });
  }

  if (minAttack) {
    filter.push({
      range: {
        "stats.attack": { gte: Number(minAttack) }
      }
    });
  }

  const { hits } = await esClient.search({
    index: "pokemon",
    size: 20,
    query: {
      bool: {
        should,
        filter,
        minimum_should_match: q ? 1 : 0
      }
    }
  });

  return hits.hits.map(h => h._source);
};
