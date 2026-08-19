// PoC sync client for Expense Tracker
(function () {
  window.EtSyncPoC = {
    // Attempts to POST a single transaction to the sync endpoint.
    // Expects the page to provide a context element with optional data-et-sync-endpoint.
    async syncTransaction(tx) {
      const ctx = document.getElementById('expense-tracker-context');
      const endpoint = (ctx && ctx.dataset && ctx.dataset.etSyncEndpoint) || '/api/transactions';
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          credentials: 'same-origin', // include cookies (httpOnly) for auth
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(tx),
        });
        const json = await res.json();
        console.log('[EtSyncPoC] sync result', json);
        return json;
      } catch (err) {
        console.error('[EtSyncPoC] sync error', err);
        throw err;
      }
    },

    // Example usage: creates a minimal PoC transaction and posts it.
    async exampleRun() {
      const tx = {
        clientTxId: 'poc-' + Date.now(),
        date: new Date().toISOString().slice(0, 10),
        type: 'Expense',
        category: 'PoC',
        amount: 1.23,
        description: 'PoC sync',
      };
      return this.syncTransaction(tx);
    },
  };
})();

/*
Usage:
1) Include a DOM element in your Thymeleaf template when appropriate (no secrets):
   <div id="expense-tracker-context" data-et-user-id="${userId}" data-et-sync-endpoint="/api/transactions"></div>

2) Include this script and call EtSyncPoC.exampleRun() from the console to test.
*/
