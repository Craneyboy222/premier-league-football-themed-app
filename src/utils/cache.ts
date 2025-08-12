import NodeCache from 'node-cache';

const cache = new NodeCache();

export const setCache = (key: string, value: any, ttl: number) => {
  return cache.set(key, value, ttl);
};

export const getCache = (key: string) => {
  return cache.get(key);
};

export const delCache = (key: string) => {
  return cache.del(key);
};

export const flushCache = () => {
  return cache.flushAll();
};

export const cacheMiddleware = (req, res, next) => {
  const key = req.originalUrl;
  const cachedResponse = getCache(key);
  if (cachedResponse) {
    return res.json(cachedResponse);
  }
  res.sendResponse = res.json;
  res.json = (body) => {
    setCache(key, body, 60);
    res.sendResponse(body);
  };
  next();
};