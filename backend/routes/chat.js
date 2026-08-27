const express = require('express');
const { detectIntent } = require('../services/aiService');
const { getFaq } = require('../services/faqService');
const { account, getTransactions, getTotalCredit, getTotalDebit, searchTransactions } = require('../services/accountService');
const router = express.Router();
const money = (amount) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);

function searchTerm(message) {
  const match = message.match(/(?:search|find|for|at|to)\s+([a-z0-9 ]{2,})/i);
  return match ? match[1].trim().replace(/\b(transaction|transactions|payment)\b/gi, '').trim() : '';
}

router.post('/', async (req, res) => {
  const message = typeof req.body.message === 'string' ? req.body.message.trim() : '';
  if (!message || message.length > 500) return res.status(400).json({ error: 'Message must be between 1 and 500 characters.' });
  if (/\b(pin|password|cvv|otp)\b.*\b(is|:|=|\d{4,})/i.test(message)) return res.json({ intent: 'security', reply: 'For your safety, please do not share PINs, passwords, CVVs, or OTPs. I cannot process sensitive credentials.' });

  const intent = await detectIntent(message);
  let reply;
  if (intent === 'balance') reply = `Your current account balance is ${money(account.balance)} (account ${account.accountNumber}).`;
  else if (intent === 'transactions') {
    reply = `Your latest transactions:\n${getTransactions().slice(0, 4).map((t) => `• ${t.date}: ${t.description} — ${t.type === 'credit' ? '+' : '-'}${money(t.amount)}`).join('\n')}`;
  } else if (intent === 'credit_summary') reply = `Your total credits in this demo are ${money(getTotalCredit())}.`;
  else if (intent === 'debit_summary') reply = `You spent ${money(getTotalDebit())} in this demo.`;
  else if (intent === 'transaction_search') {
    const found = searchTransactions(searchTerm(message));
    reply = found.length ? `I found ${found.length} matching transaction(s):\n${found.map((t) => `• ${t.date}: ${t.description} — ${money(t.amount)}`).join('\n')}` : 'I could not find a matching transaction. Try a merchant name such as Amazon.';
  } else reply = getFaq(intent);
  res.json({ reply, intent });
});
module.exports = router;
