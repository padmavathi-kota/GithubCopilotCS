;(function(window){
  const KEY_PREFIX = 'et:transactions:v1';

  function namespacedKey(userId){
    return userId ? `${KEY_PREFIX}:${userId}` : `${KEY_PREFIX}:local`;
  }

  function save(list, userId){
    const key = namespacedKey(userId);
    localStorage.setItem(key, JSON.stringify({v:1, data:list}));
  }

  function load(userId){
    try{
      const key = namespacedKey(userId);
      const raw = localStorage.getItem(key);
      if(!raw) return [];
      const parsed = JSON.parse(raw);
      if(parsed && Array.isArray(parsed.data)) return parsed.data;
    }catch(e){ console.error('storage-adapter load error', e); }
    return [];
  }

  function migrateIfNeeded(userId){
    // placeholder for schema migrations
    return;
  }

  window.ExpenseTracker = window.ExpenseTracker || {};
  window.ExpenseTracker.StorageAdapter = { save, load, migrateIfNeeded };
})(window);
