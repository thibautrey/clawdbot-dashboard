// Cache manager pour le backend
class CacheManager {
  constructor(ttlSeconds = 60) {
    this.ttlSeconds = ttlSeconds;
    this.cache = new Map();
  }

  set(key, value) {
    const expiresAt = Date.now() + (this.ttlSeconds * 1000);
    this.cache.set(key, { value, expiresAt });
  }

  get(key) {
    const item = this.cache.get(key);
    if (!item) return null;
    
    if (Date.now() > item.expiresAt) {
      this.cache.delete(key);
      return null;
    }
    
    return item.value;
  }

  has(key) {
    return this.get(key) !== null;
  }

  clear() {
    this.cache.clear();
  }

  // Auto-refresh a key with a function
  autoRefresh(key, fn, intervalSeconds = 30) {
    // Initial refresh
    fn().then(value => this.set(key, value)).catch(e => console.error(`Cache refresh error for ${key}:`, e));
    
    // Set interval for auto-refresh
    const interval = setInterval(() => {
      fn().then(value => this.set(key, value)).catch(e => console.error(`Cache refresh error for ${key}:`, e));
    }, intervalSeconds * 1000);
    
    return interval;
  }
}

export default CacheManager;
