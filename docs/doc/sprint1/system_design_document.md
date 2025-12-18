# System Design Document – Sprint 1

## 1. Overview & Objectives

This document describes the high-level design and current system architecture of the **Online Bookstore** application developed for the Software Design course project. The application allows users to browse books, register or log in via Firebase Authentication, and add books to a cart. Checkout and advanced catalogue functionalities (search, filter, sort, persistent cart) are planned for later sprints.

### Goals

* Provide a foundational bookstore web application using the MERN stack.
* Enable browsing of book listings retrieved from a MongoDB collection.
* Support user login and signup via Firebase Authentication.
* Implement a temporary cart system using React Context for state sharing between components.
* Design a scalable architecture to support additional features (checkout, search, filtering, persistent cart) in future sprints.

---

## 2. System Interaction with Environment

### Operating Environment

* **OS:** Cross-platform (tested on Windows and macOS)
* **Frontend:** React (Vite)
* **Backend:** Node.js with Express.js
* **Database:** MongoDB Atlas
* **Authentication:** Firebase Authentication
* **Styling:** Plain CSS
* **Network Configuration:** Localhost during development; future deployment planned on Render/Netlify

### Dependencies

| Component | Library/Tool            | Purpose                         |
| --------- | ----------------------- | ------------------------------- |
| Frontend  | React, React Router DOM | Component-based UI & routing    |
| Backend   | Express.js              | REST API routing                |
| Database  | Mongoose                | MongoDB object modeling         |
| Auth      | Firebase                | User authentication             |
| HTTP      | Axios                   | API communication               |
| Config    | dotenv                  | Environment variable management |

---

## 3. System Architecture

The application follows a **client-server architecture** with REST API communication between the React frontend and Node.js backend.

### High-Level Architecture Diagram

```
[User Interface]
    ↓ (HTTP Requests)
[React Frontend (Vite)]
    ↓ (Axios)
[Express.js REST API]
    ↓ (Mongoose)
[MongoDB Atlas Database]

[Firebase Authentication]
   ↔ [Frontend for Login/Signup]
```

* **Frontend:** Handles UI rendering, routing, and client-side logic. Uses React Context for cart state management.
* **Backend:** Provides endpoints for fetching book data and will later handle cart persistence and checkout logic.
* **Database:** Stores book information (title, author, price, ISBN, image URL).
* **Auth Service:** Firebase manages user authentication separately from backend logic.

---

## 4. System Decomposition

### Frontend Components

| Component       | Description                                                      |
| --------------- | ---------------------------------------------------------------- |
| `Navbar`        | Displays navigation links, login/logout options, and cart icon.  |
| `CataloguePage` | Displays list of available books from the backend API.           |
| `BookCard`      | Renders book details (title, author, price, ISBN, image).        |
| `CartPage`      | Displays items in the user’s cart; manages quantity and removal. |
| `CartContext`   | Provides shared cart state across components.                    |
| `LoginPage`     | User login via Firebase. Shows alerts for invalid credentials.   |
| `SignupPage`    | Registers new users via Firebase.                                |

### Backend Components

| Module              | Description                                           |
| ------------------- | ----------------------------------------------------- |
| `server.js`         | Entry point; configures Express server and routes.    |
| `bookRoutes.js`     | Defines routes for `/api/books`.                      |
| `bookController.js` | Handles business logic for fetching book data.        |
| `BookModel.js`      | Mongoose schema and model for the `books` collection. |
| `config.js`         | Manages MongoDB connection using `dotenv`.            |

---

## 5. CRC Cards (Class Responsibility Collaborator)

> Note: While JavaScript modules and React components are not traditional classes, the CRC format is adapted to represent core functional units.

### **BookCard**

**Responsibilities:** Display individual book details; handle “Add to Cart” events.
**Collaborators:** `CartContext`, `CataloguePage`

### **CataloguePage**

**Responsibilities:** Fetch and render book list from `/api/books`; display `BookCard` components.
**Collaborators:** `BookCard`, `Navbar`

### **CartContext**

**Responsibilities:** Maintain and provide global cart state; support adding/removing items.
**Collaborators:** `BookCard`, `CartPage`

### **CartPage**

**Responsibilities:** Display cart contents; calculate totals; enable item removal.
**Collaborators:** `CartContext`, `Navbar`

### **LoginPage / SignupPage**

**Responsibilities:** Authenticate user via Firebase; display alerts for invalid input.
**Collaborators:** `FirebaseAuth`, `Navbar`

### **BookController**

**Responsibilities:** Handle API requests for books; interact with MongoDB.
**Collaborators:** `BookModel`, `Express Router`

### **BookModel**

**Responsibilities:** Define book schema (`title`, `author`, `price`, `isbn`, `image`).
**Collaborators:** `BookController`, `MongoDB`

---

## 6. Error and Exception Handling Strategy

| Scenario                         | Handling Strategy                                                 |
| -------------------------------- | ----------------------------------------------------------------- |
| Invalid login/signup             | Alert user using popup message.                                   |
| Backend API fails                | Display error message on UI; retry or show fallback message.      |
| Network error / No DB connection | Console log for developers; alert user of service unavailability. |
| Invalid routes                   | Redirect to 404 “Page Not Found” (planned for next sprint).       |
| Missing book fields              | Default placeholders displayed (e.g., “Unknown Author”).          |

---

## 7. Environment Setup & Dependencies

### Software Requirements

* Node.js (v18 or higher)
* npm or yarn package manager
* MongoDB Atlas account
* Firebase project credentials (Auth only)
* Vite React app

### Configuration

Environment variables stored in `.env`:

```
MONGODB_URI=your_mongo_uri
FIREBASE_API_KEY=your_firebase_key
PORT=5000
```

Run commands:

```
cd backend && npm install && npm start
cd frontend && npm install && npm run dev
```

---

## 8. Future Enhancements (Later Sprints)

* Implement persistent cart linked to logged-in user accounts.
* Add search, filter, and sort features on the catalogue.
* Integrate secure checkout and order history.
* Improve error pages (404, 500).

---

## 9. Contributors

**Dharamveer** - Set up the initial MERN project structure, implemented the catalogue and data flow between layers, and coordinated overall system integration.

**Ashik** – Implemented user authentication (Login, Logout, Signup) using Firebase and did Trello setup and documentation.

**Isha** – Homepage Integration, and shared responsibility for Trello and documentation, bug fixing in User Authentication.

**Van** – Contributed to homepage content, visual elements, and documentation updates.

---

**Document version:** Sprint 1 – November 2025
