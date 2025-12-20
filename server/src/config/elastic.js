import { Client } from "@elastic/elasticsearch";

const esClient = new Client({
  node: process.env.ELASTIC_URL,
  auth: {
    apiKey: process.env.ELASTIC_API_KEY
  }
});

export default esClient;
