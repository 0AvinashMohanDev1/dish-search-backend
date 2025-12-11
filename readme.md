Great! Here is an upgraded **professional-style README.md** with badges, a cleaner structure, and an optional architecture diagram section.

---

# 🍽️ Dish Search Backend (Express + MySQL2)

![Node](https://img.shields.io/badge/Node.js-18.x-green?logo=node.js)
![Express](https://img.shields.io/badge/Express.js-Backend-lightgrey?logo=express)
![MySQL](https://img.shields.io/badge/MySQL-Database-blue?logo=mysql)
![License](https://img.shields.io/badge/License-MIT-yellow)
![Status](https://img.shields.io/badge/Status-Active-success)

A clean and modular **restaurant dish search API**, built using **Express** and **MySQL2**.
Allows users to search restaurants based on **dish name (partial match)** and a **mandatory price range**.

---

## 📌 Features

* Live Link
[visit backend](https://dish-search-backend.onrender.com/search/dishes?name=biryani&minPrice=150&maxPrice=300)

* Search API:
  `GET /search/dishes?name=<name>&minPrice=<min>&maxPrice=<max>`
* Partial & case-insensitive dish name matching
* Returns **top 10 most ordered dishes**
* Includes restaurant info, dish price, order count
* Clean folder structure with separated queries and routes

---

## 📁 Project Structure

```
project/
│
├── seed/                       # SQL seed files for database setup
│   └── seed.sql
│
├── src/
│   ├── config/                 # App configuration files
│   │   └── env.js              # Loads and manages environment variables
│   │
│   ├── db/                     # Database connection & pooling
│   │   └── connection.js
│   │
│   ├── middleware/             # App-level or route-level middlewares
│   │   └── auth.js             # Example: request authentication middleware
│   │
│   ├── routes/                 # Application routes
│   │   └── search/
│   │       ├── helper.js       # Query logic for searching dishes
│   │       ├── index.js        # Route index/exports
│   │       └── routes.js       # Defines search endpoints
│   │
│   ├── app.js                  # Initializes Express app, middleware, routes
│   └── server.js               # Starts the server & handles port config
│
├── .env                        # Environment variables
├── package.json                # Project dependencies & scripts
├── package-lock.json
└── readme.md                   # Project documentation
```

---

## 🔧 Environment Setup

Create a `.env` file:

```env
PORT=3000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=dish_search_db
DB_CONNECTION_LIMIT=10
```

---

## 🗄️ Database Setup

Run the SQL seed file to create the database and sample data:

```bash
mysql -u root -p < seed.sql
```

---

## 📦 Install Dependencies

```bash
npm install
```

---

## ▶️ Start Server

Production mode:

```bash
npm start
```

Development mode:

```bash
npm run dev
```

---

## 🔍 API Usage

### Request

```
GET http://localhost:3000/search/dishes?name=biryani&minPrice=150&maxPrice=300
```

### Success Response

```json
{
  "status": true,
  "message": "Success",
  "data": {
    "restaurants": [
      {
        "restaurantId": 1,
        "restaurantName": "Hyderabadi Spice House",
        "city": "Hyderabad",
        "dishName": "Chicken Biryani",
        "dishPrice": 220,
        "orderCount": 40
      },
      ...
    ]
  }
}
```

---

## ❗ Error Responses

### Missing price range

```json
{
  "status": false,
  "message": "minPrice and maxPrice are required",
  "data": null
}
```

### Invalid price values

```json
{
  "status": false,
  "message": "Invalid price values",
  "data": null
}
```

### minPrice > maxPrice

```json
{
  "status": false,
  "message": "minPrice cannot be greater than maxPrice",
  "data": null
}
```

## 🟢 Output when MySQL is working
```
✓ MySQL connected successfully!
🚀 Server running on http://localhost:3000
```
---

## 🔴 Output when MySQL is NOT working
```
❌ MySQL Connection Failed:
getaddrinfo ENOTFOUND <database host address>
```
---

And then the server stops .

---

## 🧩 Architecture Overview

```
Client → Express Router → Query Helper → MySQL Database → Response
```

---

## 📚 Tech Stack

* Node.js (Express)
* MySQL2
* dotenv
* nodemon (dev environment)

---

## 📝 License

MIT License — feel free to modify and use.

---
