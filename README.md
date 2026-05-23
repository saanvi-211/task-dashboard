# TaskFlow — Mini Task Management Dashboard

A full-stack task management web app built for the HedgeOne Consultants LLP screening project.

---

## Features

- **Full CRUD** — Create, read, update, and delete tasks
- **Status Management** — Todo / In Progress / Completed with one-click status cycling
- **Filtering & Search** — Filter by status, search by title/description
- **Due Dates** — Color-coded overdue/today/soon indicators
- **Stats Overview** — Live counts across all status categories
- **Responsive** — Works on mobile and desktop

---

## Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React.js (CRA), Axios, date-fns   |
| Backend   | Node.js, Express.js               |
| Database  | PostgreSQL via Supabase (free tier)|
| Styling   | Pure CSS with CSS variables       |

---

## Project Structure

```
task-dashboard/
├── backend/
│   ├── db/
│   │   └── index.js          # DB connection + table init
│   ├── routes/
│   │   └── tasks.js          # CRUD API routes
│   ├── index.js              # Express app entry point
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── api/
│   │   │   └── tasks.js      # Axios API calls
│   │   ├── components/
│   │   │   ├── TaskCard.js   # Individual task card
│   │   │   ├── TaskModal.js  # Create/edit modal
│   │   │   └── DeleteModal.js
│   │   ├── hooks/
│   │   │   └── useTasks.js   # Data management hook
│   │   ├── App.js            # Root component
│   │   ├── index.css         # Global styles
│   │   └── index.js
│   ├── .env.example
│   └── package.json
└── README.md
```

---

## Setup Instructions

### Prerequisites

- Node.js v18+
- A free [Supabase](https://supabase.com) account (or any PostgreSQL provider)

---

### 1. Database Setup (Supabase)

1. Go to [supabase.com](https://supabase.com) → New Project
2. Once created, go to **Settings → Database**
3. Copy the **Connection String** (URI format)
4. The table is auto-created on first server start — no manual SQL needed

---

### 2. Backend Setup

```bash
cd backend
cp .env.example .env
```

Edit `.env`:

```env
DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@[HOST]:5432/postgres
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

Install dependencies and start:

```bash
npm install
npm run dev        # development (nodemon)
# OR
npm start          # production
```

Server runs at: `http://localhost:5000`

Health check: `GET http://localhost:5000/health`

---

### 3. Frontend Setup

```bash
cd frontend
cp .env.example .env
```

The `.env` defaults to `/api` (proxied to backend). For production, set:

```env
REACT_APP_API_URL=https://your-backend-url.com/api
```

Install dependencies and start:

```bash
npm install
npm start
```

App runs at: `http://localhost:3000`

---

## API Reference

| Method | Endpoint                    | Description              |
|--------|-----------------------------|--------------------------|
| GET    | `/api/tasks`                | List all tasks           |
| GET    | `/api/tasks/:id`            | Get single task          |
| POST   | `/api/tasks`                | Create task              |
| PUT    | `/api/tasks/:id`            | Update full task         |
| PATCH  | `/api/tasks/:id/status`     | Update status only       |
| DELETE | `/api/tasks/:id`            | Delete task              |

**Query params for GET /api/tasks:**
- `status` — filter by `todo`, `in_progress`, `completed`
- `search` — search title/description
- `sort` — `created_at`, `updated_at`, `due_date`, `title`
- `order` — `ASC` or `DESC`

**Task object shape:**

```json
{
  "id": "uuid",
  "title": "string",
  "description": "string | null",
  "status": "todo | in_progress | completed",
  "due_date": "YYYY-MM-DD | null",
  "created_at": "ISO timestamp",
  "updated_at": "ISO timestamp"
}
```

---

## Deployment Notes

### Backend (Railway / Render / Fly.io)
- Set `DATABASE_URL`, `PORT`, `NODE_ENV=production`, `CLIENT_URL` as environment variables

### Frontend (Vercel / Netlify)
- Set `REACT_APP_API_URL=https://your-backend-url.com/api`
- Run `npm run build` for production build

---

## AI Tools Used

- **Claude (Anthropic)** — used for code generation, architecture decisions, and reviewing logic across the stack
- **GitHub Copilot** — inline code completions during development

All code was reviewed, tested, and understood before inclusion.

---

## Author

Built as a screening project submission for HedgeOne Consultants LLP — Full Stack Developer Intern (Summer 2026).
