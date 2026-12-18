"use strict";
function renderPrinciples() { const container = document.getElementById("principlesContainer"); container.replaceChildren(); project.designPrinciples.forEach((p, i) => { const div = document.createElement("div"); div.className = "entry"; const category = document.createElement("select"); for (const option of ["Hard Constraint", "Goal", "Guideline"]) {
    const el = document.createElement("option");
    el.value = option;
    el.textContent = option;
    category.append(el);
} category.value = p.category || "Guideline"; category.addEventListener("change", () => { p.category = category.value; autosave(); }); const text = document.createElement("input"); text.value = p.text || ""; text.setAttribute("aria-label", "Design principle"); text.addEventListener("input", () => { p.text = text.value; autosave(); }); const del = document.createElement("button"); del.textContent = "Delete"; del.className = "danger"; del.addEventListener("click", () => { project.designPrinciples.splice(i, 1); renderPrinciples(); autosave(); }); div.append(category, text, del); container.append(div); }); }
function addPrinciple() { project.designPrinciples.push({ category: "Guideline", text: "" }); renderPrinciples(); autosave(); }

