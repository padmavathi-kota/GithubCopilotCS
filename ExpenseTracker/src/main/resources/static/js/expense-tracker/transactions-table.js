;(function(window){
  function renderTable(container, list, onEdit, onDelete){
    if(!container) return;
    container.innerHTML = '';
    const table = document.createElement('table');
    table.className = 'et-table';
    const thead = document.createElement('thead');
    thead.innerHTML = '<tr><th>Date</th><th>Desc</th><th>Category</th><th>Amount</th><th>Actions</th></tr>';
    table.appendChild(thead);
    const tbody = document.createElement('tbody');
    list.forEach(tx=>{
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${tx.date||tx.createdAt||''}</td><td>${tx.description||''}</td><td>${tx.category||''}</td><td>${(tx.amount||0).toFixed?Number(tx.amount).toFixed(2):tx.amount}</td>`;
      const actions = document.createElement('td');
      const edit = document.createElement('button'); edit.textContent='Edit';
      edit.addEventListener('click', ()=> onEdit && onEdit(tx));
      const del = document.createElement('button'); del.textContent='Delete';
      del.addEventListener('click', ()=> onDelete && onDelete(tx.clientTxId));
      actions.appendChild(edit); actions.appendChild(del);
      tr.appendChild(actions);
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    container.appendChild(table);
  }

  window.ExpenseTracker = window.ExpenseTracker || {};
  window.ExpenseTracker.TransactionsTable = { renderTable };
})(window);
