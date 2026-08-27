const faqs = {
  account_info: 'To open an account, visit the bank app or branch with valid identity and address documents. Complete KYC before using all services.',
  upi: 'UPI lets you instantly send or receive money using a UPI ID or mobile number. Always verify the recipient before approving a payment.',
  pin: 'You can reset your ATM PIN in the official banking app, internet banking, or a supported ATM. Never share your PIN with anyone.',
  card: 'If your card is lost or stolen, block it immediately in the official app or contact customer support. Do not share your card number, CVV, or OTP.',
  atm: 'ATM withdrawals are subject to your account and ATM network limits. Use secure, well-lit ATMs and cover the keypad when entering your PIN.',
  transfer: 'You can transfer money with UPI, IMPS, NEFT, or RTGS. UPI and IMPS are usually instant; NEFT and RTGS availability depends on bank processing rules.',
  otp: 'An OTP verifies sensitive actions. Never share an OTP—even with someone claiming to be from the bank.',
  statement: 'You can download account statements from the official mobile app or internet banking. Choose the date range you need.',
  kyc: 'KYC verifies your identity and helps keep your account secure. Keep your PAN, identity, and address details up to date.',
  password: 'Reset your password only through the bank’s official app or website. Choose a unique password and never disclose it.',
  transaction_failure: 'If a transaction failed or is pending, first check its status in the official app. Do not retry immediately if money was debited; contact support with the transaction reference if it does not reverse within the bank’s stated timeframe.',
  transaction_limits: 'Transfer and withdrawal limits vary by account, channel, and bank policy. Check the official app or contact customer support for your current limits.',
  interest_rates: 'Interest rates vary by account, loan, card, and applicable terms. Check your bank’s current official rate card before making a decision.',
  general_faq: 'I can help with balances, transactions, spending, UPI, transfers, cards, PINs, statements, KYC, OTPs, and account questions. Try one of the quick questions below.'
};
module.exports = { getFaq: (intent) => faqs[intent] || faqs.general_faq };
