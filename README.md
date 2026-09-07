# Budget Tracker

A modern frontend budget tracker for personal money management: record income and expenses, allocate cash into savings goals, and monitor available balance in real time.

This repository is a **client-side React application**. Entries and goals persist in the browser via `localStorage`. There is **no backend**, no user accounts, and no cloud sync in the current build.

---

## Business Problem

Individuals often track money across informal notes or spreadsheets that do not make the relationship between income sources, spending, and savings goals obvious. The practical need is a lightweight tool that can:

- Capture income and expenses quickly  
- Show what balance remains after spending and savings contributions  
- Support savings goals without implying bank-grade portfolio advice  
- Let the user choose a display currency for formatting  

Budget Tracker addresses that with a simple multi-section UI and local persistence.

---

## Product Scope

| Section | What it does |
| --- | --- |
| Home (Dashboard) | Overview stats (balance, income, expenses, savings) and a savings-vs-available-cash allocation ring |
| Income | Add / review income entries by category; optional filter by income source |
| Expenses | Add / review expense entries; delete individual rows |
| Savings | Create savings goals, contribute from available income-source balances, remove goals |

Additional capabilities:

- **Balance views:** overall balance or filtered by a selected income source  
- **Currency picker:** display formatting across many common currencies (amounts stored as numbers)  
- **Loading skeleton** while local data hydrates  
- **Category catalogs** for income and expense types  

---

## How Balance Is Interpreted

Working definition used in the UI:

> Balance is what remains available to spend after expenses and savings contributions.

Savings contributions reduce available cash and accumulate toward named goals. The allocation ring visualizes goal slices against remaining cash and can flag over-allocation when goal totals exceed available balance.

---

## Engineering Challenge

Even a “simple” budget UI needs careful product rules:

- Consistent money parsing / validation (including upper bounds)  
- Summary math that stays coherent across overall vs income-source filtered views  
- Savings contributions that reference both a goal and a funding income source  
- Local persistence that survives refresh without a server  
- Currency formatting that changes display without rewriting stored numeric amounts  
- Clear navigation across Home / Income / Expenses / Savings without a heavy router stack  

---

## Application Approach

1. React 18 SPA with Vite  
2. Tailwind CSS for layout and surface styling  
3. Local hooks for budget entries and savings goals  
4. Utility modules for entry creation, summaries, categories, currency, formatting, and allocation-ring geometry  
5. React context for the active currency preference  
6. `localStorage` adapters for entries, goals, and currency preference  

---

## Tools and Technologies

- React 18  
- Vite  
- Tailwind CSS 3  
- PostCSS / Autoprefixer  
- Browser `localStorage`  

Note: `xlsx` appears in `package.json` but is **not currently wired** into the UI export flow. Do not treat spreadsheet export as a shipped feature until it is implemented in components.

---

## Key Skills Demonstrated

- Component-driven React UI  
- Custom hooks for domain state  
- Client-side persistence design  
- Money summary and allocation visualization  
- Multi-currency display formatting  
- Form validation for monetary input  
- Responsive personal-finance UX  

---

## Repository Structure

```text
Budget-Tracker/
├── package.json
├── index.html
├── vite.config.js / postcss / tailwind config
├── public/
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── components/     # header, dashboard, forms, lists, ring, currency picker
    ├── context/        # CurrencyContext
    ├── hooks/          # useBudgetEntries, useSavingsGoals
    ├── ui/             # shared style presets
    └── utils/          # storage, summaries, categories, money, format, ring
```

---

## Reproducibility

Requirements: **Node.js** and **npm**.

```bash
git clone https://github.com/PhycxsV/Budget-Tracker.git
cd Budget-Tracker
npm install
npm run dev
```

Open the Vite URL (typically `http://localhost:5173`).

**Production build**

```bash
npm run build
npm run preview
```

---

## Data Persistence

| Data | Storage |
| --- | --- |
| Budget entries (income / expense / savings) | `localStorage` |
| Savings goals | `localStorage` |
| Currency preference | `localStorage` |

Clearing site data in the browser removes the user’s tracked history. There is no server backup in this repository.

---

## Limitations

- No accounts, sync, or multi-device restore  
- No bank connections or automatic transaction import  
- Currency selection formats display; it does not perform FX conversion between currencies  
- Not financial advice software; summaries are arithmetic helpers only  
- Spreadsheet export is not implemented in the UI despite an unused `xlsx` dependency  

---

## Potential Extension

- CSV / XLSX export and import  
- Budgets / envelopes by category and month  
- Optional cloud sync behind authentication  
- Recurring transactions  
- True FX conversion using an exchange-rate API  

---

## Related Portfolio Project

For a separate time-series analytics portfolio piece (Philippine employment forecasting), see:

https://github.com/PhycxsV/philippine-employment-forecasting
