// Local matching keeps this demo fully functional without an AI key.
// When GROQ_API_KEY is configured, Groq classifies natural-language questions first.
const allowedIntents = new Set([
  'balance', 'transactions', 'credit_summary', 'debit_summary', 'transaction_search',
  'account_info', 'upi', 'pin', 'card', 'atm', 'transfer', 'otp', 'statement',
  'kyc', 'password', 'transaction_failure', 'transaction_limits', 'interest_rates', 'general_faq'
]);
const rules = [
  ['balance', /balance|money.*have|how much.*have|funds?/],
  ['transactions', /recent|latest|transaction history|show.*transactions?/],
  ['debit_summary', /spent|spend|debit.*summary|outgoing/],
  ['credit_summary', /credit.*summary|income|received|earned/],
  ['transaction_search', /search|find|paid.*(?:at|to)|transaction.*(?:for|at)/],
  ['upi', /upi/], ['pin', /pin|atm.*code/], ['card', /card|lost|stolen|debit card|credit card/],
  ['atm', /atm|withdraw/], ['transfer', /transfer|neft|rtgs|imps/],
  ['otp', /otp/], ['statement', /statement/], ['kyc', /kyc|know your customer/],
  ['password', /password|login/], ['transaction_failure', /failed|failure|declined|pending/],
  ['transaction_limits', /limit|maximum|per day/], ['interest_rates', /interest rate|interest/],
  ['account_info', /account.*open|open.*account/]
];

function detectIntentLocally(message) {
  const text = message.toLowerCase();
  const match = rules.find(([, pattern]) => pattern.test(text));
  return match ? match[0] : 'general_faq';
}

async function detectIntent(message) {
  if (!process.env.GROQ_API_KEY) return detectIntentLocally(message);

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.GROQ_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
        temperature: 0,
        max_completion_tokens: 40,
        messages: [
          {
            role: 'system',
            content: `Classify the banking message into exactly one intent. Return ONLY JSON in this form: {"intent":"..."}. Valid intents: ${[...allowedIntents].join(', ')}. Do not answer the user or request sensitive information.`
          },
          { role: 'user', content: message }
        ]
      })
    });
    if (!response.ok) throw new Error(`Groq returned HTTP ${response.status}`);
    const completion = await response.json();
    const raw = completion.choices[0]?.message?.content?.trim().replace(/^```json\s*|\s*```$/g, '');
    const intent = JSON.parse(raw).intent;
    return allowedIntents.has(intent) ? intent : detectIntentLocally(message);
  } catch (error) {
    // AI availability must not prevent the demo's safe, deterministic fallback.
    console.warn(`Groq intent classification unavailable: ${error.message}`);
    return detectIntentLocally(message);
  }
}

module.exports = { detectIntent, detectIntentLocally };
