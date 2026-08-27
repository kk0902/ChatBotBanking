const express = require('express');
const { account, getTransactions, getTotalCredit, getTotalDebit, searchTransactions } = require('../services/accountService');
const router = express.Router();
const money = (amount) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);

router.get('/balance', (_req, res) => res.json(account));
router.get('/transactions', (_req, res) => res.json({ transactions: getTransactions() }));
router.get('/credits', (_req, res) => res.json({ totalCredit: getTotalCredit(), currency: 'INR' }));
router.get('/debits', (_req, res) => res.json({ totalDebit: getTotalDebit(), currency: 'INR' }));
router.get('/transactions/search', (req, res) => {
  const query = String(req.query.query || '').trim();
  if (query.length < 2 || query.length > 60) return res.status(400).json({ error: 'Provide a search query between 2 and 60 characters.' });
  res.json({ transactions: searchTransactions(query), query });
});

router.money = money;
module.exports = router;
