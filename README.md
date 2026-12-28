# DukaanMitra AI 🇮🇳
### Your Smart Digital Partner for Everyday Shop Management

DukaanMitra AI is a simple, user-friendly digital shop management application designed to help small Indian retailers manage inventory, track sales, monitor customer credit (Udhaar), and understand their shop's business performance.

It aims to make everyday shop management easier through a clean interface and practical tools built for local shopkeepers.

## 🚀 Features

### 1. Dashboard & Business Overview
- View total sales and business performance.
- Monitor estimated gross profit.
- Track inventory health.
- Identify low-stock products.
- View recent transactions.
- Distinguish recorded sales from money actually collected and outstanding Udhaar.

### 2. Inventory Management
- Add and manage products.
- Record selling and buying prices.
- Track available stock.
- Set low-stock thresholds.
- Monitor stock status.
- Automatically update inventory after sales.

### 3. Sales Management
- Record product sales.
- Calculate sale totals automatically.
- Support Cash, UPI, and Udhaar payment methods.
- Automatically deduct sold quantities from inventory.
- Maintain a sales transaction history.
- Track estimated gross profit.

### 4. Udhaar Khata – Customer Credit Management
- Register customers with their names and phone numbers.
- Record credit sales against customers.
- Track outstanding customer balances.
- Record full or partial repayments.
- View individual customer transaction histories.
- Monitor total outstanding credit.

### 5. WhatsApp Payment Reminders
- Generate pre-filled WhatsApp payment reminders.
- Include the customer's outstanding balance.
- Open WhatsApp chat using the customer's phone number.
- Let the shopkeeper review and manually send the reminder.

*Note: This uses WhatsApp click-to-chat links, not an automated WhatsApp Business API integration.*

### 6. Downloadable PDF Statements
- Generate printable customer account statements.
- Include customer details and transaction history.
- Display outstanding balances.
- Save statements as PDF using the browser's Print → Save as PDF option.

### 7. DukaanMitra Assistant
- Provides rule-based responses to common shop-related questions.
- Helps users understand sales and inventory information.
- Offers basic business insights using available shop data.

*Note: The current assistant uses predefined logic and is not connected to a generative AI API.*

## 🛠️ Technology Stack

- **HTML5** – Application structure
- **CSS3** – Styling and responsive interface
- **JavaScript** – Application logic and interactions
- **Browser Local Storage** – Local data persistence
- **WhatsApp Click-to-Chat** – Payment reminder links
- **Browser Print Functionality** – PDF statement generation

## 📂 Project Structure

```text
dukaanmitra-ai/
│
├── index.html
├── style.css
├── script.js
├── udhaar.js
└── README.md
```

## 💻 How to Run Locally

1. Clone the repository:

```bash
git clone https://github.com/DRoy-005/dukaanmitra-ai.git
```

2. Open the project folder:

```bash
cd dukaanmitra-ai
```

3. Open `index.html` in your browser.

Alternatively, use the VS Code Live Server extension.

## 💾 Data Storage

DukaanMitra AI currently uses browser Local Storage to maintain shop data.

- Data remains available in the same browser on the same device.
- Clearing browser storage can remove saved application data.
- Cloud synchronization and multi-device data sharing are not currently implemented.

## 🎯 Problem We Aim to Solve

Many small shopkeepers still depend on notebooks and manual calculations to manage inventory, sales, and customer credit.

This can make it difficult to:
- Keep accurate stock records.
- Track daily sales and profits.
- Remember customer credit balances.
- Monitor repayments.
- Understand overall shop performance.

DukaanMitra AI brings these everyday operations together in one accessible digital workspace.

## 🌟 Expected Impact

- Reduce manual record-keeping.
- Improve inventory visibility.
- Make customer credit tracking easier.
- Help shopkeepers monitor collections and outstanding payments.
- Encourage digital adoption among small retailers.

## 🔮 Future Improvements

- AI-powered business recommendations.
- Smart restocking suggestions.
- Sales trend analysis and forecasting.
- Cloud database and multi-device synchronization.
- Automated WhatsApp Business API integration.
- Advanced PDF reports and analytics.
- Multi-language support for regional Indian languages.

## 👨‍💻 Repository

**GitHub:** https://github.com/DRoy-005/dukaanmitra-ai

---

**DukaanMitra AI – Helping India's local shops move towards smarter digital management. 🇮🇳**
