;(function(window){
  const { StorageAdapter } = window.ExpenseTracker || {};
  const { Validator } = window.ExpenseTracker || {};

  function uuid(){
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,function(c){
      const r = Math.random()*16|0, v = c=='x'?r:(r&0x3|0x8);
      return v.toString(16);
    });
  }

  function TransactionModel(userId){
    this.userId = userId;
    this.list = (StorageAdapter && StorageAdapter.load(userId)) || [];
    this.subs = [];
  }

  TransactionModel.prototype.persist = function(){
    if(StorageAdapter) StorageAdapter.save(this.list, this.userId);
  };

  TransactionModel.prototype.notify = function(){
    this.subs.forEach(fn=>fn(this.list));
  };

  TransactionModel.prototype.subscribe = function(fn){ this.subs.push(fn); };

  TransactionModel.prototype.add = function(tx){
    if(!tx.clientTxId) tx.clientTxId = uuid();
    const v = Validator ? Validator.validate(tx) : { valid:true, normalized:tx };
    if(!v.valid) throw new Error('validation failed: '+v.errors.join(', '));
    const normalized = v.normalized;
    normalized.createdAt = normalized.date || new Date().toISOString().slice(0,10);
    this.list.push(normalized);
    this.persist(); this.notify();
    return normalized;
  };

  TransactionModel.prototype.edit = function(clientTxId, patch){
    const i = this.list.findIndex(t=>t.clientTxId===clientTxId);
    if(i===-1) return null;
    this.list[i] = Object.assign({}, this.list[i], patch);
    this.persist(); this.notify();
    return this.list[i];
  };

  TransactionModel.prototype.delete = function(clientTxId){
    this.list = this.list.filter(t=>t.clientTxId!==clientTxId);
    this.persist(); this.notify();
  };

  TransactionModel.prototype.getAll = function(){ return this.list.slice(); };

  TransactionModel.prototype.aggregates = function(){
    const total = this.list.reduce((s,t)=>s + (Number(t.amount)||0),0);
    return {count: this.list.length, total: Math.round(total*100)/100 };
  };

  window.ExpenseTracker = window.ExpenseTracker || {};
  window.ExpenseTracker.TransactionModel = TransactionModel;
})(window);
