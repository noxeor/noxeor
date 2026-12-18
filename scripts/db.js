"use strict";
const DB_NAME = "NoxeorDB", STORE_NAME = "projects";
let db = null;
function initDB() { return new Promise((resolve, reject) => { const request = indexedDB.open(DB_NAME, 1); request.onupgradeneeded = () => { const database = request.result; if (!database.objectStoreNames.contains(STORE_NAME))
    database.createObjectStore(STORE_NAME); }; request.onsuccess = () => { db = request.result; resolve(); }; request.onerror = () => reject(request.error || Error("IndexedDB unavailable")); request.onblocked = () => reject(Error("Database is blocked by another open tab")); }); }
function loadProject() { return new Promise((resolve, reject) => { const r = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).get("current"); r.onsuccess = () => resolve(r.result || null); r.onerror = () => reject(r.error); }); }
function saveProject() { if (!db || !project)
    return Promise.resolve(); return new Promise((resolve, reject) => { const tx = db.transaction(STORE_NAME, "readwrite"); tx.objectStore(STORE_NAME).put(project, "current"); tx.oncomplete = () => resolve(); tx.onerror = () => reject(tx.error); }); }

