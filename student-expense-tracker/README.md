# SET — Student Expense Tracker

A modern, responsive, and intuitive web application crafted specifically for university students to track daily expenditures, plan monthly allowances, monitor budget ceilings, and analyze category breakdowns.

Built with **pure semantic HTML5, modern CSS3 (Custom Design System with Dark/Light Mode), and Vanilla JavaScript**, persisting all user transactions and preferences locally via **localStorage**.

---

## ✨ Features

- **Dashboard Overview**:
  - Live metric cards: Total Expenses, Current Month Spending, Total Transactions, and Top Category.
  - Interactive SVG Donut Chart with percentage breakdown and color-coded legend.
  - Monthly budget progress bar with automatic status badges (Normal, 80% Warning, and Over-Budget Alert).
  - Recent transactions list with quick deletion and formatted currency values.

- **All Expenses Management**:
  - Full CRUD operations: Add new expenses, view all records, and delete with safety confirmation.
  - Live multi-field search (title, notes, category).
  - Dynamic filtering by Category and Month.
  - Multi-column sorting (Newest, Oldest, Highest Amount, Lowest Amount).
  - Smooth pagination with customizable page size.

- **Budgeting System**:
  - Configurable monthly allowance in Nigerian Naira (₦).
  - Circular SVG gauge visualizing real-time budget utilization percentage.
  - Suggested student category allocations (Food, Transportation, Data/Internet, Education, Accommodation, Entertainment, Shopping, Other).
  - Context-aware financial tips and spending insights.

- **Analytics & Trends**:
  - High-impact hero summary for monthly expenditure.
  - Average daily spend calculations and highest single purchase identification.
  - Interactive daily spending distribution bar chart.

- **Category Explorer**:
  - Dedicated cards for all 8 student-oriented categories showing transaction volume, total spent, and average per transaction.

- **Settings & Customization**:
  - Student Profile customizer (Name & Academic Department/Level).
  - Dark Mode & Light Mode theme switching.
  - Data Export to CSV and JSON formats.
  - Backup restore via JSON file upload.
  - Sample university data restoration and complete cache clearance.

---

## 🎨 Design & Palette

- **Default Currency**: Nigerian Naira (`₦`)
- **Theme Palette**:
  - Deep Navy Slate background (`#0b0f19`) & Card Surfaces (`#131a2a`)
  - Violet / Purple Primary (`#7952f5`)
  - Cyan Accent (`#2dd4bf`)
  - Rose / Coral Accent (`#fb7185`)
  - Warning Amber (`#f59e0b`) & Danger Red (`#ef4444`)
- **Typography**: Plus Jakarta Sans

## ▶️ Run with VS Code Live Server

This is a static HTML/CSS/JavaScript application and does not require Node.js, Vite, a backend, or an API key.

1. Open the `student-expense-tracker` folder in VS Code.
2. Install the **Live Server** extension if you do not already have it.
3. Right-click `index.html`.
4. Select **Open with Live Server**.
5. The app will open in your browser.

You can also open `index.html` directly in a browser; all core functionality works without a server.

## 📁 Clean Project Structure

```text
student-expense-tracker/
├── index.html
├── style.css
├── script.js
├── README.md
└── .gitignore
```

No build step, package installation, environment variables, or JSON data files are required.

## Responsive support
The interface is optimized for desktop, tablet, and mobile screens, including touch-friendly controls, responsive cards, mobile navigation, scroll-safe tables, and mobile-friendly modals.
