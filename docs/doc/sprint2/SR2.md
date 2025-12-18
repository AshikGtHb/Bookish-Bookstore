<h1 align="center"><b>Sprint 2 – Retrospective (SR2.md)</b></h1>

**Course:** EECS3311 – Software Design  
**Term:** Fall 2025  
**Team Name:** Group AV  
**Sprint Duration:** November 4 – November 17, 2025  

---

## 🧑‍🤝‍🧑 Meeting Participants
- Van Le  
- Isha Arif  
- Ashik Acharya  
- Dharamveer Grewal  

---

## 🕓 Meeting Details
- **Dates:** Discussions held throughout *November 4 – November 17, 2025*  
- **Formats:**  
  - 🗣️ **Discord voice calls** – debugging catalogue issues, reviewing cart logic, planning documentation.  
  - 💻 **Google Docs collaboration** – drafting SR2, PB.md updates, sprint2.md, and standups.  
  - 🧪 **Local testing (Windows & macOS)** – verifying cart state, catalogue loading, and routing errors across devices.  
- **Main Retrospective Session:** November 17, 2025  
- **Duration:** 1 hour  

---

## 🎯 Sprint Overview
Sprint 2 focused on completing the **entire book browsing system** and implementing a **fully functional shopping cart** with persistent state.  

The sprint was challenging due to:
- Port conflicts between frontend and backend  
- Database connection problems caused by incorrect .env settings and blocked API requests  
- Inconsistent catalogue loading behavior across different environments  
- Ensuring cart state persisted even after logout  

Despite obstacles, the team successfully demonstrated:
- Real-time catalogue rendering with sorting & filtering  
- Complete cart operations (add, remove, update quantity)  
- Automatic subtotal and total updates  
- Saved cart state after re-login  
- Continuous API communication with MongoDB  

Sprint 2 marks a major milestone: the Bookstore now supports **full product browsing and shopping interactions**.

---

## 🎬 Features Demonstrated in Sprint 2 Video
The Sprint 2 demo showcased the following:

### ✔ **Catalogue System**
- Dynamic loading of books from MongoDB  
- Search by title and author  
- Filter by price range  
- Sort by price (Low→High and High→Low)  
- Responsive catalogue layout with all book metadata  

### ✔ **Cart System**
- Add to Cart with live notifications  
- Remove from cart  
- Update quantity  
- Subtotal + total calculations  
- Cart badge count synced with cart contents  
- Persistent cart saved to MongoDB and restored on login  

### ✔ **User Experience Improvements**
- Real-time front-end updates  
- Updated navigation reflecting logged-in/logged-out states  
- Error handling for catalogue API calls  
- Ports standardized to avoid CORS  

### ✔ **Documentation Prepared**
- Burndown chart created  
- sprint2.md, SR2.md, PB.md updated  
- New standups posted on GitHub  

---

## 🧩 Unfinished Tasks and New User Stories
Some features were started but not fully completed, and will continue into Sprint 3:

| ID | User Story | Description |
|----|-------------|--------------|
| **US-6** | Book Details Page | Details page layout not completed; link from catalogue to detailed view needs implementation. |
| **US-7** | Reviews & Ratings | UI placeholders exist; feature logic planned for Sprint 3. |
| **US-11–14** | Checkout + Payment | Checkout, credit card payment, PayPal, and order confirmation scheduled for Sprint 3. |
| **US-18** | Order History | Requires completion of checkout pipeline first. |
| **US-19** | Saved Addresses | Part of checkout workflow; to be implemented in Sprint 3. |

These stories have been re-prioritized and added to **PB.md** for Sprint 3 planning.

---

## 🔄 Practices to Continue
- **Daily/near-daily communication on Discord**  
- **Splitting tasks by strengths:**  
  - Backend + cart logic → Dharamveer  
  - Authentication + persistence → Ashik  
  - Filters + search → Isha  
  - Documentation + cross-environment testing → Van  
- **Rapid debugging sessions as a team** (especially during MongoDB and port issues)  
- **Consistent Git commits with identifiable message tags (e.g., US-8, US-10)**  

---

## 🌱 New Practices to Try Next Sprint
- **Add automated Postman tests** for API routes  
- **Perform team-wide test before demo day**  
- **Start checkout workflow earlier in Sprint 3** to avoid last-minute payment integration pressure  
- **Document environment setup more clearly** to avoid port and CORS confusion  

---

## ⚠️ Practices to Stop or Improve
- Stop pushing untested code directly to `main` — enforce feature branches  
- Avoid switching ports late in the sprint unless necessary  
- Reduce reliance on manual testing; begin writing small unit tests  
- Prevent backend/frontend from drifting out of sync (route names, API paths)  

---

## 🌟 Best and Worst Experiences
### **Best Experience**
Watching the cart system update in real-time — adding items, removing them, updating quantities, and seeing totals refresh smoothly — was a huge win.  
The team was excited to see persistent cart storage working across logout/login.

### **Worst Experience**
MongoDB connection and catalogue loading issues slowed down progress.  
Different machines showed different errors (blocked API requests, missing data, axios fetch failures), resulting in lost hours debugging.  
However, resolving this strengthened our backend understanding.

---

## 🧾 Summary
Sprint 2 successfully delivered all major **browsing and cart functionalities**, transforming the Bookstore into a fully interactive shopping system.  

Although a few features (book details, checkout, order history) remain for Sprint 3, the team is well-positioned to complete them with the foundational systems now in place.  

The project is on track, with all documentation, burndown charts, and updates properly prepared for submission.

**Document Version:** *SR2.md – November 2025*

---
