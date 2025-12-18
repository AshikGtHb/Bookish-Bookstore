<h1 align="center"><b>Release Planning Meeting – Sprint 2 (RPM.md)</b></h1>

**Course:** EECS3311 – Software Design  
**Term:** Fall 2025  
**Team Name:** Group AV  

---

## 🧾 Meeting Overview
**Date:** November 4, 2025  
**Duration:** 1 hour  
**Location:** Virtual (Discord voice call + Google Docs collaboration)

**Participants:**  
- Van Le  
- Isha Arif  
- Ashik Acharya  
- Dharamveer Grewal  

---

## 🏁 Release Goal (Updated for Sprint 2)
The goal of Sprint 2 is to build the **core shopping workflow** of the Online Bookstore, expanding on the structure created in Sprint 1.  
This sprint focuses on making the catalogue interactive, functional, and connected to the user's cart.

By the end of Sprint 2, users should be able to:
- Browse books by category  
- Search for books  
- Sort and filter books  
- Add, remove, and update items in their cart  
- Reset passwords through Firebase  
- Keep their cart items saved even after logging out  

This sprint lays the foundation for the **checkout + payment workflow** that will be completed in Sprint 3.

---

## 🎯 Sprint 2 Scope (Key Features)

### 📚 Catalogue & Browsing
- Build interactive catalogue page with live layout  
- Implement category browsing  
- Implement title/author search  
- Implement price sorting and **price-range filters**  
- Prepare frontend structure for book details and future review system  
- Connect catalogue page to backend endpoints *(once database access is stable)*

### 🛒 Cart & Shopping Flow
- Add book to cart  
- Remove book from cart  
- Update quantity  
- Display total, subtotal, and item count in navbar  
- Save cart state to user account (persistent storage)

### 👤 Account Functions
- Password reset through Firebase (fully functional)  
- Improved login/logout consistency  
- Fix differences between user sessions on different machines

---

## Release Strategy (Updated)
- Continue **iterative development** with visible progress each sprint  
- Prioritize tasks based on team capacity and blockers  
- Test features on multiple devices/environments to avoid inconsistent behaviour  
- Each member contributes to both frontend and backend work as needed  
- Use Trello for story tracking and GitHub Issues for technical problems  
- Maintain consistent UI across catalogue and cart pages

---

## 🗓️ Updated High-Level Release Timeline

| Sprint | Focus | Target Deliverables |
|:------:|--------|--------------------|
| 0 | Project setup & backlog | Repo setup, backlog, personas, mockups |
| 1 | Core infrastructure | Login + Authentication, MongoDB connection, UI skeleton + **Demo Video #1** |
| 2 | Book management & cart | Browse/search books, add/remove items, sorting/filtering, persistent cart + **Demo Video #2** |
| 3 | Checkout & final release | Checkout, payment, order history, full integration + **Demo Video #3** |

---

## 🎥 Demo Video Requirement
Sprint 2 will include a **3-minute demo video** showing:
- Catalogue browsing  
- Search and sorting functionality  
- Add/remove/update cart  
- Password reset  
- Persistent cart behaviour  

All members must appear or narrate at least once.

---

## ⚙️ Tools and Technologies
- **Frontend:** React (Vite), React Router, Axios  
- **Backend:** Node.js, Express.js  
- **Database:** MongoDB Atlas (via Mongoose)  
- **Auth:** Firebase Authentication (password reset, login/logout)  
- **Version Control:** Git + GitHub  
- **Project Management:** Trello, GitHub Issues, Discord  
- **Testing:** Manual + Jest (as needed)  
- **Development Tools:** VS Code, Postman, npm  

---

## Notes
- All Sprint 2 documentation will be stored in `doc/sprint2/`.  
- Product backlog will be updated in `doc/sprint2/PB.md`.  
- Standups for all members must be posted on GitHub.  
- Burndown chart and schedule diagram will be included as PDFs in `doc/sprint2/`.  
- Communication continues through Discord with shared notes prepared in Google Docs.  

