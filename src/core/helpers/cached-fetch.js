import url from 'url';

const cache = new Map();
const ttl = 5000;

export function invalidate(urlPath) {
  if (urlPath) {
    if (cache.has(urlPath)) {
      cache.delete(urlPath);
    }
  } else {
    cache.clear();
  }
}

// TODO move logic to ApiService getCached()
export function cachingFetch(input, init) {
  const forced = init && init.force === true;
  const req = new Request(input, init);
  const now = new Date().getTime();
  const urlPath = url.parse(req.url).path;
  const cached = cache.get(urlPath);
  const canCache = req.method === 'GET' && !forced;

  if (canCache && cached && cached.time > now - ttl) {
    console.info(`CACHED: ${urlPath}`);
    return new Promise(resolve => resolve(cached.response.clone()));
  }

  return fetch(req).then(response => {
    if (canCache) {
      cache.set(urlPath, {
        time: now,
        response: response.clone()
      });
    }
    return response;
  });
}
