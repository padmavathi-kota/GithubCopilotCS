;(function(window){
  function render(container, aggregates){
    if(!container) return;
    container.innerHTML = `<div class="et-summary">Total: <strong>${(aggregates.total||0).toFixed?aggregates.total.toFixed(2):aggregates.total}</strong> (${aggregates.count||0} tx)</div>`;
  }

  window.ExpenseTracker = window.ExpenseTracker || {};
  window.ExpenseTracker.DashboardSummary = { render };
})(window);
