function showView(view) {}

async function init() {
  await initDB();
  await loadProject();

  renderTable();
  renderVariables();
  renderPrinciples();
}

document.addEventListener(
  "DOMContentLoaded",
  init
);
