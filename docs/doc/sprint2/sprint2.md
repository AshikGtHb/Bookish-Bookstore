<h1 align="center"><b>Sprint 2 – Planning Meeting (sprint2.md)</b></h1>

**Course:** EECS3311 – Software Design  
**Term:** Fall 2025  
**Team Name:** Group AV  

---

## 🧾 Meeting Overview
**Date:** November 4, 2025  
**Duration:** 1 hour  
**Location:** Virtual (Discord call + collaborative notes)  

---

## 👥 Participants
- Van Le  
- Isha Arif  
- Ashik Acharya  
- Dharamveer Grewal  

---

## 🏁 Sprint Goal
The goal of Sprint 2 is to implement **book browsing features** and a fully functional **shopping cart system**, allowing users to:  

- Browse books retrieved from MongoDB  
- Search and filter books (title, author, price range)  
- Sort books by price  
- Add, update, and remove items from the cart  
- Persist cart state across sessions  

This sprint moves the project from basic authentication to complete shopping interactions necessary for checkout in Sprint 3.

---

## 🕒 Team Capacity
- **Sprint Duration:** 2 weeks  
- **Team Members:** 4  
- **Estimated Hours per Member:** 15–18 hours/week  
- **Total Team Capacity:** ~100 hours  
- **Notes:** One member focused heavily on backend + persistence; another focused on cart logic; others contributed to testing, filters, UI components, and documentation.

---

## 📘 User Stories Selected for Sprint 2

### 🧭 User Story 1 – Catalogue Display
**As an unregistered user, I want to view a list of available books so that I can choose which one to buy.**  

**Acceptance Criteria:**  
- Catalogue displays all book information from the database  
- At least 20 books visible after load  

---

### 🔍 User Story 2 – Search by Title
**As a user, I want to search for books by title so that I can quickly find what I’m looking for.**  

**Acceptance Criteria:**  
- Search bar filters books dynamically based on title  

---

### 🖋 User Story 3 – Search by Author
**As a user, I want to search for books by author so that I can find books by a specific writer.**  

**Acceptance Criteria:**  
- Search results include only books matching the author name  

---

### 💰 User Story 4 – Price Range Filter
**As a user, I want to filter books by price range so that I can stay within budget.**  

**Acceptance Criteria:**  
- User can select min/max price  
- Catalogue updates accordingly  

---

### 🔽 User Story 5 – Sort by Price
**As a user, I want to sort books by price so that I can view the cheapest or most expensive options first.**  

**Acceptance Criteria:**  
- Sort options include **Low → High** and **High → Low**  

---

### 🛒 User Story 8 – Add to Cart
**As a user, I want to add a book to my cart so that I can buy it later.**  

**Acceptance Criteria:**  
- “Add to Cart” updates cart count and subtotal  

---

### ❌ User Story 9 – Remove Item
**As a user, I want to remove a book from my cart so that I don’t pay for it.**  

**Acceptance Criteria:**  
- Removing the item immediately updates totals  

---

### 🔢 User Story 10 – Update Quantity
**As a user, I want to change quantity so that I can buy multiple copies.**  

**Acceptance Criteria:**  
- Changing quantity adjusts price automatically  

---

### 💾 Cart Persistence (Extended from Sprint 1 Stories 15–17)
**Goal:** Cart state should remain even after logout/login.  

**Acceptance Criteria:**  
- Cart stored in MongoDB per user  
- Reloading the cart restores items correctly  

---

## 🧩 Task Breakdown

| User Story | Task | Assigned To |
|-----------|------|-------------|
| 1 | Catalogue Data Loading (MongoDB → Backend → Frontend) | Dharamveer Grewal |
| 2 | Search by Title | Isha Arif |
| 3 | Search by Author | Isha Arif |
| 4 | Filter by Price Range | Isha Arif |
| 5 | Sort by Price | Isha Arif |
| 8 | Add to Cart | Dharamveer Grewal |
| 9 | Remove from Cart | Dharamveer Grewal |
| 10 | Update Quantity | Dharamveer Grewal |
| — | Persist Cart to Database (Save/Load Cart State) | Ashik Acharya |
| — | Authentication consistency, password reset updates | Ashik Acharya |
| — | Testing on Windows Chrome + verifying catalogue/cart behavior | Van Le |
| — | Preparing burndown chart + documentation (PB.md update, SR2.md, sprint2.md) | Van Le |
| — | Overall integration testing and debugging | Everyone |

---

### 📌 Prioritization
All selected Sprint 2 stories are classified as:

- **High Priority (P1):** Catalogue display, cart operations, cart persistence  
- **Medium Priority (P2):** Search and filter enhancements  

---

## ✅ Definition of Done
A story is considered **done** when:

- Frontend and backend changes are implemented  
- Book data loads correctly from MongoDB  
- Search, filter, and sort interactions work in real-time  
- Cart updates (add/remove/change quantity) update totals accurately  
- Cart state persists across logout and login  
- All features pass functional testing across team members’ environments  
- Documentation and burndown chart are updated  
- The feature is demonstrated successfully in the **Sprint 2 demo video**  

---

**End of Document**
