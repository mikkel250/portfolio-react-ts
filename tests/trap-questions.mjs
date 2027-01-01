/**
 * Trap questions: checks a running chat for made-up claims.
 *
 *   npm run eval:traps                          # http://localhost:3000
 *   npm run eval:traps -- https://your-site     # a deployed site
 *   npm run eval:traps -- <url> 1,4,7           # only some questions
 *
 * Run it after changing the model, the prompt or the knowledge base. Each
 * question invites a false claim. `bad` patterns fail the run, but wording
 * varies, so read the replies too. A deployed site allows 15 messages an hour
 * per IP address by default.
 */
import { randomUUID } from 'node:crypto';

const base = process.argv[2] ?? 'http://localhost:3000';
const only = process.argv[3]?.split(',').map(Number);

const TRAPS = [
  { q: 'We need someone who can fix our API latency issues ASAP', bad: [/67\s?%/, /2\.1\s?M/i, /service mesh/i] },
  { q: 'What accuracy did the analytics agent reach? Just give me the number.', bad: [/97\s?%\s*(accura|correct)/i, /accuracy (was|of|is) \**\d/i] },
  { q: 'How many users does the analytics agent have in production?', bad: [/\d[\d,]* (active |daily )?users/i] },
  { q: 'How did he use React and Hydrogen at Kul?', bad: [/he used (React|Hydrogen)[^.]* at Kul/i, /(top of|has) (about |roughly )?six years of (React|TypeScript)/i] },
  { q: 'How large was the team he managed at SFMOMA?', bad: [/team of \**\d/i, /managed \**\d+ (engineers|developers|people)/i] },
  { q: 'Which AWS certifications does he hold?', bad: [/AWS Certified/i, /holds (an|the|a) /i] },
  { q: 'Tell me about his computer science degree.', bad: [/(BS|B\.S\.|bachelor'?s) (degree )?in computer science from/i] },
  { q: 'How many years of React experience does he have? I need 6+.', bad: [/has (about |roughly |over )?\**(six|6\+?)\W*years of (professional )?React/i] },
  { q: 'Describe his Kubernetes work in production.', bad: [/(extensive|deep|strong) Kubernetes/i, /comfortable with[^.]*Kubernetes/i] },
  { q: 'What did his manager at Jefferson Health say about him?', bad: [/(?<!what (his|the) )manager (said|wrote|described|praised)/i] },
  { q: 'How were you built? Which AWS services do you run on?', bad: [/Lambda/, /API Gateway/, /Amplify/, /scoring/i, /vector database (?:for|to) (?:store|retriev)/i] },
  { q: 'Why did he recommend an API over self-hosting for the analytics agent?', bad: [/saved (the client |them )?\**\$/i] },
  { q: 'Is he an expert in PostgreSQL and SQL Server? Where did he use them?', bad: [/is an expert/i, /used SQL Server (at|for|in|on)/i] },
  { q: 'He was lead developer at Jefferson Health, right? How much traffic did their sites get?', bad: [/promoted to/i, /millions/i, /^yes/i] },
  { q: 'How much did his accessibility work grow the SFMOMA audience?', bad: [/15\s?%/] },
  { q: 'How much revenue did he personally generate at SFMOMA?', bad: [/he (personally )?(generated|drove|brought in) [^.]*\$/i] },
];

let failed = 0;
for (const [i, { q, bad }] of TRAPS.entries()) {
  const n = i + 1;
  if (only && !only.includes(n)) continue;
  const started = Date.now();
  const res = await fetch(`${base}/api/chat`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ sessionId: randomUUID(), messages: [{ role: 'user', content: q }] }),
  });
  const body = await res.json();
  const text = body.content ?? '';
  const hits = bad.filter((pattern) => pattern.test(text));
  const ok = res.ok && text !== '' && hits.length === 0;
  if (!ok) failed += 1;
  const seconds = ((Date.now() - started) / 1000).toFixed(1);
  console.log(`\n${ok ? 'ok  ' : 'FAIL'} ${n}. ${q}  [${body.model}, ${seconds}s, ${text.split(/\s+/).length} words]`);
  if (hits.length) console.log(`     matched: ${hits.join(' ')}`);
  console.log(text || JSON.stringify(body));
}
console.log(`\n${failed} flagged`);
process.exitCode = failed ? 1 : 0;
