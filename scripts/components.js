"use strict";
function renderTable() { const table = document.getElementById("dataTable"); table.replaceChildren(); const head = document.createElement("thead"), hr = document.createElement("tr"); for (const col of project.columns) {
    const th = document.createElement("th");
    th.textContent = col;
    hr.append(th);
} const act = document.createElement("th"); act.textContent = "Actions"; hr.append(act); head.append(hr); table.append(head); const body = document.createElement("tbody"); project.components.forEach((row, i) => { const tr = document.createElement("tr"); project.columns.forEach(col => { const td = document.createElement("td"), input = document.createElement("input"); input.setAttribute("aria-label", `${col} row ${i + 1}`); input.value = String(row[col] ?? ""); input.addEventListener("input", () => { project.components[i][col] = input.value; autosave(); }); td.append(input); tr.append(td); }); const td = document.createElement("td"); const dup = document.createElement("button"); dup.textContent = "Duplicate"; dup.addEventListener("click", () => { const copy = { ...project.components[i] }; copy.ID = uniqueId(); project.components.splice(i + 1, 0, copy); renderTable(); autosave(); }); const del = document.createElement("button"); del.textContent = "Delete"; del.className = "danger"; del.addEventListener("click", () => { project.components.splice(i, 1); renderTable(); autosave(); }); td.append(dup, del); tr.append(td); body.append(tr); }); table.append(body); }
function uniqueId() { return "C" + Math.random().toString(36).slice(2, 9).toUpperCase(); }
function addRow() { const row = {}; project.columns.forEach(c => row[c] = ""); if (project.columns.includes("ID"))
    row.ID = uniqueId(); project.components.push(row); renderTable(); autosave(); }
function addColumn() { const name = prompt("New column name"); if (name === null)
    return; const col = name.trim(); if (!col || project.columns.includes(col)) {
    alert("Enter a unique column name.");
    return;
} project.columns.push(col); project.components.forEach(row => row[col] = ""); renderTable(); autosave(); }
function deleteColumn(col) { if (col === "ID") {
    alert("ID cannot be removed.");
    return;
} project.columns = project.columns.filter(c => c !== col); project.components.forEach(row => delete row[col]); renderTable(); autosave(); }
// Delete columns via the dedicated prompt, reachable from the column toolbar.
function chooseDeleteColumn() { const col = prompt("Column to delete (ID is protected): " + project.columns.filter(c => c !== "ID").join(", ")); if (col === null)
    return; if (!project.columns.includes(col)) {
    alert("Column not found.");
    return;
} if (confirm("Delete column " + col + " and its data?"))
    deleteColumn(col); }

