# BuyKart

## Motivation
Based on the requests that I got to demonstrate a production-grade full-stack e-commerce system built on the MERN stack.

I decided to create BuyKart—a MERN (MongoDB, Express, React 19, Node.js) based e-commerce application inspired by Myntra. The goal is to demonstrate a premium user shopping experience, global state management using Redux Toolkit, integrated payments with Razorpay, a dedicated administration panel, and secure cookie-based session authentication.

---

## Introduction
It's a good practice to keep a simple and organized architecture. There are various techniques, design patterns, and folder structures that are used by developers for their projects, and it's perfectly fine to have your own unique architecture.

The end goal of the usage of any design or architectural pattern is usually the same:
* **Adding a new requirement should be easy.** (Modular API routers and component-focused frontend design make extension seamless).
* **Completing any new task/requirement should not break any existing features.** (Auth guards, roles-based access controls, and decoupled controllers keep systems independent).
* **It should enable individual development & deployment of features.** (Separating backend controllers from frontend and admin panel layouts ensures parallel development).
* **Components/Modules should be testable without dependencies.** (Database utilities and route services can be isolated for mock validations).

---

## Screenshots
### Web Client & Admin Panel Interfaces

| Frontend Client | Admin Panel |
| :---: | :---: |
| ![BuyKart Home](assets/client_home.png) | ![BuyKart Dashboard](assets/admin_dashboard.png) |

---

## Languages / Frameworks Used
* **React 19 & Vite** (Frontend Client)
* **Redux Toolkit** (Global State Management - Cart, User, Products)
* **Tailwind CSS v4** (Modern Responsive Styles & Shimmer Skeletons)
* **Material UI (MUI)** (Admin Panel Components & Controls)
* **Node.js & Express 5** (API Backend Server)
* **MongoDB & Mongoose** (Database Schema & Aggregations)
* **Razorpay SDK** (Secure Gateway Payments)
* **JWT (JSON Web Tokens) & Cookies** (HttpOnly Secure Session Auth)
* **Bcrypt** (Secure Password Hashing)

---

## How to run the project ?
1. **Clone the project:**
   ```bash
   git clone https://github.com/premd1991/BuyKart.git
   cd BuyKart
   ```
2. **Configure Environment variables:**
   Create a `.env` file inside the `backend/` folder:
   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017
   MONGODB_NAME=BuyKart
   PORT=3000
   JWT_PRIVATE_KEY=your_secure_jwt_secret_key
   RAZORPAY_KEY_ID=your_razorpay_key_id
   RAZORPAY_KEY_SECRET=your_razorpay_key_secret
   ```
3. **Seed the database with sample products:**
   ```bash
   cd backend
   npm install
   npm run seed
   ```
4. **Start the Backend API Server:**
   ```bash
   npm start
   ```
5. **Start the Frontend Client:**
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```
6. **Start the Admin Panel:**
   ```bash
   cd ../admin
   npm install
   npm run dev
   ```

---

## Having trouble ?
If you are having trouble with this project or if you find any bugs, do open a new issue and describe the problem.
Alternatively, you can drop me a mail @ praveen.dangwal1991@gmail.com.

---

## Spread the word!
Liked the project? Just give it a star ⭐️ and spread the word!

## Credits
© Praveen Dangwal | 2026
