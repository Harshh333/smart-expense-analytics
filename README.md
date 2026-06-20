# Smart Expense Analytics Platform

A full-stack expense tracker with an analytics dashboard. Log your daily expenses and instantly see where your money is going — broken down by category, by month, and by day of the week.

Built with **React** (frontend) + **Node/Express** (backend) + **MongoDB** (database). This is a single-user application — there's no login system, it's meant to run locally or be deployed for one person's personal use.

![Stack](https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white)
![Stack](https://img.shields.io/badge/Express.js-000000?style=flat&logo=express&logoColor=white)
![Stack](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black)
![Stack](https://img.shields.io/badge/Node.js-339933?style=flat&logo=node.js&logoColor=white)

---

## Features

- **Add, edit, delete expenses** — title, amount, category, payment method, date, notes, recurring flag
- **Dashboard analytics** — total spent, monthly comparison, average expense, biggest single expense
- **Category breakdown** — donut chart showing spend distribution across categories
- **Monthly trend** — bar chart of spending over the last 6 months
- **Day-of-week pattern** — see which days you tend to spend the most
- **Top 5 biggest expenses** — quick visibility into your largest transactions
- **Search & filter** — filter the expense list by category, date range, or keyword
- **Pagination** — clean browsing of large expense histories
- **Sample data seed script** — populate the database with 120 realistic sample expenses instantly

## Tech Stack

| Layer      | Technology                                  |
|------------|----------------------------------------------|
| Frontend   | React 18, React Router, Recharts, Axios       |
| Backend    | Node.js, Express 4                           |
| Database   | MongoDB with Mongoose ODM                    |
| Validation | express-validator                            |
| Security   | helmet, express-rate-limit, cors             |

## Project Structure

```
smart-expense-analytics/
├── backend/
│   ├── src/
│   │   ├── config/          # DB connection, category list
│   │   ├── controllers/     # expense + analytics business logic
│   │   ├── middleware/      # validation, error handling, async wrapper
│   │   ├── models/          # Mongoose Expense schema
│   │   ├── routes/          # Express route definitions
│   │   ├── utils/           # seed script
│   │   ├── app.js           # Express app config
│   │   └── server.js        # entry point
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   ├── favicon.svg
│   │   └── manifest.json
│   ├── src/
│   │   ├── components/       # reusable UI pieces (charts, forms, table, etc.)
│   │   ├── pages/            # Dashboard, ExpenseList, AddExpense, EditExpense
│   │   ├── services/         # axios API calls
│   │   ├── context/          # global app state (categories, toasts)
│   │   ├── utils/            # formatters
│   │   ├── App.jsx
│   │   └── index.js
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
│
└── README.md
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [MongoDB](https://www.mongodb.com/try/download/community) running locally, **or** a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/smart-expense-analytics.git
cd smart-expense-analytics
```

### 2. Set up the backend

```bash
cd backend
npm install
cp .env.example .env
```

Open `.env` and set your `MONGO_URI`:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/expense_analytics
CLIENT_URL=http://localhost:3000
```

If you're using MongoDB Atlas instead of a local instance, paste your Atlas connection string here instead.

Start the backend:

```bash
npm run dev
```

The API will run at `http://localhost:5000`. Check it's alive: `http://localhost:5000/api/health`

**(Optional)** Populate the database with sample data so the dashboard isn't empty:

```bash
npm run seed
```

### 3. Set up the frontend

Open a new terminal:

```bash
cd frontend
npm install
cp .env.example .env
```

The default `.env` already points to `http://localhost:5000/api`, which matches the backend above.

Start the frontend:

```bash
npm start
```

The app will open at `http://localhost:3000`.

## API Reference

### Expenses

| Method | Endpoint              | Description                          |
|--------|------------------------|---------------------------------------|
| GET    | `/api/expenses`        | List expenses (filters, pagination)   |
| GET    | `/api/expenses/:id`    | Get single expense                    |
| POST   | `/api/expenses`        | Create new expense                    |
| PUT    | `/api/expenses/:id`    | Update an expense                     |
| DELETE | `/api/expenses/:id`    | Delete an expense                     |
| DELETE | `/api/expenses`        | Delete ALL expenses                   |

Query params for `GET /api/expenses`: `category`, `startDate`, `endDate`, `search`, `sort`, `page`, `limit`

### Analytics

| Method | Endpoint                          | Description                              |
|--------|-------------------------------------|-------------------------------------------|
| GET    | `/api/analytics/summary`            | Total spent, this month vs last month     |
| GET    | `/api/analytics/by-category`        | Spend grouped by category                 |
| GET    | `/api/analytics/monthly-trend`      | Spend per month (last N months)           |
| GET    | `/api/analytics/by-day-of-week`     | Spend grouped by day of week               |
| GET    | `/api/analytics/top-expenses`       | Top N biggest single expenses              |

### Categories

| Method | Endpoint          | Description                                  |
|--------|--------------------|-----------------------------------------------|
| GET    | `/api/categories`  | List of valid categories & payment methods    |

## Available Categories

Food & Dining, Transportation, Housing & Rent, Utilities, Groceries, Healthcare, Entertainment, Shopping, Education, Travel, Insurance, Investments, Personal Care, Subscriptions, Gifts & Donations, Other

## Scripts Reference

**Backend** (`/backend`)
- `npm run dev` — start with nodemon (auto-restart on changes)
- `npm start` — start in production mode
- `npm run seed` — wipe and reseed the database with 120 sample expenses

**Frontend** (`/frontend`)
- `npm start` — start dev server
- `npm run build` — production build into `/build`

## Deployment Notes

- **Backend**: deploy to Render, Railway, Heroku, or any Node host. Set the `MONGO_URI` and `CLIENT_URL` environment variables in your hosting dashboard.
- **Frontend**: deploy the `npm run build` output to Vercel, Netlify, or any static host. Set `REACT_APP_API_URL` to your deployed backend's URL.
- **Database**: [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) free tier works well for this project.

## License

MIT — free to use, modify, and distribute.
