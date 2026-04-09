import { Redis } from "@upstash/redis";

export type UserPrediction = {
  id: string;
  name: string;
  picks: string[];
  createdAt: string;
};

function getRedis(): Redis | null {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  return new Redis({ url, token });
}

export async function savePrediction(
  name: string,
  picks: string[]
): Promise<UserPrediction | null> {
  const redis = getRedis();
  if (!redis) return null;

  const id = crypto.randomUUID();
  const prediction: UserPrediction = {
    id,
    name,
    picks,
    createdAt: new Date().toISOString(),
  };

  await redis.set(`prediction:${id}`, JSON.stringify(prediction));
  await redis.zadd("predictions:all", {
    score: Date.now(),
    member: id,
  });

  return prediction;
}

export async function getAllPredictions(): Promise<UserPrediction[]> {
  const redis = getRedis();
  if (!redis) return [];

  const ids = await redis.zrange("predictions:all", 0, -1, { rev: true });
  if (!ids || ids.length === 0) return [];

  const predictions: UserPrediction[] = [];
  for (const id of ids) {
    const data = await redis.get(`prediction:${id}`);
    if (data) {
      const parsed = typeof data === "string" ? JSON.parse(data) : data;
      predictions.push(parsed as UserPrediction);
    }
  }

  return predictions;
}

export async function getPrediction(
  id: string
): Promise<UserPrediction | null> {
  const redis = getRedis();
  if (!redis) return null;

  const data = await redis.get(`prediction:${id}`);
  if (!data) return null;
  const parsed = typeof data === "string" ? JSON.parse(data) : data;
  return parsed as UserPrediction;
}

export function isRedisConfigured(): boolean {
  return !!(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN);
}
