# DukaanMitra AI

**Your shop, in control.** A lightweight multilingual shop-management dashboard designed for small Indian retailers and kirana stores.

## Features
- Daily revenue and estimated gross-profit dashboard
- Product inventory with buying/selling prices and low-stock thresholds
- Sales recording with automatic stock deduction
- Transaction history and weekly sales visualization
- Business assistant that answers questions using the locally stored shop data
- English, Hindi and Bengali language selector
- Responsive layout for desktop and mobile
- Demo data and reset option

## Run locally
This is a static website. No backend, API key, build step, or package installation is required.

1. Open `index.html` in a browser, or
2. From this folder run a local server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy on Render
1. Push this folder to a GitHub repository.
2. In Render, choose **New + → Static Site**.
3. Connect your repository.
4. Set **Build Command** to blank (or `echo "Static site"` if the form requires a value).
5. Set **Publish Directory** to `.`.
6. Deploy.

## Demo walkthrough
1. Open Overview and point out revenue, estimated gross profit, products and stock alerts.
2. Open Inventory and edit/add a product.
3. Record a sale. The quantity should reduce automatically.
4. Open Sales to show the transaction history.
5. Open AI Assistant and ask:
   - “How much did I earn today?”
   - “Which product is most profitable?”
   - “What should I restock?”
6. Change the language selector to Hindi or Bengali.

## Data and limitations
- The app stores data in the browser's `localStorage` on the device/browser being used. It is a hackathon demo, not a cloud-synced multi-user POS.
- The assistant is a deterministic, rule-based business helper, not a connected large language model. It calculates answers from the saved inventory and sales data.
- Gross profit is an estimate based on saved buying price and excludes rent, wages, tax, wastage and other operating costs.
- The language selector currently translates the navigation labels; the main dashboard content remains in English.

## Project structure
```text
dukaanmitra-ai/
├── index.html
├── style.css
├── script.js
└── README.md
```
