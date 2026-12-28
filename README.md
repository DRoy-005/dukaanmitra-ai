# DukaanMitra AI

**Your shop, in control.**

DukaanMitra AI is a lightweight, multilingual shop-management dashboard designed for small Indian retailers, kirana stores and local shopkeepers. It helps shop owners manage inventory, record sales, track customer credit (Udhaar), monitor repayments and understand their business performance through a simple dashboard.

## Key Features

### 1. Business Overview Dashboard
- Today's total sales and estimated gross profit.
- Total products in stock.
- Low-stock alerts for inventory management.
- Money collected today through cash, UPI and customer repayments.
- Total outstanding customer credit (Udhaar).
- Weekly sales visualization.

### 2. Inventory Management
- Add and manage products.
- Track product names, quantities and buying/selling prices.
- Automatically deduct stock when a sale is recorded.
- Identify products with low stock.
- Monitor inventory across the catalogue.

### 3. Sales Management
- Record sales with product and quantity selection.
- Support for Cash, UPI and Udhaar payment methods.
- Automatic calculation of sale totals and estimated gross profit.
- Automatic inventory deduction after successful sales.
- Maintain a transaction history.

### 4. Customer Credit Management — Udhaar Khata
- Add and manage customers.
- Store customer names and optional phone numbers.
- Record credit sales against individual customers.
- Automatically calculate outstanding customer balances.
- Record full or partial repayments.
- Track repayment methods.
- View customer-wise transaction history.
- Monitor total outstanding credit and the number of customers with pending dues.

### 5. Business Assistant
- A rule-based business assistant that answers questions using locally stored shop data.
- Ask questions about daily earnings, product profitability and restocking.
- Get simple business insights without manually calculating figures.

### 6. Additional Features
- English, Hindi and Bengali language selector.
- Responsive interface for desktop and mobile.
- Demo data and reset option.
- Browser-based data persistence using localStorage.

## Dashboard Accounting

DukaanMitra AI separates sales from actual money collection to provide a clearer picture of business performance.

| Metric | Meaning |
|---|---|
| Today's Sales | Total value of goods sold, including credit sales |
| Estimated Gross Profit | Sales value minus estimated purchase cost |
| Money Collected Today | Cash sales + UPI sales + customer repayments |
| Udhaar Outstanding | Total pending customer credit |

**Example:**

If a shop records ₹790 in sales, collects ₹740 and has ₹50 pending from customers:

- Total sales = ₹790
- Money collected = ₹740
- Outstanding Udhaar = ₹50

This distinction helps shopkeepers understand the difference between selling goods and actually receiving money.

## Technology Stack

- **Frontend:** HTML5, CSS3, JavaScript
- **Storage:** Browser localStorage
- **Development:** Visual Studio Code / any code editor
- **Version Control:** Git and GitHub
- **Deployment:** Render Static Site

No backend server, external API key, database installation or build process is required.

## Run Locally

DukaanMitra AI is a static website.

1. Clone the repository:

   ```bash
   git clone https://github.com/DRoy-005/dukaanmitra-ai.git
   ```

2. Navigate to the project directory:

   ```bash
   cd dukaanmitra-ai
   ```

3. Start a local server:

   ```bash
   python -m http.server 8000
   ```

4. Open the following URL in your browser:

   ```text
   http://localhost:8000
   ```

Alternatively, open `index.html` directly in a browser.

## Deploy on Render

1. Push the project to GitHub.
2. Log in to [Render](https://render.com/).
3. Select **New + → Static Site**.
4. Connect your GitHub repository.
5. Configure the deployment:

   - **Build Command:** Leave blank (or use `echo "Static site"` if required).
   - **Publish Directory:** `.`

6. Click **Deploy Static Site**.
7. Once deployment completes, open the generated public URL.

## Demo Walkthrough

The following steps demonstrate the main capabilities of DukaanMitra AI:

1. Open the Overview dashboard to view sales, estimated profit, inventory and outstanding credit.
2. Navigate to Inventory and add or edit a product.
3. Record a sale and observe the automatic stock deduction.
4. Select Cash or UPI to record a regular sale.
5. Select Udhaar to record a credit sale against a registered customer.
6. Open Udhaar Khata and add a customer.
7. View customer-wise outstanding balances.
8. Record a full or partial repayment.
9. Open customer transaction history to review credit and repayment records.
10. Return to Overview to compare total sales, money collected and outstanding Udhaar.
11. Open the Business Assistant and ask questions such as:
    - How much did I earn today?
    - Which product is most profitable?
    - What should I restock?
12. Explore the language selector for Hindi and Bengali navigation labels.

## Project Structure

```text
dukaanmitra-ai/
│
├── index.html       # Main application interface
├── style.css        # Application styling and responsive layout
├── script.js        # Core application logic and business dashboard
├── udhaar.js        # Customer credit and repayment management
└── README.md        # Project documentation
```

## Data Storage and Limitations

- All application data is stored locally in the browser using `localStorage`.
- Customer records, sales, inventory and Udhaar transactions are specific to the browser and device being used.
- Data is not automatically synchronized across multiple devices or users.
- The Business Assistant is deterministic and rule-based; it is not connected to an external generative AI model.
- Estimated gross profit is calculated using saved buying and selling prices. It excludes rent, salaries, taxes, wastage and other operating expenses.
- The language selector currently translates navigation labels; the main dashboard content remains in English.
- This project is a hackathon prototype and is not intended to replace a production-grade accounting or POS system.

## Future Improvements

- Cloud database and multi-device synchronization.
- User authentication and role-based access.
- Advanced business analytics and sales forecasting.
- More comprehensive Hindi and Bengali translations.
- Automated payment reminders for customers with pending dues.
- Integration with digital payment services.
- AI-powered business recommendations.

## Repository

**GitHub:** https://github.com/DRoy-005/dukaanmitra-ai

---

**DukaanMitra AI — Empowering local shopkeepers with simple digital tools.**
