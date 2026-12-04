"use strict";

(() => {
  const form = document.querySelector("#product-form");
  if (!form) return;

  const sizeError = document.querySelector("#size-error");
  const bagCount = document.querySelector("#bag-count");
  const bagStatus = document.querySelector("#bag-status");
  const bagItems = document.querySelector("#bag-items");
  const clearBag = document.querySelector("#clear-bag");
  const orderHistoryList = document.querySelector("#order-history");
  const sizes = ["S", "M", "L", "XL"];
  const priceUsd = 42;
  const storageKey = "tensile_ab_orders_v1";

  const bag = [];

  const loadOrders = () => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  const saveOrders = (orders) => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(orders));
    } catch {
      // Ignore storage quota or private-mode restrictions
    }
  };

  let orders = loadOrders();

  const createOrderRef = () => {
    const stamp = Date.now().toString(36).toUpperCase().slice(-5);
    const rand = Math.floor(100 + Math.random() * 900);
    return `TNS-${stamp}-${rand}`;
  };

  const renderOrderHistory = () => {
    if (!orderHistoryList) return;
    orderHistoryList.replaceChildren();

    if (orders.length === 0) {
      const empty = document.createElement("li");
      empty.textContent = "No saved demo orders yet.";
      orderHistoryList.append(empty);
      return;
    }

    orders.forEach((order) => {
      const item = document.createElement("li");
      item.textContent = `Ref ${order.ref} · ${order.buyer} · Size ${order.size} · Qty ${order.quantity} · Total $${order.totalUsd} USD`;
      orderHistoryList.append(item);
    });
  };

  const renderBag = () => {
    if (bagCount) {
      bagCount.textContent = String(bag.length);
    }
    if (clearBag) {
      clearBag.disabled = bag.length === 0 && orders.length === 0;
    }
    if (bagItems) {
      bagItems.replaceChildren();
      sizes.forEach((size) => {
        const quantity = bag.filter((item) => item === size).length;
        if (!quantity) return;
        const item = document.createElement("li");
        item.textContent = `TENSILE Heavyweight Tee · Size ${size} · Quantity ${quantity}`;
        bagItems.append(item);
      });
    }
    renderOrderHistory();
  };

  if (orders.length > 0 && bagStatus) {
    const latest = orders[0];
    bagStatus.textContent = `Order history restored (${orders.length} saved). Latest: Ref ${latest.ref} · Size ${latest.size} · Total $${latest.totalUsd} USD.`;
  }

  renderBag();

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const selected = form.querySelector('input[name="size"]:checked');
    if (!selected || !sizes.includes(selected.value)) {
      if (sizeError) sizeError.hidden = false;
      form.querySelectorAll('input[name="size"]').forEach((input) => {
        input.setAttribute("aria-invalid", "true");
      });
      const firstSize = form.querySelector('input[name="size"]');
      if (firstSize) firstSize.focus();
      return;
    }

    if (sizeError) sizeError.hidden = true;
    form.querySelectorAll('input[name="size"]').forEach((input) => {
      input.removeAttribute("aria-invalid");
    });

    bag.push(selected.value);

    const order = {
      ref: createOrderRef(),
      buyer: "Alex Demo (Fake Order)",
      size: selected.value,
      quantity: 1,
      totalUsd: priceUsd,
      createdAt: new Date().toISOString(),
    };

    orders = [order, ...orders];
    saveOrders(orders);
    renderBag();

    const itemWord = bag.length === 1 ? "item" : "items";
    if (bagStatus) {
      bagStatus.textContent = `Demo order saved — Ref ${order.ref} · Size ${order.size} · Total $${order.totalUsd} USD. Bag has ${bag.length} ${itemWord}. Reload the page to verify it stays in Order History.`;
    }
  });

  form.addEventListener("change", () => {
    if (sizeError) sizeError.hidden = true;
    form.querySelectorAll('input[name="size"]').forEach((input) => {
      input.removeAttribute("aria-invalid");
    });
  });

  if (clearBag) {
    clearBag.addEventListener("click", () => {
      bag.length = 0;
      orders = [];
      saveOrders(orders);
      renderBag();
      if (bagStatus) {
        bagStatus.textContent =
          "Your demo bag and saved order history are cleared. Choose a size to try it again.";
      }
      const checked = form.querySelector('input[name="size"]:checked');
      if (checked) checked.focus();
    });
  }
})();
