const transactions = require('../data/transactions.json');

const account = { accountNumber: 'XXXX1234', balance: 25450.75, currency: 'INR' };
const total = (type) => transactions.filter((t) => t.type === type).reduce((sum, t) => sum + t.amount, 0);

module.exports = {
  account,
  getTransactions: () => transactions,
  getTotalCredit: () => total('credit'),
  getTotalDebit: () => total('debit'),
  searchTransactions: (query) => transactions.filter((t) =>
    t.description.toLowerCase().includes(query.toLowerCase()))
};
