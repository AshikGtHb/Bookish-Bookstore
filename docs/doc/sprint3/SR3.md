<h1 align="center"><b>Sprint 3 – Retrospective (SR3.md)</b></h1>

**Course:** EECS3311 – Software Design  
**Term:** Fall 2025  
**Team Name:** Group AV  
**Sprint Duration:** November 21 – November 30, 2025  

---

## 🧑‍🤝‍🧑 Meeting Participants
- Van Le  
- Isha Arif  
- Ashik Acharya  
- Dharamveer Grewal  

---

## 🕓 Meeting Details
- **Dates:** Discussions held throughout *November 21 – November 30, 2025*  
- **Formats:**  
  - 🗣️ **Discord voice calls, Zoom Calls** – review system debugging, testing checkout workflow, validating order storage.  
  - 💻 **Google Docs collaboration** – Planning and documentations.  
  - 🧪 **Browser testing (Chrome, Firefox, Safari)** – verifying book details, checkout flow, and order history across devices.  
- **Main Retrospective Session:** November 30, 2025  
- **Duration:** 1 hour  

---

## 🎯 Sprint Overview
Sprint 3 was focused on completing the **entire purchasing pipeline** and finalizing all major system functionalities.  
This sprint marks the end of the project and delivers a fully operational **Online Bookstore**.

Key objectives achieved:
- End-to-end checkout (from cart → summary → confirmation).  
- Orders saved in MongoDB and shown in **order history**.  
- **Book details page** fully implemented with metadata.  
- **Review system** completed (submit + display).  
- Catalogue updated with **rating filtering**.  
- All account-related functionalities stabilized.

This sprint represented the most integrated phase of the project, requiring frontend, backend, and database layers to work together flawlessly.

---

## 🎬 Features Demonstrated in Sprint 3 Video
The Sprint 3 demo showcased the full shopping life cycle:

### ✔ **Checkout System**
- Order summary page  
- Payment input validation (simulation)  
- Order creation stored in MongoDB  
- Auto-generated order number  
- Transition to final confirmation page  

### ✔ **Order Confirmation & History**
- Confirmation page shows items purchased and totals  
- Past orders view (date, total cost, list of books)  
- Data retrieved using user ID  

### ✔ **Book Details Page**
- Title, author, price, ISBN  
- Description/summary  
- “Write a review” button  
- Full metadata display  

### ✔ **Review System**
- Users can write reviews (rating + comment)  
- Reviews stored in MongoDB  
- Review list displayed per book  
- Catalogue supports filtering by rating  

### ✔ **User Experience Improvements**
- Updated navigation includes “Order History”  
- Error handling on checkout and reviews  
- Stable and consistent UI across all pages  

---

## 🧩 Unfinished Tasks and future improvements
Sprint 3 completed all major planned tasks.  
Testing, Feedback and Future enhancements are possible (not required for this release). 


These items were added to the backlog for potential post-course updates.

---

## 🔄 Practices to Continue
- **Consistent communication on Discord**  
- **Pull-requests with clear messages**  
- **Testing features on multiple browsers** to avoid inconsistent behavior  
- **Dividing work:**  
  - Checkout & backend integration → Dharamveer   
  - Catalogue enhancements + Book Details → Isha  
  - Firebase, Documentation & testing → Ashik
  - Reviews Page & backend integration → Van
      
- **Shared debugging sessions** until problems are resolved  

---

## 🌱 New Practices to Try in Future Projects
- Add automated tests for checkout and reviews to reduce manual testing overhead  
- Start UI polish earlier to avoid styling issues in the last days  
- More modular backend structure (dedicated service layers)  
- Include early user feedback rounds before integrating major features  

---

## ⚠️ Practices to Stop or Improve
- Avoid last-minute fixes which can unexpectedly break components  
- Reduce long debugging chains without logs—add more backend console messages  
- Do not rely only on a single system for testing  
- Ensure early synchronization of dev branches to prevent merge hesitations  

---

## 🌟 Best and Worst Experiences
### **Best Experience**
Seeing the **entire checkout system** working end-to-end — cart → summary → payment → confirmation → order history was extremely rewarding.  
The team also enjoyed watching reviews appear instantly on the book details page.

### **Worst Experience**
The review form and review list initially had inconsistent rendering timing, causing confusion.  
Checkout also required multiple tests to ensure totals, order numbers, and user IDs matched correctly.  
However, debugging these issues strengthened team coordination.

---

## 🧾 Summary
Sprint 3 successfully delivered all remaining required functionalities for the **Online Bookstore**, completing the entire user journey from browsing → selecting → reviewing → purchasing.

The project is now:
- Fully functional  
- Stable across browsers  
- Properly documented  
- Ready for final submission and evaluation  

Every planned task for Sprint 3 was completed, and the team demonstrated strong collaboration from start to end.

**Document Version:** *SR3.md – November 2025*

---
