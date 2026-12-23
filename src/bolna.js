export async function bolna(path, { method = 'GET', body } = {}) {
  const res = await fetch(`https://api.bolna.ai${path}`, {
    method,
    headers: { Authorization: `Bearer ${process.env.BOLNA_API_KEY}`, 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(20000),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Bolna ${res.status}: ${text.slice(0, 500)}`);
  return JSON.parse(text);
}
