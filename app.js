const rates = { Plastic: 10, Glass: 8, Paper: 5, Metal: 12, "E-waste": 15 };
const STORAGE_KEY = "ecoloop_recycling_entries";

function getEntries() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }
  catch { return []; }
}
function saveEntries(entries) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}
function render() {
  const entries = getEntries();
  const points = entries.reduce((sum, item) => sum + item.points, 0);
  const weight = entries.reduce((sum, item) => sum + item.weight, 0);
  document.getElementById("totalPoints").textContent = points;
  document.getElementById("totalWeight").textContent = weight.toFixed(2) + " kg";
  document.getElementById("entryCount").textContent = entries.length;

  const table = document.getElementById("activityTable");
  const empty = document.getElementById("emptyMessage");
  const rows = document.getElementById("activityRows");
  rows.replaceChildren();
  table.hidden = entries.length === 0;
  empty.hidden = entries.length !== 0;

  entries.slice().reverse().slice(0, 8).forEach(item => {
    const row = document.createElement("tr");
    [item.material, item.weight.toFixed(2) + " kg", item.points, item.date].forEach(value => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });
    rows.appendChild(row);
  });
}

document.getElementById("recyclingForm").addEventListener("submit", event => {
  event.preventDefault();
  const material = document.getElementById("material").value;
  const weight = Number(document.getElementById("weight").value);
  const notes = document.getElementById("notes").value.trim();
  const message = document.getElementById("formMessage");

  if (!rates[material] || !Number.isFinite(weight) || weight <= 0 || weight > 1000) {
    message.textContent = "Choose a material and enter a weight above 0 and no more than 1,000 kg.";
    message.hidden = false;
    return;
  }
  const points = Math.round(weight * rates[material]);
  const entries = getEntries();
  entries.push({ material, weight, points, notes, date: new Date().toLocaleDateString() });
  saveEntries(entries);
  event.target.reset();
  message.textContent = "Your recycling entry has been saved on this device.";
  message.hidden = false;
  render();
});

render();
