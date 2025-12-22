import redis from "../config/redis.js";

export const getCache = async (key) => {
  const data = await redis.get(key);
  return data ? JSON.parse(data) : null;
};

export const setCache = async (key, value, ttl = 60) => {
  await redis.setex(key, ttl, JSON.stringify(value));
};
