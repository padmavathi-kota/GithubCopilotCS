;(function(window){
  // No-op sync manager; feature-flagged. Implement server calls when contract available.
  function enqueue(tx){
    // no-op for now; mark as pending in UI if desired
    return Promise.resolve({status:'noop'});
  }

  window.ExpenseTracker = window.ExpenseTracker || {};
  window.ExpenseTracker.SyncManager = { enqueue };
})(window);
