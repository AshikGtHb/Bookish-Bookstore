<h1 align="center"><b>Sprint 1 – Retrospective (SR1.md)</b></h1>

**Course:** EECS3311 – Software Design  
**Term:** Fall 2025  
**Team Name:** Group AV  
**Sprint Duration:** October 24 – November 3, 2025  

---

## 🧑‍🤝‍🧑 Meeting Participants
- Van Le  
- Isha Arif  
- Ashik Acharya  
- Dharamveer Grewal  

---

## 🕓 Meeting Details
- **Dates:** Multiple discussions between *October 24 – November 3, 2025*  
- **Formats:**  
  - 🗣️ **Discord voice calls** – used for planning, assigning user stories, debugging, and checking progress.  
  - 💻 **Google Docs collaboration** – for drafting documents (*RPM.md*, *sprint1.md*, *SR1.md*, *standups*).  
  - 🧪 **In-person lab sessions** – for final UI adjustments, integration testing, and preparing the demo recording.  
- **Main Retrospective Discussion:** November 3, 2025 (after video demo).  
- **Duration:** 1 hour  

---

## 🎯 Sprint Overview
Sprint 1 focused on establishing the **core structure** of the Online Bookstore system and completing **authentication features** through Firebase.  
The team successfully implemented a functional homepage, login and signup forms, and navigation between pages.  
The system now supports real-time user authentication and a structured layout ready for catalogue data integration.  

This sprint built the foundation for all future sprints, setting up the full **MERN + Firebase architecture** and ensuring backend connectivity through Express and MongoDB.

---

## 🎬 Features Demonstrated in Sprint 1 Video
During the **3-minute demo recording**, the team showcased the following completed and partial features:

1. **Homepage & Navigation** – A functional, responsive interface with clear navigation between key pages (*Home, Catalogue, Cart, Login/Signup*).  
2. **User Authentication** –  
   - Working **Signup** and **Login** forms using Firebase Authentication.  
   - Confirmation message shown upon successful account creation.  
   - Login validation and session maintenance functioning correctly.  
   - **Logout button visible** but backend disconnection logic to be completed in Sprint 2.  
3. **Catalogue Page Prototype** – Implemented a dynamic layout displaying sample books with **images, titles, authors, and prices**. Includes **filter sections (Price, Reviews)** and a **dropdown to sort by title or category** (e.g., *Fiction, Non-fiction*). Currently uses **temporary static data**, with database integration scheduled for Sprint 2.  
4. **Cart Placeholder** – Navigation and structure prepared for “Add to Cart” functionality to be connected later.  
5. **Error Handling UI (Partially Shown)** – Basic validation messages exist for incorrect login credentials, though not demonstrated in the video. This will be shown in Sprint 2’s demo.  

---

## 🧩 Unfinished Tasks and New User Stories
The following items were planned for Sprint 1 but remain **partially implemented** or are **scheduled for refinement** in Sprint 2:

| ID | User Story | Description |
|----|-------------|--------------|
| **US-1** | Browsing Books / Catalogue Display | Catalogue page currently shows sample books with images, titles, authors, and prices using static data. Dynamic population from MongoDB will be implemented in Sprint 2. |
| **US-4** | Filter Books by Price Range | UI filter sections (Price, Reviews) are visible, but filtering logic is not yet functional. |
| **US-5** | Sort Books by Price / Title | Dropdown is present and responsive, but sorting logic is limited to placeholder behavior. |
| **US-8** | Add to Cart Functionality | “Add to Cart” structure exists and navigation to the Cart page works; adding items and total-cost updates will be finished in Sprint 2. |
| **US-16 / US-17** | Login / Logout Functionality | Login via Firebase works successfully; however, logout logic and error-message display for invalid credentials still need to be finalized. |

These stories will remain active in **PB.md** and be reprioritized for **Sprint 2 planning and implementation**.

---

## 🔄 Practices to Continue
- **Active collaboration:** The combination of Discord calls and in-person lab work proved efficient for debugging and code reviews.  
- **Shared version control discipline:** Frequent Git commits with clear messages improved team coordination.  
- **Frontend-backend integration checks:** Regular testing ensured Firebase and Express connected properly before the demo.  
- **Documentation updates:** The team maintained strong documentation habits through Google Docs and GitHub.  

---

## 🌱 New Practices to Try Next Sprint
- **Add mid-sprint progress meetings:** A brief 10-minute check-in midway through the sprint to avoid last-minute merging issues.  
- **Demonstrate all user stories in the next demo:** Ensure each acceptance criterion (like failed login alerts) is visually shown in the recorded video.  
- **Centralize CSS styles:** Reduce redundant component-level styles to maintain visual consistency.  
- **Begin backend data seeding early:** Populate the book catalogue sooner to allow testing of “Add to Cart” and filtering features.  

---

## ⚠️ Practices to Stop or Improve
- Avoid leaving UI components partially connected (e.g., Logout button) without backend link testing.  
- Limit direct edits on the `main` branch; continue enforcing pull requests for cleaner merges.  
- Prevent last-minute environment changes — Node version mismatches caused initial build delays.  

---

## 🌟 Best and Worst Experiences
**Best Experience:**  
The most rewarding moment was watching the Firebase signup and login flow function successfully during the demo recording.  
Seeing user authentication work end-to-end validated our system design and boosted confidence in the project structure.  

**Worst Experience:**  
The biggest challenge was aligning Node.js, Vite, and Firebase configurations across all members’ environments.  
A few merge conflicts and package version mismatches consumed extra debugging time, and the error-message validation could not be demonstrated live.  

---

## 🧾 Summary
Sprint 1 established the **groundwork** for the Bookstore’s architecture and verified that **core authentication** is functioning properly.  
Although some visual and functional details (catalogue content, logout logic, error display) will roll over into Sprint 2, the team achieved the main goal of delivering a **working front-end** and **secure authentication flow**.  

The next sprint will focus on completing the cart system, populating the catalogue, and connecting the backend to MongoDB data for full dynamic display.  

**Document Version:** *SR1.md – November 2025*

---
