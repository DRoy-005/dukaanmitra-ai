
/* DukaanMitra AI - Udhaar Khata */
(() => {
  "use strict";

  // Preserve existing shop data and migrate older records safely.
  db.customers ||= [];
  db.ledger ||= [];
  db.sales ||= [];

  if (!localStorage.getItem(STORE_KEY)) save();
  else save();

  let selectedCustomerId = null;

  const balance = (customerId) =>
    db.ledger
      .filter(x => x.customerId === customerId)
      .reduce((total, x) =>
        total + (x.type === "credit" ? Number(x.amount) : -Number(x.amount)), 0);

  const outstanding = () =>
    db.customers.reduce((total, c) => total + balance(c.id), 0);

  const paymentLabel = method =>
    method === "credit" ? "Udhaar" :
      method === "upi" ? "UPI" : "Cash";

  function renderUdhaar() {
    const customers = db.customers;
    const query = ($("udhaarSearch")?.value || "").toLowerCase();

    $("udhaarOutstanding").textContent = money(outstanding());
    $("udhaarCustomerCount").textContent =
      customers.filter(c => balance(c.id) > 0).length;

    const rows = customers.filter(c =>
      c.name.toLowerCase().includes(query) ||
      (c.phone || "").includes(query)
    );

    $("udhaarEmpty").classList.toggle("hidden", rows.length !== 0);

    $("udhaarCustomersBody").innerHTML = rows.map(c => {
      const due = balance(c.id);

      const phone = (c.phone || "").replace(/\D/g, "");
      const whatsappPhone = phone.length === 10 ? "91" + phone : phone;

      const message = `Namaste ${c.name}! Your outstanding Udhaar balance is ${money(due)}. Kindly clear your pending amount at your convenience. Thank you!`;

      const whatsappButton =
        due > 0 && whatsappPhone.length >= 11 && whatsappPhone.length <= 15
          ? `<a class="row-action"
           href="https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}"
           target="_blank"
           rel="noopener noreferrer">WhatsApp reminder</a>`
          : "";

      return `<tr>
        <td><strong>${escapeHtml(c.name)}</strong></td>
        <td>${escapeHtml(c.phone || "—")}</td>
        <td><strong>${money(due)}</strong></td>
        <td>
          <div class="row-actions">
            <button class="row-action" data-history="${c.id}">History</button>
            <button class="row-action" data-repay="${c.id}"
              ${due <= 0 ? "disabled" : ""}>Receive payment</button>
            ${whatsappButton}
          </div>
        </td>
      </tr>`;
    }).join("");

    if (selectedCustomerId) renderHistory(selectedCustomerId);
  }

  function renderHistory(customerId) {
    const customer = db.customers.find(c => c.id === customerId);
    if (!customer) return;

    selectedCustomerId = customerId;

    // Enable PDF download after a customer is selected.
    $("downloadUdhaarPdf").disabled = false;

    const entries = db.ledger
      .filter(x => x.customerId === customerId)
      .sort((a, b) => new Date(b.date) - new Date(a.date));

    $("udhaarHistoryTitle").textContent =
      `${customer.name} — ${money(balance(customerId))} due`;

    $("udhaarHistoryHint").textContent =
      `${customer.phone || "No phone number"} · Transaction history`;

    $("udhaarHistoryBody").innerHTML = entries.length
      ? entries.map(x => `
        <tr>
          <td>${dateTime(x.date)}</td>
          <td>
            <span class="status-pill ${x.type === "credit" ? "low" : "healthy"}">
              ${x.type === "credit" ? "Credit sale" : "Repayment"}
            </span>
          </td>
          <td>${escapeHtml(x.details || (x.type === "credit" ? "Purchase on credit" : "Payment received"))}
            ${x.method ? `<small>${paymentLabel(x.method)}</small>` : ""}
          </td>
          <td><strong>${x.type === "credit" ? "+" : "−"}${money(x.amount)}</strong></td>
        </tr>
      `).join("")
      : `<tr><td colspan="4">No transactions yet.</td></tr>`;
  }

  // Generate a printable customer Udhaar statement.
  function downloadUdhaarStatement() {
    if (!selectedCustomerId) {
      return toast("Select a customer first.");
    }

    const customer = db.customers.find(
      c => c.id === selectedCustomerId
    );

    if (!customer) return;

    const entries = db.ledger
      .filter(x => x.customerId === selectedCustomerId)
      .sort((a, b) => new Date(a.date) - new Date(b.date));

    const due = balance(selectedCustomerId);

    const escape = value =>
      String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      })[char]);

    const rows = entries.map(x => `
      <tr>
        <td>${escape(dateTime(x.date))}</td>
        <td>${x.type === "credit" ? "Credit sale" : "Repayment"}</td>
        <td>${escape(x.details || "Transaction")}</td>
        <td class="amount ${x.type === "credit" ? "credit" : "payment"}">
          ${x.type === "credit" ? "+" : "−"}${escape(money(x.amount))}
        </td>
      </tr>
    `).join("");

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      return toast("Allow pop-ups to download the statement.");
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>Udhaar Statement - ${escape(customer.name)}</title>

        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 40px;
            color: #222;
          }

          h1 {
            color: #176b45;
            margin-bottom: 5px;
          }

          h2 {
            margin-top: 30px;
          }

          .subtitle {
            color: #666;
          }

          .summary {
            background: #f1f7f3;
            padding: 18px;
            margin: 25px 0;
            border-radius: 8px;
          }

          .balance {
            font-size: 25px;
            font-weight: bold;
            color: #176b45;
          }

          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
          }

          th, td {
            padding: 12px 8px;
            border-bottom: 1px solid #ddd;
            text-align: left;
            font-size: 13px;
          }

          th {
            background: #f3f5f4;
          }

          .amount {
            font-weight: bold;
          }

          .credit {
            color: #b45309;
          }

          .payment {
            color: #15803d;
          }

          .footer {
            margin-top: 35px;
            color: #777;
            font-size: 12px;
          }

          @media print {
            body {
              margin: 15mm;
            }
          }
        </style>
      </head>

      <body>
        <h1>DukaanMitra</h1>
        <p class="subtitle">Customer Udhaar Statement</p>

        <div class="summary">
          <h2>${escape(customer.name)}</h2>
          <p>Phone: ${escape(customer.phone || "Not provided")}</p>
          <p>Statement date: ${escape(new Date().toLocaleDateString("en-IN"))}</p>
          <p>Outstanding balance</p>
          <div class="balance">${escape(money(due))}</div>
        </div>

        <h2>Transaction History</h2>

        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Type</th>
              <th>Details</th>
              <th>Amount</th>
            </tr>
          </thead>

          <tbody>
            ${rows || '<tr><td colspan="4">No transactions found.</td></tr>'}
          </tbody>
        </table>

        <div class="footer">
          Generated by DukaanMitra AI.
          This statement reflects transactions recorded in the application.
        </div>

        <script>
          window.onload = () => {
            window.print();
          };
        <\/script>
      </body>
      </html>
    `);

    printWindow.document.close();
  }

  function populateCustomers() {
    $("saleCustomer").innerHTML = db.customers.length
      ? db.customers.map(c =>
        `<option value="${c.id}">${escapeHtml(c.name)} — ${money(balance(c.id))} due</option>`
      ).join("")
      : '<option value="">No customers registered</option>';
  }

  function openRepayment(customerId) {
    const c = db.customers.find(x => x.id === customerId);
    if (!c) return;

    const due = balance(customerId);
    if (due <= 0) return toast("This customer has no outstanding balance.");

    $("repaymentCustomerId").value = customerId;
    $("repaymentCustomerLabel").textContent =
      `${c.name} · Outstanding: ${money(due)}`;
    $("repaymentAmount").value = due;
    $("repaymentAmount").max = due;

    openModal("repaymentModal");
  }

  // Register a customer.
  $("customerForm").addEventListener("submit", e => {
    e.preventDefault();

    const name = $("customerName").value.trim();
    const phone = $("customerPhone").value.trim();

    if (!name) return toast("Enter a customer name.");

    if (phone && !/^[+0-9\s-]{7,15}$/.test(phone))
      return toast("Enter a valid phone number.");

    const duplicate = phone &&
      db.customers.some(c => c.phone === phone);

    if (duplicate)
      return toast("A customer with this phone number already exists.");

    db.customers.push({
      id: uid(),
      name,
      phone,
      createdAt: new Date().toISOString()
    });

    save();
    $("customerForm").reset();
    closeModal("customerModal");
    renderUdhaar();
    toast("Customer added successfully!");
  });

  // Record a repayment.
  $("repaymentForm").addEventListener("submit", e => {
    e.preventDefault();

    const customerId = $("repaymentCustomerId").value;
    const amount = Number($("repaymentAmount").value);
    const method = $("repaymentMethod").value;
    const due = balance(customerId);

    if (!Number.isFinite(amount) || amount <= 0)
      return toast("Enter a valid payment amount.");

    if (amount > due + 0.001)
      return toast(`Maximum outstanding amount is ${money(due)}.`);

    db.ledger.push({
      id: uid(),
      customerId,
      type: "payment",
      amount,
      method,
      details: "Payment received",
      date: new Date().toISOString()
    });

    save();
    closeModal("repaymentModal");
    render();
    renderUdhaar();
    toast("Repayment recorded successfully!");
  });

  // Capture the sale before the original handler to avoid duplicate sales.
  $("saleForm").addEventListener("submit", e => {
    e.preventDefault();
    e.stopImmediatePropagation();

    const product = db.products.find(
      p => p.id === $("saleProduct").value
    );

    const qty = Number($("saleQty").value);
    const price = Number($("salePrice").value);
    const method = $("salePaymentMethod").value;
    const customerId = $("saleCustomer").value;

    if (!product)
      return toast("Add available stock before recording a sale.");

    if (!Number.isInteger(qty) || qty < 1 || qty > product.qty)
      return toast(`Only ${product.qty} units are available.`);

    if (!Number.isFinite(price) || price < 0)
      return toast("Enter a valid selling price.");

    if (!["cash", "upi", "credit"].includes(method))
      return toast("Select a valid payment method.");

    let customer = null;

    if (method === "credit") {
      customer = db.customers.find(c => c.id === customerId);

      if (!customer)
        return toast("Add or select a customer for Udhaar.");
    }

    const total = qty * price;
    const profit = qty * (price - product.buy);
    const date = new Date().toISOString();
    const saleId = uid();

    db.sales.push({
      id: saleId,
      productId: product.id,
      product: product.name,
      qty,
      price,
      buy: product.buy,
      total,
      profit,
      date,
      paymentMethod: method,
      customerId: customer?.id || null
    });

    product.qty -= qty;

    if (method === "credit") {
      db.ledger.push({
        id: uid(),
        customerId: customer.id,
        type: "credit",
        amount: total,
        saleId,
        details: `${qty} × ${product.name}`,
        date
      });
    }

    save();
    render();
    renderUdhaar();
    closeModal("saleModal");
    toast(method === "credit"
      ? `Udhaar of ${money(total)} recorded for ${customer.name}.`
      : `${paymentLabel(method)} sale recorded successfully!`);
  }, true);

  // Payment method controls customer selection.
  $("salePaymentMethod").addEventListener("change", () => {
    const isCredit = $("salePaymentMethod").value === "credit";
    $("saleCustomerWrap").classList.toggle("hidden", !isCredit);

    if (isCredit) populateCustomers();
  });

  // Ensure the customer list is fresh when opening a sale.
  document.addEventListener("click", e => {
    if (e.target.closest("[data-open-sale]")) {
      $("salePaymentMethod").value = "cash";
      $("saleCustomerWrap").classList.add("hidden");
      populateCustomers();
    }

    if (e.target.closest("[data-add-customer]")) {
      $("customerForm").reset();
      openModal("customerModal");
      $("customerName").focus();
    }

    const historyButton = e.target.closest("[data-history]");
    if (historyButton) renderHistory(historyButton.dataset.history);

    const repayButton = e.target.closest("[data-repay]");
    if (repayButton) openRepayment(repayButton.dataset.repay);

    // Download the selected customer's statement.
    if (e.target.closest("#downloadUdhaarPdf")) {
      downloadUdhaarStatement();
    }
  });

  $("udhaarSearch").addEventListener("input", renderUdhaar);

  // Extend the existing navigation and rendering functions.
  const previousRender = render;
  render = function () {
    previousRender();
    renderUdhaar();
  };

  const previousShowPage = showPage;
  showPage = function (name) {
    previousShowPage(name);
    if (name === "udhaar") {
      $("breadcrumbTitle").textContent = "Udhaar Khata";
      renderUdhaar();
    }
  };

  renderUdhaar();
})();

// DukaanMitra cash collection dashboard patch
const previousDashboardRender = renderOverview;

renderOverview = function () {
  previousDashboardRender();

  const today = todayKey();

  const collectedSales = db.sales
    .filter(s => s.date.slice(0, 10) === today && s.paymentMethod !== "credit")
    .reduce((sum, s) => sum + Number(s.total || 0), 0);

  const repaymentsToday = (db.ledger || [])
    .filter(x => x.type === "payment" && x.date.slice(0, 10) === today)
    .reduce((sum, x) => sum + Number(x.amount || 0), 0);

  const totalOutstanding = (db.ledger || [])
    .reduce((sum, x) =>
      sum + (x.type === "credit" ? Number(x.amount || 0) : -Number(x.amount || 0)), 0);

  $("moneyCollected").textContent = money(collectedSales + repaymentsToday);
  $("dashboardUdhaar").textContent = money(Math.max(0, totalOutstanding));
};

renderOverview();
