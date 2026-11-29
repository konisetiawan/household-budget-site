const palette = ['#14532d', '#b45309', '#477b58', '#d08a36', '#688b71', '#925927', '#91a895', '#cfaa79', '#304e3a', '#ad7650', '#c2b7a6'];
const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const money = value => '$' + Number(value || 0).toLocaleString('en-US', { maximumFractionDigits: 2 });

export function donut(rows) {
  const data = rows.filter(row => Number(row.value) > 0);
  const total = data.reduce((sum, row) => sum + Number(row.value), 0);
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  const arcs = data.map((row, index) => {
    const amount = Number(row.value) / (total || 1) * circumference;
    const arc = `<circle cx="90" cy="90" r="${radius}" fill="none" stroke="${palette[index % palette.length]}" stroke-width="24" stroke-dasharray="${amount} ${circumference - amount}" stroke-dashoffset="${-offset}" transform="rotate(-90 90 90)"><title>${escape(row.name)}: ${money(row.value)}</title></circle>`;
    offset += amount;
    return arc;
  }).join('');
  return `<svg class="donut-chart" viewBox="0 0 180 180" role="img" aria-label="Household spending by category"><circle cx="90" cy="90" r="64" fill="none" stroke="#eee8df" stroke-width="24"/>${arcs}<text x="90" y="86" text-anchor="middle" class="donut-total">${money(total)}</text><text x="90" y="105" text-anchor="middle" class="donut-caption">spent</text></svg>`;
}

export function monthBars(rows) {
  const width = 620;
  const height = 250;
  const top = 18;
  const baseline = 204;
  const max = Math.max(1, ...rows.flatMap(row => [row.income, row.spent]));
  const group = (width - 42) / rows.length;
  const scale = (baseline - top) / max;
  const bars = rows.map((row, index) => {
    const x = 30 + index * group;
    const incomeHeight = row.income * scale;
    const spentHeight = row.spent * scale;
    return `<rect x="${x + 9}" y="${baseline - incomeHeight}" width="19" height="${incomeHeight}" rx="4" fill="#14532d"><title>${escape(row.month)} income ${money(row.income)}</title></rect><rect x="${x + 32}" y="${baseline - spentHeight}" width="19" height="${spentHeight}" rx="4" fill="#d9a35b"><title>${escape(row.month)} spent ${money(row.spent)}</title></rect><text x="${x + group / 2}" y="226" text-anchor="middle" class="axis-label">${escape(row.month)}</text>`;
  }).join('');
  return `<svg class="month-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Income and spending over six months"><line x1="22" y1="${baseline}" x2="${width - 12}" y2="${baseline}" stroke="#ded7ce"/>${bars}</svg>`;
}

export function categoryBars(rows) {
  const width = 660;
  const labelWidth = 130;
  const barWidth = 360;
  const rowHeight = 38;
  const max = Math.max(1, ...rows.map(row => Number(row.value)));
  const bars = rows.map((row, index) => {
    const y = 10 + index * rowHeight;
    const bar = Number(row.value) / max * barWidth;
    return `<text x="0" y="${y + 17}" class="bar-label">${escape(row.name)}</text><rect x="${labelWidth}" y="${y}" width="${barWidth}" height="22" rx="6" fill="#f0ece5"/><rect x="${labelWidth}" y="${y}" width="${bar}" height="22" rx="6" fill="${palette[index % palette.length]}"><title>${escape(row.name)} ${money(row.value)}</title></rect><text x="${labelWidth + barWidth + 12}" y="${y + 17}" class="bar-value">${money(row.value)}</text>`;
  }).join('');
  return `<svg class="category-chart" viewBox="0 0 ${width}  ${Math.max(30, rows.length * rowHeight + 8)}" role="img" aria-label="Spending by category">${bars}</svg>`;
}
