# System Design Document – Sprint 3

## 1. Overview & Objectives

This document describes the final system architecture and design after **Sprint 3** of the Online Bookstore project.  
During this sprint, the application expanded beyond catalogue and cart functionality to include **checkout**, **order confirmation**, **order history**, **book details**, and a complete **review system**.

Sprint 3 marks the completion of all major features required for the final release.

### Goals (Sprint 3)

- Implement a secure, functional checkout workflow.
- Generate and store orders in MongoDB.
- Display full order history for each authenticated user.
- Add book details page with metadata (title, author, description, ISBN, price).
- Implement review submission and review display for each book.
- Add review-based filters to catalogue.
- Finalize account update features and error handling.
- Ensure system stability and integration across all frontend and backend modules.

---

## 2. System Interaction with Environment

### Operating Environment

- **Frontend:** React + Vite  
- **Backend:** Node.js with Express.js  
- **Database:** MongoDB Atlas (stores books, carts, orders, reviews)  
- **Authentication:** Firebase Authentication  
- **Styling:** CSS  
- **Execution Mode:** Browser-based web application  
- **Network Mode:** Localhost during development  

### Tested Browsers

- Google Chrome (primary)
- Firefox
- Safari

### Dependencies

| Component | Library/Tool | Purpose |
|----------|--------------|---------|
| Frontend | React, React Router DOM | UI rendering & routing |
| API Calls | Axios | Communicating with backend |
| Backend | Express.js | Route handling & API middleware |
| Database | Mongoose | MongoDB modeling & validation |
| Authentication | Firebase | Login, logout, password reset |
| Config | dotenv | Environment variables |
| Reviews | Custom React components | Review submission & display |
| Checkout | React components + backend validation | Processing and storing orders |

---

## 3. System Architecture

The system continues to follow a **client–server REST architecture**, but Sprint 3 introduces additional backend collections (orders, reviews) and frontend pages.

### Updated High-Level Architecture

[React Frontend]  
↓ Axios  
[Express.js Backend]  
↓ Mongoose  
[MongoDB Atlas]  
• books collection  
• user_carts collection  
• orders collection  
• reviews collection  

[Firebase Authentication]  
↕ (login, signup, password reset)


### Key Improvements from Sprint 2
- New backend endpoints: `/api/reviews`, `/api/orders`
- Checkout workflow implemented end-to-end
- Order confirmation page implemented
- Persistent order history added
- Book details page now dynamic and retrieval-based
- Review system fully integrated (submit + read)
- Catalogue filters now include ratings

---

## 4. System Decomposition (Updated for Sprint 3)

### Frontend Components

| Component | Description |
|----------|-------------|
| `BookDetailsPage` | Fetches a single book’s metadata and displays full details (author, ISBN, description, price). |
| `ReviewForm` | Allows user to submit reviews (rating + comment). |
| `ReviewsList` | Displays all reviews stored for a specific book. |
| `OrderHistoryPage` | Fetches user’s past orders from backend and renders them. |
| `OrderConfirmationPage` | Displays order number, itemized list, and total after checkout is completed. |
| `CheckoutPage` | Shows final summary, collects payment details (validation-only), and sends checkout request. |
| `CataloguePage` | Updated with filtering by price and rating. |
| `CartPage` | Hands off current items to the checkout system. |
| `Navbar` | Includes navigation to account settings and order history. |
| `AccountUpdatePage` | Allows updating username and password. |

---

### Backend Components

| Module | Description |
|--------|-------------|
| `reviewRoutes.js` | Routes for posting & retrieving book reviews. |
| `reviewController.js` | Business logic for saving and loading reviews. |
| `ReviewModel.js` | Schema for reviews (rating, comment, bookID, userID). |
| `orderRoutes.js` | Routes for checkout and retrieving past orders. |
| `orderController.js` | Validates incoming orders, saves them, and generates order numbers. |
| `OrderModel.js` | Stores orders for each user. |
| `bookRoutes.js` | Includes new endpoints for detailed book information. |
| `cartRoutes.js` | Maintains persistent cart between sessions. |
| `server.js` | Main Express server configuration. |
| `config.js` | MongoDB connection logic. |

---

## 5. CRC Cards (Sprint 3)

### **OrderController**
**Responsibilities:**  
- Validate and process checkout  
- Generate unique order number  
- Save order to database  

**Collaborators:** `OrderModel`, `CartContext`, `CheckoutPage`

---

### **ReviewController**
**Responsibilities:**  
- Accept and store new reviews  
- Fetch all reviews for a given book  

**Collaborators:** `ReviewModel`, `BookDetailsPage`

---

### **CheckoutPage**
**Responsibilities:**  
- Render purchase summary  
- Validate user payment fields (client-side)  
- Trigger backend checkout  

**Collaborators:** `CartPage`, `OrderController`

---

### **OrderHistoryPage**
**Responsibilities:**  
- Retrieve all orders belonging to the authenticated user  
- Render order details (order number, books purchased, total)  

**Collaborators:** `OrderController`, `Navbar`

---

## 6. Error and Exception Handling Strategy

| Scenario | Handling Strategy |
|----------|------------------|
| Checkout submission fails | Backend returns error; frontend shows “Checkout failed” message with retry option. |
| Invalid review input | Frontend requires rating + comment; backend validates again. |
| No book details found | Display fallback “Book not found” message. |
| Network/API failure | UI shows “Service unavailable.”; console logs internal error. |
| User not authenticated | Redirect to Login page for restricted routes. |
| Failed order fetch | Display “No past orders found” or backend error message. |

Sprint 3 extended error handling across checkout and review modules.

---

## 7. Environment Setup & Dependencies

### Installation Steps

**Frontend**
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

---
## 8. Sprint 3 Enhancements
Completed in Sprint 3

- Book details page with full metadata.

- Review system (add + display reviews).

- Checkout page implemented.

- Credit card payment.

- Order confirmation navigation.

- Orders stored in database.

- Order History page with order number, purchased books, and total cost.

- Filtering books by review rating (optional).

- UI updated for improved navigation between catalogue, details, and checkout

---
## 9. Contributors (Sprint 3)
**Dharamveer Grewal** – Implemented checkout workflow, credit card payment processing, order confirmation, and order history functionality.

**Isha Arif** – Implemented book details page route, UI, filtering enhancements, and connected review section.

**Ashik Acharya** – Updated system documentation, maintained PB.md and sprint3.md, updated System Design document, improved organization of Trello tasks, and handled planning + retrospective documentation.

**Van Le** – Implemented and tested review system, integrated reviews into book details page, assisted testing across devices, and updated burndown chart and schedule analysis.

---

**Document Version:** Sprint 3 – December 2025
