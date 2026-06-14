# ✓ Taskr — Full Stack Task Manager

A full stack task management web app built with the MERN-adjacent stack.

**Tech stack:** React.js · Node.js · Express.js · MongoDB · REST API · JWT Auth · Git/GitHub

---

## Features

- 🔐 **User Authentication** — Register & login with JWT tokens and bcrypt password hashing
- ✅ **Task CRUD** — Create, Read, Update, Delete tasks via REST API
- 🔵 **Status Dot Cycling** — Click a task's dot to cycle: To do → In progress → Done
- 🔍 **Search & Filter** — Filter by status, priority, and keyword search
- 📊 **Stats Bar** — Live completion %, overdue count, and high priority count
- 🏷️ **Tags** — Add tags to tasks for easy categorisation
- ☁️ **Persistent Data** — All data saved to your MongoDB Atlas account

---

## Project Structure

```
taskr/
├── .gitignore
├── README.md
├── backend/
│   ├── .gitignore
│   ├── .env.example          ← Copy to .env and fill in
│   ├── package.json
│   ├── server.js             ← Express entry point
│   ├── config/
│   │   └── db.js             ← MongoDB connection
│   ├── middleware/
│   │   └── auth.js           ← JWT protect middleware
│   ├── models/
│   │   ├── User.js           ← Mongoose user schema
│   │   └── Task.js           ← Mongoose task schema
│   └── routes/
│       ├── auth.js           ← /api/auth/register, /login, /me
│       └── tasks.js          ← Full CRUD + PATCH /status
└── frontend/
    ├── .gitignore
    ├── .env.example
    ├── package.json          ← proxy set to localhost:5000
    ├── public/
    │   └── index.html
    └── src/
        ├── api/index.js      ← All fetch calls to backend
        ├── context/
        │   └── AuthContext.js← Global auth state + JWT storage
        ├── components/
        │   ├── StatsBar.js
        │   ├── TaskCard.js
        │   └── TaskModal.js
        ├── pages/
        │   ├── AuthPage.js   ← Login / Register
        │   └── Dashboard.js  ← Main task manager view
        ├── App.js
        ├── index.js
        └── index.css
```

---

## Step 1 — Git Setup

### Initialise Git and push to GitHub

```bash
# From the root taskr/ folder
git init
git add .
git commit -m "Initial commit — full stack task manager"
```

Then create a new repo on [github.com](https://github.com/new) and run:

```bash
git remote add origin https://github.com/YOUR_USERNAME/taskr.git
git branch -M main
git push -u origin main
```

---

## Step 2 — MongoDB Atlas (free)

1. Go to [cloud.mongodb.com](https://cloud.mongodb.com) and sign up free
2. **Build a Database** → choose **M0 FREE** tier
3. **Database Access** → Add a user with a username + password → note them down
4. **Network Access** → Add IP Address → **Allow Access from Anywhere**
5. **Database → Connect → Drivers** → copy the connection string:
   ```
   mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/
   ```

---

## Step 3 — Configure the backend

```bash
cd taskr/backend
cp .env.example .env
```

Edit `.env`:

```env
MONGO_URI=mongodb+srv://youruser:yourpassword@cluster0.xxxxx.mongodb.net/taskr?retryWrites=true&w=majority
JWT_SECRET=any_long_random_string_here_make_it_32_chars
JWT_EXPIRES_IN=7d
PORT=5000
CLIENT_URL=http://localhost:3000
```

---

## Step 4 — Run the backend

```bash
cd taskr/backend
npm install
npm run dev
```

Expected output:
```
✅ MongoDB connected: cluster0.xxxxx.mongodb.net
🚀 Taskr API running on http://localhost:5000
```

Test: open [http://localhost:5000/api/health](http://localhost:5000/api/health) → should return `{"status":"ok"}`

---

## Step 5 — Run the frontend

Open a **second terminal**:

```bash
cd taskr/frontend
npm install
npm start
```

Opens at [http://localhost:3000](http://localhost:3000) automatically.

---

## REST API Reference

### Auth endpoints

| Method | Endpoint | Body | Auth required |
|--------|----------|------|---------------|
| `POST` | `/api/auth/register` | `{ name, email, password }` | No |
| `POST` | `/api/auth/login` | `{ email, password }` | No |
| `GET`  | `/api/auth/me` | — | Yes |

### Task endpoints (all require `Authorization: Bearer <token>`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/tasks` | Get tasks (`?status=` `?priority=` `?search=`) |
| `POST` | `/api/tasks` | Create a new task |
| `GET` | `/api/tasks/:id` | Get a single task |
| `PUT` | `/api/tasks/:id` | Update a task |
| `PATCH` | `/api/tasks/:id/status` | Cycle status (todo → inprog → done) |
| `DELETE` | `/api/tasks/:id` | Delete a task |

---

## Deployment (optional)

### Backend → Render.com
1. Push `backend/` to GitHub
2. Go to [render.com](https://render.com) → New → Web Service
3. Connect your repo
4. Build command: `npm install` | Start command: `npm start`
5. Add your `.env` values under Environment Variables

### Frontend → Vercel
1. Push `frontend/` to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Add env: `REACT_APP_API_URL=https://your-render-app.onrender.com`
4. Deploy — auto-rebuilds on every push

---

## Tech Stack Summary

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | React 18 | Component-based UI |
| State management | React Context API | Global auth state |
| Styling | Pure CSS + CSS Variables | Responsive design |
| Backend | Node.js + Express 4 | REST API server |
| Database | MongoDB Atlas + Mongoose 8 | Data persistence |
| Authentication | JWT + bcryptjs | Secure login |
| Validation | express-validator | Input sanitisation |
| Dev tools | nodemon, Git, GitHub | Development workflow |
