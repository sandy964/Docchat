import config from '../config.js';
const { key, baseUrl, model } = config.llm;
export async function ask(system, content) {
  const res = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST', signal: AbortSignal.timeout(180_000),
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify({ model, max_tokens: 2000, temperature: 0,
      ...(model.includes('gpt-oss') && { reasoning_effort: 'low' }),
      messages: [{ role: 'system', content: system }, { role: 'user', content }] }),
  });
  if (!res.ok) throw Object.assign(new Error('model request failed'), { status: res.status });
  return (await res.json()).choices[0].message.content ?? '';
}
