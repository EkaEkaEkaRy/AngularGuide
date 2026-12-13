export function createTableHtml(data: string[][]): string {
  if (!data || data.length === 0) return '';

  const [headers, ...rows] = data;

  const tableStyle = `width: 100%; border-collapse: collapse; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 14px; line-height: 1.2; color: #24292f; margin: 16px 0;`;
  const thStyle = `border: 1px solid #e5e7eb; padding: 10px 12px; text-align: justify; font-weight: 600; vertical-align: top;`;
  const tdStyle = `border: 1px solid #e5e7eb; padding: 10px 12px; text-align: justify; vertical-align: top;`;
  const groupTdStyle = `${tdStyle} background-color: #f9fafb; font-weight: 500;`;

  // Формируем шапку из data[0]
  const theadHtml = `
    <thead>
      <tr style="background-color: #f3f4f6; border-bottom: 2px solid blue;">
        ${headers.map(h => `<th style="${thStyle}">${h}</th>`).join('')}
      </tr>
    </thead>
  `;

  // Формируем тело таблицы с автоматическим объединением строк
  let tbodyRowsHtml = '';

  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    const isFirstInGroup = i === 0 || row[0] !== rows[i - 1][0];

    let cellsHtml = '';

    if (isFirstInGroup) {
      let spanCount = 1;
      while (i + spanCount < rows.length && rows[i + spanCount][0] === row[0]) {
        spanCount++;
      }
      const rowspanAttr = spanCount > 1 ? ` rowspan="${spanCount}"` : '';
      cellsHtml += `<td${rowspanAttr} style="${groupTdStyle}">${row[0]}</td>`;
    }

    for (let j = 1; j < row.length; j++) {
      cellsHtml += `<td style="${tdStyle}">${row[j]}</td>`;
    }

    tbodyRowsHtml += `<tr>${cellsHtml}</tr>`;
  }

  return `<table style="${tableStyle}">${theadHtml}<tbody>${tbodyRowsHtml}</tbody></table>`;
}
