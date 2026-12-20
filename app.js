
// AMU'USFA TRADING V2
// Trading Plans, Risk Calculator and Journal

const $ = (id) => document.getElementById(id);

const readData = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
};

let plans = readData("amuusfa_plans");
let journal = readData("amuusfa_journal");

const saveData = () => {
  localStorage.setItem("amuusfa_plans", JSON.stringify(plans));
  localStorage.setItem("amuusfa_journal", JSON.stringify(journal));
};

const escapeHTML = (value) =>
  String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);

// MOBILE MENU
$("menuBtn")?.addEventListener("click", () => {
  $("sidebar")?.classList.toggle("open");
});

document.querySelectorAll("#sidebar a").forEach((link) => {
  link.addEventListener("click", () => {
    $("sidebar")?.classList.remove("open");
  });
});

// TRADING PLANS
function renderPlans() {
  $("planCount").textContent = plans.length;

  $("plansList").innerHTML = plans.length
    ? plans.map((plan) => `
      <div class="plan-card">
        <h3>${escapeHTML(plan.symbol)} — ${escapeHTML(plan.direction)}</h3>
        <p>Entry: ${escapeHTML(plan.entry)}</p>
        <p>Stop Loss: ${escapeHTML(plan.stop)}</p>
        <p>Take Profit: ${escapeHTML(plan.target)}</p>
        <p>Strategy: ${escapeHTML(plan.strategy || "Not specified")}</p>
        <small>${escapeHTML(plan.date)}</small>
        <br>
        <button class="delete-btn" data-delete-plan="${plan.id}">
          Delete Plan
        </button>
      </div>
    `).join("")
    : "<p>No trading plans saved yet.</p>";
}

$("planForm")?.addEventListener("submit", (event) => {
  event.preventDefault();

  const symbol = $("symbol").value;
  const direction = $("direction").value;
  const entry = Number($("entry").value);
  const stop = Number($("stop").value);
  const target = Number($("target").value);
  const strategy = $("strategy").value.trim();

  if (![entry, stop, target].every(Number.isFinite) ||
      entry <= 0 || stop <= 0 || target <= 0) {
    alert("Enter valid positive prices.");
    return;
  }

  const valid = direction === "BUY"
    ? stop < entry && target > entry
    : target < entry && stop > entry;

  if (!valid) {
    alert("Your Stop Loss and Take Profit do not match the trade direction.");
    return;
  }

  plans.unshift({
    id: Date.now(),
    symbol,
    direction,
    entry,
    stop,
    target,
    strategy,
    date: new Date().toLocaleString()
  });

  saveData();
  renderPlans();
  event.target.reset();
  alert("Trading plan saved successfully!");
});

// DELETE PLAN
$("plansList")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-delete-plan]");
  if (!button) return;

  const id = Number(button.dataset.deletePlan);
  plans = plans.filter((plan) => plan.id !== id);
  saveData();
  renderPlans();
});

// RISK CALCULATOR
$("calcForm")?.addEventListener("submit", (event) => {
  event.preventDefault();

  const balance = Number($("balance").value);
  const riskPercent = Number($("riskPercent").value);
  const slDistance = Number($("slDistance").value);
  const unitValue = Number($("unitValue").value);

  if (
    ![balance, riskPercent, slDistance, unitValue].every(Number.isFinite) ||
    balance <= 0 ||
    riskPercent <= 0 ||
    riskPercent > 100 ||
    slDistance <= 0 ||
    unitValue <= 0
  ) {
    alert("Please enter valid positive numbers. Risk must not exceed 100%.");
    return;
  }

  const riskMoney = balance * (riskPercent / 100);
  const lotSize = riskMoney / (slDistance * unitValue);

  $("calcResult").innerHTML = `
    <h3>CALCULATION RESULT</h3>
    <p>Account Balance: $${balance.toFixed(2)}</p>
    <p>Risk: ${riskPercent}%</p>
    <p>Maximum Planned Risk: $${riskMoney.toFixed(2)}</p>
    <p>Stop Loss Distance: ${slDistance}</p>
    <h2>Estimated Lot Size: ${lotSize.toFixed(3)}</h2>
    <small>Confirm volume step, tick value, commission and slippage with your broker.</small>
  `;
});

// TRADING JOURNAL
function renderJournal() {
  $("journalCount").textContent = journal.length;

  $("journalList").innerHTML = journal.length
    ? journal.map((item) => `
      <div class="journal-card">
        <h3>${escapeHTML(item.market)}</h3>
        <p>Result: $${Number(item.result).toFixed(2)}</p>
        <p>Lesson: ${escapeHTML(item.notes || "No notes")}</p>
        <small>${escapeHTML(item.date)}</small>
        <br>
        <button class="delete-btn" data-delete-journal="${item.id}">
          Delete Entry
        </button>
      </div>
    `).join("")
    : "<p>No journal entries saved yet.</p>";
}

$("journalForm")?.addEventListener("submit", (event) => {
  event.preventDefault();

  const market = $("journalMarket").value.trim();
  const result = Number($("journalResult").value);
  const notes = $("journalNotes").value.trim();

  if (!market || !Number.isFinite(result)) {
    alert("Please enter a valid market and trade result.");
    return;
  }

  journal.unshift({
    id: Date.now(),
    market,
    result,
    notes,
    date: new Date().toLocaleString()
  });

  saveData();
  renderJournal();
  event.target.reset();
  alert("Journal entry saved!");
});

// DELETE JOURNAL ENTRY
$("journalList")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-delete-journal]");
  if (!button) return;

  const id = Number(button.dataset.deleteJournal);
  journal = journal.filter((item) => item.id !== id);
  saveData();
  renderJournal();
});

// HAUSA / ENGLISH TOGGLE
let language = "EN";

$("languageBtn")?.addEventListener("click", () => {
  language = language === "EN" ? "HA" : "EN";

  $("languageBtn").textContent =
    language === "EN" ? "Hausa / English" : "English / Hausa";

  alert(language === "HA"
    ? "An zaɓi Hausa. Za mu ƙara cikakken fassarar Hausa a gaba."
    : "English selected.");
});

// INITIALIZE APP
renderPlans();
renderJournal();

console.log("AMU'USFA TRADING V2 is ready.");
