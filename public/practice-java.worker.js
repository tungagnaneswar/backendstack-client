// Only the compiler's static assets may be fetched in this worker.
// Do not pass session cookies or permit redirects to an application endpoint.
const assetRoot = new URL("/practice-java/teavm/", self.location.origin);
const fetchAsset = self.fetch.bind(self);
self.fetch = (resource) => {
  const url = new URL(resource instanceof Request ? resource.url : resource, assetRoot);
  if (!url.href.startsWith(assetRoot.href) || url.search || url.hash) {
    return Promise.reject(new Error("Practice programs cannot make network requests."));
  }
  return fetchAsset(url, { credentials: "omit", redirect: "error" });
};

// Use the pinned package's worker directly so Stop can interrupt initialization too.
importScripts("/practice-java/worker-java.js");
