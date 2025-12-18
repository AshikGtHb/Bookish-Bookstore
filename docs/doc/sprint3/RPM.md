<h1 align="center"><b>Release Planning Meeting – Sprint 3 (RPM.md)</b></h1>

**Course:** EECS3311 – Software Design  
**Term:** Fall 2025  
**Team Name:** Group AV  
**Sprint:** Sprint 3  
**Sprint Duration:** November 21 – November 30, 2025  

---

## 🧾 Meeting Overview
**Date:** November 21, 2025  
**Duration:** 1 hour  
**Location:** Zoom (with shared Google Docs notes)

**Participants:**  
- Van Le  
- Isha Arif  
- Ashik Acharya  
- Dharamveer Grewal  

All members were present for the planning meeting.

---

## 🏁 Release Goal (Updated for Sprint 3)
Sprint 3 finalizes all remaining functionality required to complete the Online Bookstore and deliver a fully operational, end-to-end shopping experience.

By the end of Sprint 3, users will be able to:

- Update their account information (username, password, address)  
- View **book details** such as summary, author, ISBN, condition, and pricing  
- Add and view **reviews & ratings**  
- Filter books by **price** and by **reviews**  
- Securely **checkout** their shopping cart  
- Complete payment using a **credit card**  
- Receive an **order confirmation**  
- View their **past order history** (persistent storage)  

This sprint will deliver a functional, reliable, and user-friendly interface that meets all course requirements for browsing, searching, navigating, and purchasing books.

---

## 🎯 Sprint 3 Scope (Key Features)

### 📚 Catalogue & Browsing
- Implement **price sorting** and **price-range filtering**  
- Implement the **book details route** (`/book/:id`)  
- Display book metadata including description, ISBN, author, and condition  
- Add a **review system** (submit reviews + display reviews)  
- Enable filtering books by reviews  

### 🛒 Cart & Shopping Flow
- Implement a **secure checkout** system  
- Accept **credit card payments** (Visa & Mastercard)  
- Generate an **order confirmation** page summarizing purchase details  
- Save user orders in MongoDB for **order history**  

### 👤 Account Functions
- Allow users to update their account information  
- Password reset through Firebase remains fully functional  
- Ensure updated profile information automatically reflects in checkout  

---

## Release Strategy (Updated)
To maintain reliability and consistency:

- Continue **iterative development** with visible incremental progress  
- Prioritize tasks based on team capacity and technical dependencies  
- Test new features across multiple devices and environments  
- Use **Trello** for story tracking and GitHub Issues for technical blockers  
- Maintain consistent and polished UI across catalogue, details, and checkout  
- Complete a full integration test before the final demo  

---

## 🗓️ Updated High-Level Release Timeline

| Sprint | Focus | Target Deliverables |
|:------:|--------|--------------------|
| 0 | Project setup & backlog | Repo setup, backlog, personas, mockups |
| 1 | Core infrastructure | Login + Authentication, MongoDB connection, UI skeleton + Demo Video #1 |
| 2 | Book management & cart | Browse/search books, add/remove items, sorting/filtering, persistent cart + Demo Video #2 |
| 3 | Checkout & final release | Checkout, payment, order history, full integration + Demo Video #3 |

Sprint 3 completes the full user purchasing workflow, enabling full release readiness.

---

## 🎥 Demo Video Requirement (Sprint 3)
Sprint 3 will include a **demo video** demonstrating:

- Checkout process  
- Payment workflow  
- Book details page  
- Review system  
- Filtering by price and reviews  
- Account information update  
- Order confirmation + order history  

All team members must appear or narrate at least once.

---

## ⚙️ Tools and Technologies
- **Frontend:** React (Vite), React Router, Axios  
- **Backend:** Node.js, Express.js  
- **Database:** MongoDB Atlas (Mongoose)  
- **Authentication:** Firebase (login, logout, password reset)  
- **Version Control:** Git + GitHub  
- **Project Management:** Trello & GitHub Issues  
- **Testing:** Manual testing + Jest where applicable  
- **Tools:** VS Code, Postman, npm  

---

## Notes
- All Sprint 3 documentation will be stored in `doc/sprint3/`.  
- Updated Product Backlog will be placed in `doc/sprint3/PB.md`.  
- Standups for all members must be posted on GitHub.  
- Burndown chart and schedule diagram will be included as PDFs in `doc/sprint3/`.  
- All team communication continues through Discord, supported by shared Google Docs for meeting notes.  

---

**End of Document**

