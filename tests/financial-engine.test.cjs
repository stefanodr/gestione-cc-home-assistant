const test = require('node:test');
const assert = require('node:assert/strict');
const engine = require('../gestione_cc/www/financial-engine.js');

test('classifies parent with direct postings as Mastro e conto and leaf as Conto', () => {
  const accounts=[{id:'root'},{id:'auto',parentId:'root'},{id:'fuel',parentId:'auto'}];
  const result=engine.classifyHierarchy(accounts,[{status:'confirmed',counterpartAccountId:'auto'}]);
  assert.equal(result.find(a=>a.id==='root').hierarchyType,'Mastro');
  assert.equal(result.find(a=>a.id==='auto').hierarchyType,'Mastro e conto');
  assert.equal(result.find(a=>a.id==='fuel').hierarchyType,'Conto');
});

test('recognizes direct postings on the bank side of a transaction', () => {
  const result=engine.classifyHierarchy([{id:'bank-parent'},{id:'bank',parentId:'bank-parent'}],
    [{status:'confirmed',bankAccountId:'bank-parent'}]);
  assert.equal(result.find(a=>a.id==='bank-parent').hierarchyType,'Mastro e conto');
});

test('manual hierarchy override wins over automatic proposal', () => {
  const result=engine.classifyHierarchy([{id:'p',hierarchyTypeOverride:'Mastro e conto'},{id:'c',parentId:'p'}],[]);
  assert.equal(result[0].hierarchyType,'Mastro e conto');
  assert.equal(result[0].hierarchyTypeSource,'manuale');
});

test('consolidates direct parent amount plus child totals exactly once', () => {
  const accounts=[{id:'out'},{id:'auto',parentId:'out'},{id:'fuel',parentId:'auto'},{id:'park',parentId:'auto'}]
    .map(a=>({...a,hierarchyType:a.id==='out'?'Mastro':a.id==='auto'?'Mastro e conto':'Conto'}));
  const totals=engine.consolidateBalances(accounts,{auto:127,fuel:50,park:23});
  assert.equal(totals.auto.direct,127);
  assert.equal(totals.auto.consolidated,200);
  assert.equal(totals.out.consolidated,200);
});

test('rejects cyclic account trees', () => {
  assert.throws(()=>engine.consolidateBalances([{id:'a',parentId:'b'},{id:'b',parentId:'a'}]),/ciclica/);
});

test('recognizes monthly recurring transactions', () => {
  const inferred=engine.inferFrequency(['2026-01-10','2026-02-09','2026-03-11','2026-04-10']);
  assert.equal(inferred.frequency,'mensile');
});

test('detects recurring payments despite small amount variations', () => {
  const proposals=engine.detectRecurrences([
    {status:'confirmed',date:'2026-01-10',description:'Bolletta luce',counterpartAccountId:'energy',amount:-80},
    {status:'confirmed',date:'2026-02-09',description:'Bolletta luce',counterpartAccountId:'energy',amount:-82},
    {status:'confirmed',date:'2026-03-11',description:'Bolletta luce',counterpartAccountId:'energy',amount:-79},
    {status:'confirmed',date:'2026-04-10',description:'Bolletta luce',counterpartAccountId:'energy',amount:-81}
  ]);
  assert.equal(proposals.length,1);
  assert.equal(proposals[0].frequency,'mensile');
  assert.equal(proposals[0].amount,80.5);
});

test('budget snapshots preserve negative remaining and do not balance deficit away', () => {
  const snapshot=engine.buildBudgetSnapshot({month:'2026-11',categories:[{id:'food',type:'EXPENSE',hierarchyType:'Conto'}],
    monthlyHistory:{food:[100,120,110]},actuals:{food:140}});
  assert.equal(snapshot.lines[0].budget,110);
  assert.equal(snapshot.lines[0].remaining,-30);
});

test('forecast rolls each closing balance into next opening and separates flows', () => {
  const rows=engine.buildLiquidityForecast({openingBalance:1000,startMonth:'2026-11',horizonMonths:2,
    commitments:[{status:'confermato',date:'2026-11-15',direction:'uscita',amount:100}],
    estimates:{'2026-11':{income:50,expense:20},'2026-12':{income:50,expense:20}}});
  assert.equal(rows[0].closingBalance,930);
  assert.equal(rows[1].openingBalance,930);
  assert.equal(rows[1].closingBalance,960);
});

test('normalizes currency codes and preserves EUR as the legacy default', () => {
  assert.equal(engine.normalizeCurrency('usd'), 'USD');
  assert.equal(engine.normalizeCurrency('not-a-currency'), 'EUR');
  assert.equal(engine.normalizeCurrency(undefined), 'EUR');
});

test('rounds amounts using the currency minor-unit precision', () => {
  assert.equal(engine.roundCurrency(123.456, 'EUR'), 123.46);
  assert.equal(engine.roundCurrency(123.456, 'JPY'), 123);
  assert.equal(engine.roundCurrency(123.4567, 'BHD'), 123.457);
});

test('uses stored historical EUR amount before any current exchange rate', () => {
  assert.equal(engine.amountInEur({amount:100,currency:'USD',amountEur:92,exchangeRateToEur:0.95}),92);
  assert.equal(engine.transactionAmountInEur({amount:-100,currency:'USD',amountEur:-91.25,exchangeRateToEur:0.95}),-91.25);
});

test('converts with a historical EUR rate and refuses to guess when missing', () => {
  assert.equal(engine.amountInEur({amount:100,currency:'USD',exchangeRateToEur:0.92}),92);
  assert.equal(engine.amountInEur({amount:100,currency:'USD'}),null);
  assert.equal(engine.amountInEur({amount:100,currency:'EUR'}),100);
});

test('converts split amounts using their own historical currency metadata', () => {
  const tx={currency:'USD',exchangeRateToEur:0.91};
  assert.equal(engine.splitAmountInEur({value:-20},tx),-18.2);
  assert.equal(engine.splitAmountInEur({value:-20,currency:'CHF',valueEur:-21.4},tx),-21.4);
  assert.equal(engine.splitAmountInEur({value:-20,currency:'CHF'},tx),null);
});

test('migrates legacy account and transaction currency metadata additively to EUR', () => {
  const state={accounts:[{id:'bank',type:'BANK'},{id:'food',type:'EXPENSE'}],
    transactions:[{id:'t',bankAccountId:'bank',amount:-12,counterpartSplits:[{accountId:'food',value:12}]}]};
  assert.equal(engine.normalizeCurrencyMetadata(state),true);
  assert.equal(state.accounts[0].currency,'EUR');
  assert.equal(Object.hasOwn(state.accounts[1],'currency'),false);
  assert.equal(state.transactions[0].currency,'EUR');
  assert.equal(state.transactions[0].amountEur,-12);
  assert.equal(state.transactions[0].exchangeRateToEur,1);
  assert.equal(state.transactions[0].counterpartSplits[0].valueEur,12);
});

test('preserves imported ISO currency metadata on balance-bearing accounts', () => {
  const state={accounts:[{id:'bank',type:'BANK',commoditySpace:'ISO4217',commodityId:'CHF'}],
    transactions:[{id:'t',bankAccountId:'bank',amount:-50}]};
  engine.normalizeCurrencyMetadata(state);
  assert.equal(state.accounts[0].currency,'CHF');
  assert.equal(state.transactions[0].currency,'CHF');
  assert.equal(engine.transactionAmountInEur(state.transactions[0]),null);
});

test('creates a linked cross-currency transfer with immutable historical EUR values and fee', () => {
  const [out, incoming] = engine.createTransferPair({ id:'fx-1', date:'2026-12-01',
    sourceAccount:{id:'bank-eur',type:'BANK',currency:'EUR'},
    targetAccount:{id:'bank-usd',type:'BANK',currency:'USD'},
    sourceAmount:100, targetAmount:108, targetExchangeRateToEur:0.925,
    fee:1.5, feeAccountId:'bank-fees' });
  assert.equal(out.amount,-101.5);
  assert.equal(out.amountEur,-101.5);
  assert.equal(incoming.amount,108);
  assert.equal(incoming.amountEur,99.9);
  assert.equal(out.transferId,incoming.transferId);
  assert.equal(out.counterpartSplits.length,2);
  assert.equal(out.counterpartSplits[1].accountId,'bank-fees');
  assert.equal(out.counterpartSplits[1].valueEur,1.5);
  assert.equal(incoming.exchangeRateToEur,0.925);
});

test('rejects cross-currency transfer without historical exchange rate', () => {
  assert.throws(() => engine.createTransferPair({id:'fx-2',
    sourceAccount:{id:'a',currency:'EUR'}, targetAccount:{id:'b',currency:'CHF'},
    sourceAmount:100,targetAmount:95}), /cambi storici/);
});

test('summarizes liquid-account postings separately by native currency', () => {
  const balances=engine.summarizeBalancesByCurrency([
    {id:'eur',type:'BANK',currency:'EUR'},{id:'usd',type:'BANK',currency:'USD'},
    {id:'food',type:'EXPENSE'}
  ],[
    {status:'confirmed',bankAccountId:'eur',amount:-20},
    {status:'confirmed',bankAccountId:'usd',amount:-10,currency:'USD'},
    {status:'pending',bankAccountId:'eur',amount:500}
  ]);
  assert.equal(balances.EUR.eur,-20);
  assert.equal(balances.USD.usd,-10);
  assert.equal(Object.hasOwn(balances.EUR,'food'),false);
});
