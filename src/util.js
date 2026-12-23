export const isE164 = (s) => typeof s === 'string' && /^\+[1-9]\d{7,14}$/.test(s);

export function parseLog(csv) {
  const rows = csv.trim().split(/\r?\n/).map((line) =>
    [...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(,|$)/g)].slice(0, line.split('","').length).map((m) => m[1].replace(/^"|"$/g, '').replace(/""/g, '"')));
  const [head, ...data] = rows;
  return data.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])));
}

// Every field is quoted; newlines are flattened so one row stays one line.
export function toCsv(rows) {
  const head = Object.keys(rows[0]);
  const cell = (v) => `"${String(v).replace(/\r?\n/g, ' ').replace(/"/g, '""')}"`;
  return [head, ...rows.map((r) => head.map((h) => r[h]))].map((r) => r.map(cell).join(',')).join('\n') + '\n';
}
