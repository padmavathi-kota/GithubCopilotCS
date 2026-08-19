;(function(window){
  function normalizeAmount(v){
    const n = parseFloat(String(v).replace(/[^0-9.-]/g,''));
    if(Number.isNaN(n)) return null;
    return Math.round(n * 100) / 100;
  }

  function validate(tx){
    const errors = [];
    if(!tx || typeof tx !== 'object') return {valid:false, errors:['invalid payload']};
    if(!tx.type) errors.push('Type is required');
    if(!tx.category) errors.push('Category is required');
    const amount = normalizeAmount(tx.amount);
    if(amount === null || amount <= 0) errors.push('Amount must be a number > 0');
    return { valid: errors.length===0, errors, normalized:{...tx, amount} };
  }

  window.ExpenseTracker = window.ExpenseTracker || {};
  window.ExpenseTracker.Validator = { validate, normalizeAmount };
})(window);
