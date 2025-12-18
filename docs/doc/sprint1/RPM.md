<h1 align="center"><b>Release Planning Meeting (RPM.md)</b></h1>

**Course:** EECS3311 – Software Design  
**Term:** Fall 2025  
**Team Name:** Group AV  

---

## 🧾 Meeting Overview
**Date:** October 24, 2025  
**Duration:** 1 hour  
**Location:** Virtual (Discord voice chat and Google Docs collaboration)  

**Participants:**  
- Van Le  
- Isha Arif  
- Ashik Acharya  
- Dharamveer Grewal  

---

## 🏁 Release Goal
Develop a fully functional **online bookstore application** that allows users to browse, search, and purchase books online with secure authentication, a responsive user interface, and an integrated MongoDB backend.  

The release aims to deliver a seamless **end-to-end shopping experience**, from browsing to checkout, implemented incrementally across multiple sprints using Agile Scrum practices.  
The project emphasizes maintainable architecture, secure data handling, and usability across desktop and mobile environments.

---

## 🎯 Scope (Key Features)

For **Sprint 1**, development will focus on two main areas: **Product Catalog** and **User Authentication**.

### 📚 Product Catalog
- Display a list of available books on the catalog page using React.
- Each book shows title, author, price, and ISBN.
- Implement “Add to Cart” functionality that updates shared state between the Catalog and Cart pages.
- Maintain consistent layout, navigation, and styling across components.
- Connect frontend to backend `/api/products` endpoint for book data retrieval.

### 🔐 User Authentication
- Implement secure login and registration functionality.  
- Hash user passwords using **bcrypt** before storage.  
- Store user details (**username**, **email**, **hashed password**) in **MongoDB Atlas**.  
- Provide input validation and clear error messages for invalid credentials.  
- Generate **JSON Web Tokens (JWT)** for authenticated sessions.  
- Use Express middleware to protect private routes by verifying JWTs from request headers.

---

## Release Strategy
- **Incremental development** over four sprints.  
- **Regular standups**, sprint reviews, and retrospectives documented on GitHub.  
- **Continuous integration and testing** after each feature merge.  
- **Shared ownership** — all members contribute to frontend, backend, and database components.  
- **Trello board** maintained throughout to visualize progress and blockers.

---

## 🗓️ High-Level Release Timeline

| Sprint | Focus | Target Deliverables |
|:------:|--------|--------------------|
| 0 | Project setup & backlog | Repository setup, backlog, personas, Trello board, and mockups |
| 1 | Core infrastructure | Login and Authentication system, MongoDB connection, basic User Interface + **Demo Video #1** |
| 2 | Book management & cart | Browse/search books, add/remove items, price sorting + **Demo Video #2**  |
| 3 | Checkout & final release | Payment, order history, final integration, documentation + **Demo Video #3** |

---

## 🎥 Demo Video Requirement
Each sprint will include a **short demo video (~3 minutes)** showcasing the features completed during that sprint.  
- Every team member will appear or narrate at least once.  
    

---

## ⚙️ Tools and Technologies
- **Languages:** JavaScript (ES6+), HTML, CSS  
- **Frameworks & Libraries:** React (Vite + React Router, Axios), Node.js + Express.js  
- **Database:** MongoDB (Atlas) with Mongoose  
- **Version Control:** Git + GitHub (branching workflow with PR reviews)  
- **Collaboration & Project Management:** Trello (task tracking), GitHub Issues (bug tracking), Google Docs (meeting notes), Discord (team communication)  
- **Testing:** Jest (unit testing)  
- **Development Tools:** Visual Studio Code, Postman, npm  

---

## Notes
- All documentation will be maintained in `doc/sprint1/` and updated each sprint.  
- Trello and GitHub Issues will serve as the primary tracking tools.  
- Code branches will remain active until grading is complete.  
- Communication will primarily occur on **Discord**, supplemented by Google Docs for shared notes.  

---
