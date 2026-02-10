# 📝 Task Management System (MERN Stack)

A production-ready, full-stack Task Management application featuring a secure Node.js API and a high-performance React frontend built with TypeScript and Tailwind CSS.

## 🚀 Live Links
- **Hosted URL:** [https://task-manager-fullstack-frontend.vercel.app/login]


---

## ✨ Features Implemented

### 🛡️ Backend (Node.js/Express + MongoDB Atlas)
- **JWT Authentication:** Secure login/registration with `bcrypt` password hashing (12 salt rounds).
- **Protected Routes:** Middleware-driven access control for all sensitive endpoints.
- **Advanced Task Logic:** CRUD operations supporting pagination, search, filtering, and sorting.
- **Analytics:** Integrated statistics for task completion tracking.
- **Security:** Input validation via `express-validator` and strict CORS policies.

### 🎨 Frontend (React + TypeScript + Tailwind CSS)
- **40+ UI Components:** Built using a consistent, responsive design system.
- **Smart Routing:** Protected route logic and automatic JWT expiry handling (Auto-logout).
- **State Management:** Context-driven architecture for Auth and Tasks.
- **Validation:** Synchronized client-side and server-side form validation.
- **Profile Management:** Integrated password change and user profile updates.

---
---

## 🛠️ Installation & Setup

### 1. Prerequisites
- **Node.js** (v18 or higher)
- **MongoDB Atlas** Account
- **npm** or **yarn**

### 2. Clone the Repository
```bash
git clone <my-repo-url>
cd task-manager
```
### 2. Backend Setup
```bash
cd backend
npm install
```
### 2.Frontend setup
```bash
npm install
```
### 2.Frontend setup
```bash
cd backend
npm run dev
```
### 2.Frontend setup
```bash
npm run dev
```
## 📁 Project Structure

```text
task-manager/
├── backend/                  # Express API
│   ├── config/               # Database & App configuration
│   ├── controllers/          # Business logic handlers
│   ├── middleware/           # JWT & Validation logic
│   ├── models/               # Mongoose schemas (User, Task)
│   ├── routes/               # API endpoint definitions
│   └── server.js             # Entry point
├── src/                      # React/Vite Frontend
│   ├── components/           # UI Kit & Shadcn components
│   ├── context/              # Global state (Auth/Tasks)
│   ├── pages/                # Functional views (Dashboard, Tasks)
│   ├── services/             # Axios API integration
│   └── App.tsx               # Main routing
├── .env                      # Frontend environment variables
└── README.md                 # Project documentation
```
## 📡 API Endpoints

### 🔐 Authentication
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **POST** | `/api/auth/register` | Register a new user |
| **POST** | `/api/auth/login` | Login user & return JWT |
| **GET** | `/api/auth/me` | Get currently logged-in user data |

### 📝 Task Management
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **GET** | `/api/tasks` | Get all tasks (Search/Filter/Sort) |
| **POST** | `/api/tasks` | Create a new task |
| **PUT** | `/api/tasks/:id` | Update a specific task |
| **DELETE** | `/api/tasks/:id` | Delete a specific task |
| **GET** | `/api/tasks/stats/overview` | Fetch analytics & status counts |
