"use strict";
let saveTimer = null;
function status(message) { document.getElementById("status").textContent = message; }
function autosave() { status("Unsaved edits..."); clearTimeout(saveTimer); saveTimer = setTimeout(async () => { try {
    await saveProject();
    status("Saved locally");
}
catch (e) {
    status("Save failed: " + e.message);
} }, 250); }
function showView(view) { for (const id of ["components", "variables", "principles", "assets"]) {
    document.getElementById(id + "View").hidden = id !== view;
} document.querySelectorAll("nav button").forEach(b => { if (b.dataset.view === view)
    b.setAttribute("aria-current", "page");
else
    b.removeAttribute("aria-current"); }); }
async function init() {
    try {
        await initDB();
        const saved = await loadProject();
        project = saved ? validateProject(saved) : freshProject();
        if (!saved)
            await saveProject();
        renderTable();
        renderVariables();
        renderPrinciples();
        showView("components");
        status("Ready - saved locally");
    }
    catch (error) {
        console.error(error);
        status("Startup failed: " + error.message);
        alert("Noxeor startup failed: " + error.message);
        return;
    }
    document.querySelectorAll("nav button").forEach(b => b.addEventListener("click", () => showView(b.dataset.view)));
    for (const [id, fn] of Object.entries({ addRow, addColumn, addVariable, addPrinciple, exportCsv: exportCSV, exportJson: exportJSON })) {
        document.getElementById(id).addEventListener("click", fn);
    }
    // Column management button beside Add Column.
    const remove = document.createElement("button");
    remove.textContent = "Delete column";
    remove.addEventListener("click", chooseDeleteColumn);
    document.getElementById("addColumn").after(remove);
    document.getElementById("importCsv").addEventListener("click", () => document.getElementById("fileCsv").click());
    document.getElementById("importJson").addEventListener("click", () => document.getElementById("fileJson").click());
    document.getElementById("fileCsv").addEventListener("change", async (e) => { const f = e.target.files[0]; if (f)
        try {
            await importCSV(f);
        }
        catch (err) {
            alert(err.message);
        } e.target.value = ""; });
    document.getElementById("fileJson").addEventListener("change", async (e) => { const f = e.target.files[0]; if (f)
        try {
            await importJSON(f);
        }
        catch (err) {
            alert(err.message);
        } e.target.value = ""; });
}
document.addEventListener("DOMContentLoaded", init);

