const STORAGE_KEY = "tensile_b2b_quotes";

function getSavedQuotes() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveQuote(entry) {
  const quotes = getSavedQuotes();
  quotes.unshift(entry);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(quotes));
}

function renderSavedQuotes() {
  const list = document.getElementById("saved-quotes-list");
  if (!list) return;
  const quotes = getSavedQuotes();
  if (quotes.length === 0) {
    list.innerHTML =
      "<p>No saved demo quotes yet. Submit a quote above and reload to test persistence.</p>";
    return;
  }
  list.innerHTML = quotes
    .map(
      (q) =>
        `<article style="border:1px solid currentColor;padding:12px;margin-bottom:10px;">
          <strong>${q.id}</strong> — ${q.company} (${q.email})<br />
          <span>Version: ${q.version} | Tier: ${q.tier} | Qty: ${q.quantity} units | Est. Total: $${q.total} USD</span>
        </article>`,
    )
    .join("");
}

function updateLiveEstimate() {
  const estimateEl = document.getElementById("live-estimate");
  const tierEl = document.getElementById("package-tier");
  const qtyEl = document.getElementById("unit-qty");
  if (!estimateEl || !tierEl || !qtyEl) return;

  const unitPrice = Number(tierEl.selectedOptions[0].dataset.price || 28);
  const qty = Number(qtyEl.value);
  if (Number.isNaN(qty) || qty < 25) {
    estimateEl.innerHTML =
      "<strong>Live Estimate:</strong> Enter at least 25 units to calculate total.";
    return;
  }
  const total = (qty * unitPrice).toLocaleString("en-US");
  estimateEl.innerHTML = `<strong>Live Estimate:</strong> $${total} USD (${qty} units &times; $${unitPrice}/unit)`;
}

document.addEventListener("DOMContentLoaded", () => {
  renderSavedQuotes();
  updateLiveEstimate();

  const form = document.getElementById("b2b-quote-form");
  const statusEl = document.getElementById("quote-status");
  const clearBtn = document.getElementById("clear-quotes-btn");
  const tierEl = document.getElementById("package-tier");
  const qtyEl = document.getElementById("unit-qty");

  if (tierEl) tierEl.addEventListener("change", updateLiveEstimate);
  if (qtyEl) qtyEl.addEventListener("input", updateLiveEstimate);

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const company = document.getElementById("company-name").value.trim();
      const email = document.getElementById("work-email").value.trim();
      const qty = Number(qtyEl.value);
      const version = form.dataset.version || "Version A";

      if (!company || !email.includes("@") || Number.isNaN(qty) || qty < 25) {
        if (statusEl) {
          statusEl.textContent =
            "Please enter a company name, valid email, and at least 25 units.";
        }
        return;
      }

      const unitPrice = Number(tierEl.selectedOptions[0].dataset.price || 28);
      const total = qty * unitPrice;
      const id = `B2B-${Math.floor(10000 + Math.random() * 90000)}`;

      saveQuote({
        id,
        company,
        email,
        tier: tierEl.value,
        quantity: qty,
        total,
        version,
      });
      if (statusEl) {
        statusEl.textContent = `Saved demo quote ${id} for ${company} ($${total} USD). Reload page to verify persistence.`;
      }
      renderSavedQuotes();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      if (statusEl)
        statusEl.textContent =
          "Cleared saved demo quotes from browser storage.";
      renderSavedQuotes();
    });
  }
});
