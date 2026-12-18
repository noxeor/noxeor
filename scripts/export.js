"use strict";
function download(name, content, type) { const url = URL.createObjectURL(new Blob([content], { type })); const a = document.createElement('a'); a.href = url; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 3000); }
function exportJSON() { download('noxeor-project.json', JSON.stringify(project, null, 2), 'application/json'); }
function csvEscape(v) { const s = String(v ?? ''); return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }
function exportCSV() { const lines = [project.columns.map(csvEscape).join(','), ...project.components.map(row => project.columns.map(c => csvEscape(row[c])).join(','))]; download('noxeor-components.csv', lines.join('\r\n'), 'text/csv;charset=utf-8'); }
function parseCSV(text) { const rows = []; let row = [], field = '', quoted = false; for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
        if (ch === '"' && text[i + 1] === '"') {
            field += '"';
            i++;
        }
        else if (ch === '"')
            quoted = false;
        else
            field += ch;
    }
    else if (ch === '"')
        quoted = true;
    else if (ch === ',') {
        row.push(field);
        field = '';
    }
    else if (ch === '\n' || ch === '\r') {
        if (ch === '\r' && text[i + 1] === '\n')
            i++;
        row.push(field);
        if (row.some(x => x !== ''))
            rows.push(row);
        row = [];
        field = '';
    }
    else
        field += ch;
} if (quoted)
    throw Error('Unclosed quoted CSV field'); row.push(field); if (row.some(x => x !== ''))
    rows.push(row); return rows; }
async function importCSV(file) { const parsed = parseCSV(await file.text()); if (!parsed.length)
    throw Error('CSV is empty'); const headers = parsed.shift().map((x, i) => i === 0 ? x.replace(/^\uFEFF/, '') : x); if (headers.some(c => !c) || new Set(headers).size !== headers.length)
    throw Error('CSV needs unique nonempty headers'); if (!confirm('Replace the current component table with imported CSV?'))
    return; project.columns = headers; project.components = parsed.map(cells => Object.fromEntries(headers.map((h, i) => [h, cells[i] ?? '']))); renderTable(); autosave(); }
async function importJSON(file) { const incoming = validateProject(JSON.parse(await file.text())); if (!confirm('Replace the current project with this backup?'))
    return; project = incoming; renderTable(); renderVariables(); renderPrinciples(); autosave(); }

