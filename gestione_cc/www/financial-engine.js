/* Pure financial-domain helpers. No network, storage or account-specific assumptions. */
(function (root) {
  'use strict';
  const norm = value => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
  const monthOf = date => String(date || '').slice(0, 7);
  const round2 = n => Math.round((Number(n) + Number.EPSILON) * 100) / 100;
  const median = values => {
    const a = values.filter(Number.isFinite).sort((x, y) => x - y);
    if (!a.length) return 0;
    const m = Math.floor(a.length / 2);
    return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
  };

  function classifyHierarchy(accounts, transactions, overrides = {}) {
    const children = new Map(accounts.map(a => [String(a.id), []]));
    for (const account of accounts) {
      if (account.parentId != null && children.has(String(account.parentId))) {
        children.get(String(account.parentId)).push(account);
      }
    }
    const direct = new Set();
    for (const tx of transactions || []) {
      if (tx.status !== 'confirmed') continue;
      if (tx.bankAccountId != null) direct.add(String(tx.bankAccountId));
      if (tx.counterpartAccountId != null) direct.add(String(tx.counterpartAccountId));
      for (const split of tx.counterpartSplits || []) if (split.accountId != null) direct.add(String(split.accountId));
    }
    return accounts.map(account => {
      const id = String(account.id), hasChildren = (children.get(id) || []).length > 0;
      const proposed = !hasChildren ? 'Conto' : direct.has(id) ? 'Mastro e conto' : 'Mastro';
      const override = overrides[id] || account.hierarchyTypeOverride || null;
      return { ...account, hierarchyType: override || proposed,
        hierarchyTypeSource: override ? 'manuale' : 'automatico',
        hierarchyTypeProposal: proposed, hasChildren, hasDirectMovements: direct.has(id) };
    });
  }

  function consolidateBalances(accounts, directBalances = {}) {
    const byId = new Map(accounts.map(a => [String(a.id), a]));
    const children = new Map(accounts.map(a => [String(a.id), []]));
    for (const a of accounts) if (a.parentId != null && children.has(String(a.parentId))) children.get(String(a.parentId)).push(a);
    const result = {}, visiting = new Set(), done = new Set();
    function visit(id) {
      if (done.has(id)) return result[id];
      if (visiting.has(id)) throw new Error('Gerarchia dei conti ciclica: ' + id);
      const account = byId.get(id);
      if (!account) return 0;
      visiting.add(id);
      const direct = account.hierarchyType === 'Mastro' ? 0 : Number(directBalances[id] ?? directBalances[account.id] ?? 0);
      const total = round2(direct + (children.get(id) || []).reduce((sum, child) => sum + visit(String(child.id)), 0));
      visiting.delete(id); done.add(id); result[id] = { direct: round2(direct), consolidated: total };
      return total;
    }
    for (const a of accounts) visit(String(a.id));
    return result;
  }

  const PERIODS = [
    ['settimanale', 7], ['quindicinale', 14], ['mensile', 30.4375],
    ['bimestrale', 60.875], ['trimestrale', 91.3125],
    ['quadrimestrale', 121.75], ['semestrale', 182.625], ['annuale', 365.25]
  ];
  function inferFrequency(dates) {
    const sorted = [...new Set(dates.filter(Boolean))].sort();
    if (sorted.length < 3) return null;
    const days = [];
    for (let i = 1; i < sorted.length; i++) {
      const delta = (Date.parse(sorted[i] + 'T12:00:00Z') - Date.parse(sorted[i - 1] + 'T12:00:00Z')) / 86400000;
      if (delta > 0) days.push(delta);
    }
    if (days.length < 2) return null;
    const typical = median(days);
    const candidate = PERIODS.map(([label, length]) => ({ label, length, error: Math.abs(typical - length) / length }))
      .sort((a, b) => a.error - b.error)[0];
    return candidate.error <= 0.22 ? { frequency: candidate.label, intervalDays: candidate.length, confidence: Math.max(0, 1 - candidate.error) } : null;
  }

  function detectRecurrences(transactions, options = {}) {
    const groups = new Map();
    for (const tx of transactions || []) {
      if (tx.status !== 'confirmed' || !tx.date) continue;
      const description = norm(tx.description || tx.payee || tx.causale);
      if (!description) continue;
      const splits = tx.counterpartSplits?.length ? tx.counterpartSplits : [{ accountId: tx.counterpartAccountId, value: tx.amount }];
      for (const split of splits) {
        const amount = Math.abs(Number(split.value) || 0);
        if (!amount) continue;
        const key = [description, split.accountId || ''].join('|');
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push({ date: tx.date, amount, accountId: split.accountId || null, description: tx.description || tx.payee || '' });
      }
    }
    const proposals = [];
    for (const items of groups.values()) {
      const inferred = inferFrequency(items.map(x => x.date));
      if (!inferred) continue;
      const last = items.map(x => x.date).sort().at(-1);
      const next = new Date(last + 'T12:00:00');
      next.setDate(next.getDate() + Math.round(inferred.intervalDays));
      proposals.push({ description: items[0].description, normalizedDescription: norm(items[0].description),
        accountId: items[0].accountId, amount: round2(median(items.map(x => x.amount))),
        frequency: inferred.frequency, nextDate: next.toISOString().slice(0, 10),
        occurrences: items.length, confidence: round2(inferred.confidence), status: 'proposta', source: 'automatico' });
    }
    return proposals.sort((a, b) => b.confidence - a.confidence);
  }

  function buildBudgetSnapshot({ month, categories, monthlyHistory = {}, actuals = {}, recurring = [], minHistoryMonths = 3, version = 1 }) {
    const lines = categories.filter(c => c.type === 'EXPENSE' && c.hierarchyType !== 'Mastro')
      .map(category => {
        const values = (monthlyHistory[category.id] || []).filter(v => Number.isFinite(Number(v))).map(Number);
        const history = values.length >= minHistoryMonths ? values : (monthlyHistory[category.id + ':previous'] || []).map(Number);
        const estimate = round2(median(history));
        const fixed = round2(recurring.filter(r => r.status === 'confermato' && r.accountId === category.id && monthOf(r.nextDate) === month)
          .reduce((sum, r) => sum + Math.abs(Number(r.amount) || 0), 0));
        const budget = round2(estimate + fixed);
        const spent = round2(Number(actuals[category.id]) || 0);
        return { accountId: category.id, budget, spent, remaining: round2(budget - spent),
          utilization: budget > 0 ? round2(spent / budget * 100) : null, historySource: values.length >= minHistoryMonths ? 'anno_corrente' : 'anno_precedente' };
      });
    return { month, version, createdAt: new Date().toISOString(), status: 'proposta',
      lines, totalBudget: round2(lines.reduce((s, x) => s + x.budget, 0)),
      totalActual: round2(lines.reduce((s, x) => s + x.spent, 0)),
      totalRemaining: round2(lines.reduce((s, x) => s + x.remaining, 0)) };
  }

  function isDuplicateOccurrence(occurrence, transactions, tolerance = 0.02, windowDays = 5) {
    const occurrenceDate = occurrence.date || occurrence.nextDate;
    if (!occurrenceDate) return false;
    const target = Date.parse(occurrenceDate + 'T12:00:00Z');
    return (transactions || []).some(tx => {
      if (tx.status !== 'confirmed' || !tx.date) return false;
      const splits = tx.counterpartSplits?.length ? tx.counterpartSplits : [{ accountId: tx.counterpartAccountId, value: tx.amount }];
      const accountMatch = splits.some(s => String(s.accountId || '') === String(occurrence.accountId || ''));
      const amountMatch = splits.some(s => Math.abs(Math.abs(Number(s.value) || 0) - Math.abs(Number(occurrence.amount) || 0)) <= tolerance);
      const days = Math.abs(Date.parse(tx.date + 'T12:00:00Z') - target) / 86400000;
      return accountMatch && amountMatch && days <= windowDays &&
        (!occurrence.description || norm(tx.description || tx.payee) === norm(occurrence.description));
    });
  }

  function buildLiquidityForecast({ openingBalance, startMonth, asOfDate = startMonth + '-01', horizonMonths = 12, transactions = [], commitments = [], recurring = [], estimates = {} }) {
    let balance = Number(openingBalance) || 0;
    const rows = [];
    for (let i = 0; i < horizonMonths; i++) {
      const date = new Date(Number(startMonth.slice(0, 4)), Number(startMonth.slice(5, 7)) - 1 + i, 1);
      const month = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
      const actual = transactions.filter(t => t.status === 'confirmed' && monthOf(t.date) === month && t.date > asOfDate)
        .reduce((s, t) => s + (Number(t.signedAmount) || 0), 0);
      const planned = [...commitments, ...recurring].filter(x => x.status === 'confermato' && monthOf(x.date || x.nextDate) === month && !isDuplicateOccurrence(x, transactions));
      const incomeCertain = round2(planned.filter(x => x.direction === 'entrata' || (!x.direction && Number(x.signedAmount ?? x.amount) > 0)).reduce((s, x) => s + Math.abs(Number(x.signedAmount ?? x.amount)), 0));
      const expenseCertain = round2(planned.filter(x => x.direction === 'uscita' || (!x.direction && Number(x.signedAmount ?? x.amount) < 0)).reduce((s, x) => s + Math.abs(Number(x.signedAmount ?? x.amount)), 0));
      const estimate = estimates[month] || {};
      const estimatedIncome = round2(Number(estimate.income) || 0), estimatedExpense = round2(Number(estimate.expense) || 0);
      const netActual = i === 0 ? actual : 0;
      const opening = round2(balance);
      balance = round2(balance + netActual + incomeCertain - expenseCertain + estimatedIncome - estimatedExpense);
      rows.push({ month, openingBalance: opening, actualNet: netActual, incomeCertain, expenseCertain,
        estimatedIncome, estimatedExpense, closingBalance: balance });
    }
    return rows;
  }

  const MONETARY_ACCOUNT_TYPES = new Set(['ASSET','BANK','CASH','CREDIT','LIABILITY','EQUITY','CURRENCY','RECEIVABLE','PAYABLE','TRADING','CREDITLINE']);
  function normalizeCurrency(value, fallback = 'EUR') {
    const code = String(value ?? '').trim().toUpperCase();
    if (/^[A-Z]{3}$/.test(code)) return code;
    const safeFallback = String(fallback ?? 'EUR').trim().toUpperCase();
    return /^[A-Z]{3}$/.test(safeFallback) ? safeFallback : 'EUR';
  }
  function currencyMinorUnits(currency = 'EUR') {
    try {
      return new Intl.NumberFormat('en', { style: 'currency', currency: normalizeCurrency(currency) })
        .resolvedOptions().maximumFractionDigits;
    } catch (_) { return 2; }
  }
  function roundCurrency(value, currency = 'EUR') {
    const amount = Number(value);
    if (!Number.isFinite(amount)) return NaN;
    const scale = 10 ** currencyMinorUnits(currency);
    return Math.round((amount + Number.EPSILON) * scale) / scale;
  }
  // exchangeRateToEur is the historical EUR value of one unit of the source currency.
  // If a non-EUR transaction has no stored EUR amount or historical rate, return null:
  // silently treating it as EUR would corrupt totals and reports.
  function amountInEur({ amount, currency = 'EUR', amountEur, exchangeRateToEur } = {}) {
    const value = Number(amount);
    if (!Number.isFinite(value)) return null;
    const code = normalizeCurrency(currency);
    if (code === 'EUR') return roundCurrency(value, 'EUR');
    if (amountEur !== null && amountEur !== undefined && Number.isFinite(Number(amountEur))) return roundCurrency(Number(amountEur), 'EUR');
    const rate = Number(exchangeRateToEur);
    if (!Number.isFinite(rate) || rate <= 0) return null;
    return roundCurrency(value * rate, 'EUR');
  }
  function transactionAmountInEur(transaction = {}) {
    return amountInEur({
      amount: transaction.amount,
      currency: transaction.currency || 'EUR',
      amountEur: transaction.amountEur,
      exchangeRateToEur: transaction.exchangeRateToEur
    });
  }
  function splitAmountInEur(split = {}, transaction = {}) {
    const value = Number(split.value);
    if (!Number.isFinite(value)) return null;
    const currency = normalizeCurrency(split.currency || transaction.currency || 'EUR');
    const transactionCurrency = normalizeCurrency(transaction.currency || 'EUR');
    const historicalRate = split.exchangeRateToEur ?? (currency === transactionCurrency ? transaction.exchangeRateToEur : undefined);
    return amountInEur({
      amount: value,
      currency,
      amountEur: split.valueEur,
      exchangeRateToEur: historicalRate
    });
  }
  function normalizeCurrencyMetadata(state) {
    if (!state || !Array.isArray(state.accounts) || !Array.isArray(state.transactions)) return false;
    let changed = false;
    const byId = new Map(state.accounts.map(account => [String(account.id), account]));
    for (const account of state.accounts) {
      const type = String(account.type || '').toUpperCase();
      const commoditySpace = String(account.commoditySpace || '').toUpperCase();
      const commodity = String(account.commodityId || '').toUpperCase();
      const importedCurrency = ['ISO4217', 'CURRENCY'].includes(commoditySpace) && /^[A-Z]{3}$/.test(commodity) ? commodity : null;
      if (!MONETARY_ACCOUNT_TYPES.has(type)) {
        if (account.currency !== undefined) { delete account.currency; changed = true; }
        continue;
      }
      const currency = normalizeCurrency(account.currency || importedCurrency || 'EUR');
      if (account.currency !== currency) { account.currency = currency; changed = true; }
    }
    for (const transaction of state.transactions) {
      const bank = byId.get(String(transaction.bankAccountId));
      const currency = normalizeCurrency(transaction.currency || bank?.currency || 'EUR');
      if (transaction.currency !== currency) { transaction.currency = currency; changed = true; }
      if (currency === 'EUR' && (transaction.amountEur === null || transaction.amountEur === undefined || !Number.isFinite(Number(transaction.amountEur)))) {
        transaction.amountEur = roundCurrency(transaction.amount, 'EUR'); changed = true;
      }
      if (currency === 'EUR' && transaction.exchangeRateToEur !== 1) {
        transaction.exchangeRateToEur = 1; changed = true;
      }
      for (const split of transaction.counterpartSplits || []) {
        const splitCurrency = normalizeCurrency(split.currency || currency);
        if (split.currency !== splitCurrency) { split.currency = splitCurrency; changed = true; }
        if (splitCurrency === 'EUR' && (split.valueEur === null || split.valueEur === undefined || !Number.isFinite(Number(split.valueEur)))) {
          split.valueEur = roundCurrency(split.value, 'EUR'); changed = true;
        }
        if (splitCurrency === 'EUR' && split.exchangeRateToEur !== 1) {
          split.exchangeRateToEur = 1; changed = true;
        }
      }
    }
    return changed;
  }


  // A transfer across currencies is represented by two linked bank-side entries.
  // Rates are historical EUR per one unit of the account currency; no market rate is fetched.
  function createTransferPair({ id, date, sourceAccount, targetAccount, sourceAmount, targetAmount,
    sourceExchangeRateToEur, targetExchangeRateToEur, fee = 0, feeAccountId = null, description = 'Trasferimento' } = {}) {
    if (!sourceAccount?.id || !targetAccount?.id || String(sourceAccount.id) === String(targetAccount.id)) {
      throw new Error('Selezionare due conti distinti per il trasferimento.');
    }
    const sourceCurrency = normalizeCurrency(sourceAccount.currency || 'EUR');
    const targetCurrency = normalizeCurrency(targetAccount.currency || 'EUR');
    const from = Number(sourceAmount), to = Number(targetAmount), charge = Number(fee);
    if (!Number.isFinite(from) || from <= 0 || !Number.isFinite(to) || to <= 0 ||
        !Number.isFinite(charge) || charge < 0) throw new Error('Importi del trasferimento non validi.');
    const sourceRate = sourceCurrency === 'EUR' ? 1 : Number(sourceExchangeRateToEur);
    const targetRate = targetCurrency === 'EUR' ? 1 : Number(targetExchangeRateToEur);
    if (!Number.isFinite(sourceRate) || sourceRate <= 0 || !Number.isFinite(targetRate) || targetRate <= 0) {
      throw new Error('Inserire i cambi storici EUR per entrambe le valute.');
    }
    const transferId = String(id || '').trim();
    if (!transferId) throw new Error('Identificativo trasferimento mancante.');
    const sourceValue = roundCurrency(from, sourceCurrency);
    const targetValue = roundCurrency(to, targetCurrency);
    const feeValue = roundCurrency(charge, sourceCurrency);
    const sourceTotal = roundCurrency(sourceValue + feeValue, sourceCurrency);
    const common = { date, payee: description, status: 'confirmed', source: 'transfer',
      transferId, transferKind: 'cross_currency', transferPeerAccountId: String(targetAccount.id) };
    const outgoing = { ...common, id: transferId + ':out', bankAccountId: String(sourceAccount.id),
      counterpartAccountId: String(targetAccount.id), amount: -sourceTotal, currency: sourceCurrency,
      exchangeRateToEur: sourceRate, amountEur: -roundCurrency(sourceTotal * sourceRate, 'EUR'),
      counterpartSplits: [{ accountId: String(targetAccount.id), value: sourceValue,
        currency: sourceCurrency, exchangeRateToEur: sourceRate,
        valueEur: roundCurrency(sourceValue * sourceRate, 'EUR') }],
      ...(feeValue ? { fee: { accountId: feeAccountId ? String(feeAccountId) : null,
        value: feeValue, currency: sourceCurrency, valueEur: roundCurrency(feeValue * sourceRate, 'EUR') } } : {}) };
    const incoming = { ...common, id: transferId + ':in', bankAccountId: String(targetAccount.id),
      counterpartAccountId: String(sourceAccount.id), transferPeerAccountId: String(sourceAccount.id),
      amount: targetValue, currency: targetCurrency, exchangeRateToEur: targetRate,
      amountEur: roundCurrency(targetValue * targetRate, 'EUR'),
      counterpartSplits: [{ accountId: String(sourceAccount.id), value: -targetValue,
        currency: targetCurrency, exchangeRateToEur: targetRate,
        valueEur: -roundCurrency(targetValue * targetRate, 'EUR') }] };
    return [outgoing, incoming];
  }

  function summarizeBalancesByCurrency(accounts, transactions = []) {
    const balances = {};
    for (const account of accounts || []) {
      if (!MONETARY_ACCOUNT_TYPES.has(String(account.type || '').toUpperCase())) continue;
      const currency = normalizeCurrency(account.currency || 'EUR');
      if (!balances[currency]) balances[currency] = {};
      balances[currency][String(account.id)] = 0;
    }
    for (const tx of transactions || []) {
      if (tx.status !== 'confirmed') continue;
      const bankId = String(tx.bankAccountId ?? '');
      const bank = (accounts || []).find(a => String(a.id) === bankId);
      if (bank && MONETARY_ACCOUNT_TYPES.has(String(bank.type || '').toUpperCase())) {
        const currency = normalizeCurrency(bank.currency || tx.currency || 'EUR');
        balances[currency] ||= {};
        balances[currency][bankId] = roundCurrency((balances[currency][bankId] || 0) + Number(tx.amount || 0), currency);
      }
    }
    return balances;
  }


  // A transfer across currencies is represented by two linked bank-side entries.
  // Rates are historical EUR per one unit of the account currency; no market rate is fetched.
  function createTransferPair({ id, date, sourceAccount, targetAccount, sourceAmount, targetAmount,
    sourceExchangeRateToEur, targetExchangeRateToEur, fee = 0, feeAccountId = null, description = 'Trasferimento' } = {}) {
    if (!sourceAccount?.id || !targetAccount?.id || String(sourceAccount.id) === String(targetAccount.id)) {
      throw new Error('Selezionare due conti distinti per il trasferimento.');
    }
    const sourceCurrency = normalizeCurrency(sourceAccount.currency || 'EUR');
    const targetCurrency = normalizeCurrency(targetAccount.currency || 'EUR');
    const from = Number(sourceAmount), to = Number(targetAmount), charge = Number(fee);
    if (!Number.isFinite(from) || from <= 0 || !Number.isFinite(to) || to <= 0 ||
        !Number.isFinite(charge) || charge < 0) throw new Error('Importi del trasferimento non validi.');
    const sourceRate = sourceCurrency === 'EUR' ? 1 : Number(sourceExchangeRateToEur);
    const targetRate = targetCurrency === 'EUR' ? 1 : Number(targetExchangeRateToEur);
    if (!Number.isFinite(sourceRate) || sourceRate <= 0 || !Number.isFinite(targetRate) || targetRate <= 0) {
      throw new Error('Inserire i cambi storici EUR per entrambe le valute.');
    }
    const transferId = String(id || '').trim();
    if (!transferId) throw new Error('Identificativo trasferimento mancante.');
    const sourceValue = roundCurrency(from, sourceCurrency);
    const targetValue = roundCurrency(to, targetCurrency);
    const feeValue = roundCurrency(charge, sourceCurrency);
    const sourceTotal = roundCurrency(sourceValue + feeValue, sourceCurrency);
    const common = { date, payee: description, status: 'confirmed', source: 'transfer',
      transferId, transferKind: 'cross_currency', transferPeerAccountId: String(targetAccount.id) };
    const outgoing = { ...common, id: transferId + ':out', bankAccountId: String(sourceAccount.id),
      counterpartAccountId: String(targetAccount.id), amount: -sourceTotal, currency: sourceCurrency,
      exchangeRateToEur: sourceRate, amountEur: -roundCurrency(sourceTotal * sourceRate, 'EUR'),
      counterpartSplits: [{ accountId: String(targetAccount.id), value: sourceValue,
        currency: sourceCurrency, exchangeRateToEur: sourceRate,
        valueEur: roundCurrency(sourceValue * sourceRate, 'EUR') }],
      ...(feeValue ? { fee: { accountId: feeAccountId ? String(feeAccountId) : null,
        value: feeValue, currency: sourceCurrency, valueEur: roundCurrency(feeValue * sourceRate, 'EUR') } } : {}) };
    const incoming = { ...common, id: transferId + ':in', bankAccountId: String(targetAccount.id),
      counterpartAccountId: String(sourceAccount.id), transferPeerAccountId: String(sourceAccount.id),
      amount: targetValue, currency: targetCurrency, exchangeRateToEur: targetRate,
      amountEur: roundCurrency(targetValue * targetRate, 'EUR'),
      counterpartSplits: [{ accountId: String(sourceAccount.id), value: -targetValue,
        currency: targetCurrency, exchangeRateToEur: targetRate,
        valueEur: -roundCurrency(targetValue * targetRate, 'EUR') }] };
    return [outgoing, incoming];
  }

  function summarizeBalancesByCurrency(accounts, transactions = []) {
    const balances = {};
    for (const account of accounts || []) {
      if (!MONETARY_ACCOUNT_TYPES.has(String(account.type || '').toUpperCase())) continue;
      const currency = normalizeCurrency(account.currency || 'EUR');
      if (!balances[currency]) balances[currency] = {};
      balances[currency][String(account.id)] = 0;
    }
    for (const tx of transactions || []) {
      if (tx.status !== 'confirmed') continue;
      const bankId = String(tx.bankAccountId ?? '');
      const bank = (accounts || []).find(a => String(a.id) === bankId);
      if (bank && MONETARY_ACCOUNT_TYPES.has(String(bank.type || '').toUpperCase())) {
        const currency = normalizeCurrency(bank.currency || tx.currency || 'EUR');
        balances[currency] ||= {};
        balances[currency][bankId] = roundCurrency((balances[currency][bankId] || 0) + Number(tx.amount || 0), currency);
      }
    }
    return balances;
  }

  root.GestioneFinancialEngine = Object.freeze({ classifyHierarchy, consolidateBalances, inferFrequency,
    detectRecurrences, buildBudgetSnapshot, isDuplicateOccurrence, buildLiquidityForecast, normalizeDescription: norm,
    normalizeCurrency, currencyMinorUnits, roundCurrency, amountInEur, transactionAmountInEur,
    splitAmountInEur, normalizeCurrencyMetadata, createTransferPair, summarizeBalancesByCurrency });
  if (typeof module !== 'undefined' && module.exports) module.exports = root.GestioneFinancialEngine;
})(typeof globalThis !== 'undefined' ? globalThis : this);
