import { Client } from "@elastic/elasticsearch";

if (!process.env.ELASTIC_URL) {
  throw new Error("ELASTIC_URL is missing in env");
}

const esClient = new Client({
  node: process.env.ELASTIC_URL,
  auth: process.env.ELASTIC_API_KEY
    ? { apiKey: process.env.ELASTIC_API_KEY }
    : undefined
});

export default esClient;
