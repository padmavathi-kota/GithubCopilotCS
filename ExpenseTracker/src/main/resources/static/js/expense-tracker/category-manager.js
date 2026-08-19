;(function(window){
  const DEFAULTS = ['Food','Transport','Utilities','Entertainment','Other'];
  const KEY = 'et:categories:v1';

  function load(){
    try{
      const raw = localStorage.getItem(KEY);
      if(!raw) return DEFAULTS.slice();
      const parsed = JSON.parse(raw);
      if(Array.isArray(parsed)) return parsed;
    }catch(e){ console.warn('category-manager load', e); }
    return DEFAULTS.slice();
  }

  function save(list){
    localStorage.setItem(KEY, JSON.stringify(list));
  }

  window.ExpenseTracker = window.ExpenseTracker || {};
  window.ExpenseTracker.CategoryManager = { load, save, defaults: DEFAULTS };
})(window);
