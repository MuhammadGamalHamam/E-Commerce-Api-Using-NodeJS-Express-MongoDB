# ECommerceNodeJsApi

> REST API for an e-commerce store: products, categories, and user accounts, built with Node.js, Express, and MongoDB.

![Node.js](https://img.shields.io/badge/Node.js-Express%204-339933)
![Express](https://img.shields.io/badge/Express-4.17-000000)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose%205-47A248)
![JWT](https://img.shields.io/badge/Auth-JWT-000000)

## What is it?

A small REST API that powers an e-commerce store: user accounts with login, a product catalog, and categories - all stored in MongoDB and served over HTTP with Express.

## Features

- User signup and login with JWT tokens
- Product catalog - list, create, update, and delete products
- Categories - list, create, update, and delete categories
- MongoDB models for users, products, and categories

## Tech stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Web framework | Express 4.17.1 |
| Database | MongoDB via Mongoose 5.9.12 |
| Auth | JSON Web Tokens (`jsonwebtoken` 8.5.1) |
| Passwords | `bcrypt-nodejs` 0.0.3 |
| Logging / CORS | `morgan`, `cors` |

## Getting started

**Prerequisites:** Node.js, MongoDB (local or Atlas).

```bash
git clone https://github.com/MuhammadGamalHamam/ECommerceNodeJsApi.git
cd ECommerceNodeJsApi
npm install
```

Create a `.env` file (never commit it):

```env
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your-secret-here
PORT=5050
```

Then run:

```bash
node server.js
```

All configuration comes from environment variables - no secrets are hardcoded in the code.

## API overview

| Area | Routes |
|---|---|
| Accounts | Signup, login (`routes/account.js`) |
| Products | CRUD (`routes/products.js`) |
| Categories | CRUD (`routes/categories.js`) |

## Project structure

```
server.js        # Entry point
config.js        # Reads MONGODB_URI, JWT_SECRET, PORT from env
routes/          # account.js, products.js, categories.js
models/          # user.js, product.js, category.js
package.json     # Dependencies
```

---

**Author:** Muhammad Gamal Hamam - Senior .NET Full-Stack Developer
