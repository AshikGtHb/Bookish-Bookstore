# 📚 Online Bookstore (MERN Stack)

## 💡 Motivation

This project is an **online bookstore web application** built using the **MERN stack (MongoDB, Express.js, React, Node.js)**. The goal is to provide users with a simple and intuitive platform to browse, search, and purchase books online.

We chose this project because it demonstrates a **real-world full-stack workflow** - from database design and backend APIs to frontend UI and client-server integration. It helps us understand how modern web applications are structured, communicate, and scale.

The project solves the problem of disjointed user experiences in small bookstore websites by offering a clean, modular, and responsive application architecture that can be easily extended with features like authentication, cart management, and checkout integration.

---

## 🧰 Installation

### 1. Prerequisites

Ensure the following tools are installed on your system:

* **Node.js** (v18 or above)
* **npm** (v8 or above)
* **MongoDB Atlas** account (or local MongoDB instance)

### 2. Clone the repository

```bash
git clone https://github.com/EECS3311F25/project-group-av.git
```

### 3. Install dependencies

```bash
cd backend && npm install
cd ../frontend && npm install
```

### 4. Set up environment variables

Create a `.env` file inside the `backend` directory with the following variables:

```env
MONGO_URI=your_mongodb_connection_string
```

Optionally, create a `.env` in the `frontend` folder if needed for API URLs:

```env
VITE_API_URL=http://localhost:5000/api
```

### 5. Run the backend

```bash
cd backend
npm run dev
```

### 6. Run the frontend (in a new terminal)

```bash
cd frontend
npm run dev
```

### 7. View the app

Open the URL shown in your terminal (usually [http://localhost:5173](http://localhost:5173)).

✅ The frontend and backend will connect automatically if environment variables are configured correctly.

---

## 🧩 Project Architecture

The project follows a **modular MERN structure**:

```
root/
│
├── backend/
│   ├── server.js         → Entry point (starts Express app)
│   ├── routes/           → Defines backend endpoints
│   ├── controllers/      → Handles API logic
│   ├── models/           → Defines MongoDB schemas via Mongoose
│   ├── config/           → Database connection setup
│   └── .env              → Environment variables
│
├── frontend/
│   ├── src/
│   │   ├── components/   → Reusable UI pieces (Navbar, Buttons, Cards)
│   │   ├── pages/        → Full page components (Home, Catalogue, Cart)
│   │   ├── services/     → Frontend API helpers to communicate with backend
│   │   ├── App.jsx       → Main React component defining routes
│   │   ├── main.jsx      → React entry point
│   │   └── assets/       → Static images and icons
│   ├── public/           → Public static files
│   └── .env              → Frontend environment variables
│
└── README.md             → This document
```

### 🔄 Data Flow Example

```
React Component (Catalogue.jsx)
       ↓
Service Function (bookService.js)
       ↓
Backend API Endpoint (/api/books)
       ↓
Controller (bookController.js)
       ↓
Model (bookModel.js)
       ↓
MongoDB Database
```

---

## 🤝 Contribution

### Workflow

We follow a **basic Git flow** to keep the repository clean and organized.

#### Branch Naming Convention

```
feature/<feature-name>
fix/<bug-description>
doc/<readme-or-doc-update>
```

Example:

```
feature/cart-page
fix/login-validation
```

#### Process for Contributing

1. **Pull the latest changes** from the main branch before starting work.

   ```bash
   git pull origin main
   ```


2. **Create a new branch** for your task.
   ```bash
   git checkout -b feature/new-feature
   ```


3. **Commit changes** with a clear message.

   ```bash
   git commit -m "Add book search functionality"
   ```

4. **Push your branch** and create a pull request.

   ```bash
   git push origin feature/new-feature
   ```


#### Issue Tracking

We use **GitHub Issues** to track bugs, features, and tasks.

* Each issue should have a clear title and description.
* Issues should be linked to pull requests when possible.

---

## 🧠 Team

* **Dharamveer Grewal**
* **Ashik Acharya**
* **Isha Arif**
* **Van Le**


---

## ⚠️ Notes

* Never commit `.env` or `node_modules`.
* Always `git pull` before starting new work.
* Test locally before pushing to `main`.

---



