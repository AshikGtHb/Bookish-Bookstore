# System Design Document – Sprint 2

## 1. Overview & Objectives

This document describes the updated system architecture and design after **Sprint 2** of the Online Bookstore project.  
During this sprint, the application expanded beyond basic authentication and UI to include **interactive catalogue features**, **shopping cart functionality**, and **persistent cart storage** linked to user accounts.

### Goals (Sprint 2)

- Enable users to browse books by category.
- Add working **search**, **sort**, and **price filtering** functionalities.
- Implement full shopping cart workflow (add, remove, update quantity).
- Store each user’s cart in MongoDB to preserve cart contents after logout.
- Improve error handling and testing across different environments.
- Prepare the system foundation for checkout and order processing (Sprint 3).

---

## 2. System Interaction with Environment

### Operating Environment

- **OS:** Cross-platform (tested on Windows laptops)
- **Frontend:** React + Vite
- **Backend:** Node.js with Express.js
- **Database:** MongoDB Atlas (stores books + cart data)
- **Authentication:** Firebase Authentication (signup, login, password reset)
- **Styling:** CSS
- **Network Mode:** Localhost during development

### Dependencies

| Component | Library/Tool | Purpose |
|----------|--------------|---------|
| Frontend | React, React Router DOM | UI rendering & routing |
| Cart & API | Axios | API calls to backend |
| Backend | Express.js | Backend routing |
| Database | Mongoose | MongoDB modeling |
| Authentication | Firebase | Login, logout, password reset |
| Config | dotenv | Environment variables |

---

## 3. System Architecture

The system continues to follow a **client–server architecture**, but Sprint 2 introduces **data persistence for the cart** and more complex client-side interactions.

### Updated High-Level Architecture

[React Frontend]  
↓ Axios  
[Express.js Backend]  
↓ Mongoose  
[MongoDB Atlas]  
• books collection  
• user_carts collection  

[Firebase Authentication]  
↕ (login, signup, password reset)


### Key Improvements from Sprint 1
- New backend endpoints for persistent cart data.
- Catalogue now supports searching, sorting, filtering.
- Firebase password reset is fully integrated.
- React Context synchronizes cart with backend when a user logs in.

---

## 4. System Decomposition (Updated for Sprint 2)

### Frontend Components

| Component | Description |
|----------|-------------|
| `Navbar` | Displays navigation links, user login status, and cart item count. |
| `CataloguePage` | Fetches books and provides search, sorting, and price filtering. |
| `BookCard` | Shows book info with “Add to Cart” actions. |
| `CartPage` | Displays cart items and manages quantity, removal, and subtotal. |
| `CartContext` | Global cart state; syncs with backend for logged-in users. |
| `SearchBar` | Filters catalogue based on title. |
| `FilterPanel` | Filters catalogue by price range. |
| `SortDropdown` | Sorts books by title or price. |
| `LoginPage` | Firebase login with error messages. |
| `SignupPage` | Firebase registration. |
| `PasswordResetPage` | Sends Firebase password reset link. |

---

### Backend Components

| Module | Description |
|--------|-------------|
| `server.js` | Starts Express server & middleware. |
| `bookRoutes.js` | `/api/books` with search/filter/sort query support. |
| `cartRoutes.js` | `/api/cart` for persistent user cart. |
| `bookController.js` | Retrieves book data from MongoDB. |
| `cartController.js` | Saves, updates, and retrieves user carts. |
| `BookModel.js` | Book schema (title, author, price, image, etc.). |
| `CartModel.js` | Stores cart items for each user ID. |
| `config.js` | Database connection logic. |

---

## 5. CRC Cards (Sprint 2)

### **CartContext**
**Responsibilities:**  
- Store and update cart state.  
- Sync with database when user logs in/out.  
**Collaborators:** `CartPage`, `BookCard`, `cartRoutes.js`

### **CartPage**
**Responsibilities:**  
- Render cart items and totals; allow updates and removal.  
**Collaborators:** `CartContext`, `Navbar`

### **CataloguePage**
**Responsibilities:**  
- Fetch books with search/filter/sort options; render results.  
**Collaborators:** `BookCard`, `SearchBar`, `SortDropdown`, `FilterPanel`

### **CartController**
**Responsibilities:**  
- Save and load cart associated with Firebase user ID.  
**Collaborators:** `CartModel`, `CartContext`

### **PasswordResetPage**
**Responsibilities:**  
- Handle sending Firebase reset email and show confirmation messages.  
**Collaborators:** `FirebaseAuth`

---

## 6. Error and Exception Handling Strategy

| Scenario | Handling Strategy |
|----------|------------------|
| Catalogue not loading | Show UI error message; log details in console for debugging. |
| Incorrect .env setup | Backend logs descriptive warnings. |
| Lost connection to MongoDB | Show fallback UI message; backend returns error response. |
| Invalid price filter input | Reset field and show validation message. |
| Search returns no results | Display “No matching books found.” |
| Firebase login/signup errors | User-friendly popup with specific reason. |

Sprint 2 improved error-handling consistency across frontend and backend.

---

## 7. Environment Setup & Dependencies

### Installation Steps

**Frontend:**
```
cd frontend
npm install
npm run dev
```

**Backend:**
```
cd backend
npm install
npm start
```

### Required Environment Variables
PORT=5001
MONGO_URI=mongodb+srv://dsgrewal_db_user:`eecs_3311@cluster0.mpcrira.mongodb.net`/bookstore-database?retryWrites=true&w=majority&appname=Cluster0

Sprint 2 introduced **standardized `.env` setup** to reduce issues between different team member laptops.

---

## 8. Sprint 2 Enhancements

### Completed in Sprint 2

- Full cart workflow (add/remove/update quantity)
- Persistent user cart saved in MongoDB
- Firebase password reset
- Search bar implemented
- Sorting UI (alphabetical & price) implemented
- Price range filtering UI implemented
- Category browsing layout added
- Cart item count displayed in navbar
- Cross-browser testing performed
- Bug fixes on database/port mismatch

### Still In Progress (End of Sprint 2)

- Sorting logic refinement  
- Filtering logic refinement  
- Backend catalogue loading reliability fix  

### Planned for Sprint 3

- Checkout page  
- Payment workflow  
- Order summary + history  
- Book details page  
- Improved error messages from backend  
- UI polish for catalogue and cart  

---

## 9. Contributors (Sprint 2)

**Dharamveer Grewal** – Implemented full cart system (add/remove/update), integrated navbar cart counter, improved UI interactions, and helped test catalogue logic.

**Ashik Acharya** – Implemented Firebase password reset, fixed backend port conflicts, implemented persistent cart storage, and committed updates for cart synchronization.

**Isha Arif** – Developed search bar, title sorting, price filtering UI, and helped test catalogue rendering across devices.

**Van Le** – Tested the system across Windows/Chrome, assisted debugging book-loading issues, updated Trello test-case checklist, produced Sprint 2 burndown chart, and worked on Sprint 2 documentation.

---

**Document version:** Sprint 2 – November 2025

