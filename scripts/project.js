"use strict";
const DEFAULT_PROJECT = { metadata: { projectName: "Starter Demo", version: "0.1.0-alpha" }, columns: ["ID", "Name", "Type", "Quantity", "Cost", "Power"], components: [{ ID: "C001", Name: "Fireball", Type: "Card", Quantity: "1", Cost: "3", Power: "5" }, { ID: "C002", Name: "Knight", Type: "Unit", Quantity: "1", Cost: "2", Power: "3" }, { ID: "T001", Name: "Poison", Type: "Token", Quantity: "10", Cost: "", Power: "" }], variables: [{ name: "ActionsPerRound", value: "3" }], designPrinciples: [{ category: "Hard Constraint", text: "No Memory Mechanics" }, { category: "Goal", text: "Position Matters" }], assets: [], templates: [], layouts: [] };
let project = null;
function freshProject() { return JSON.parse(JSON.stringify(DEFAULT_PROJECT)); }
function validateProject(data) { if (!data || typeof data !== "object" || !Array.isArray(data.columns) || !Array.isArray(data.components) || !Array.isArray(data.variables) || !Array.isArray(data.designPrinciples))
    throw Error("Invalid Noxeor project format"); if (!data.columns.every(x => typeof x === "string"))
    throw Error("Invalid column names"); return { metadata: data.metadata || {}, columns: data.columns, components: data.components, variables: data.variables, designPrinciples: data.designPrinciples, assets: data.assets || [], templates: data.templates || [], layouts: data.layouts || [] }; }

