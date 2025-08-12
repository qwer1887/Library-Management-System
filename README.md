# Library Management System (Node.js / Express / MongoDB)

A simple RESTful API for managing users, books, and borrowing transactions in a library. It supports role-based access (member vs admin), JWT authentication, input validation, and basic CRUD operations.

---

## ✅ Features

- User registration & login with hashed passwords (bcrypt)
- Role-based authentication (member, admin) using JWT
- Book management (add, list, update, delete) – admin protected
- Borrow & return book transactions with copy count tracking
- Validation via Joi (body & params)
- Global structured error handling
- MongoDB integration via Mongoose
- Security & logging middleware (helmet, morgan, cors)

---

## 🗂 Project Structure

```
root
├─ index.js                 # App entrypoint (loads env, boots Express)
├─ package.json             # Dependencies & scripts
├─ test-api.js              # Manual testing helper (endpoints & payloads)
├─ README.md                # Project documentation
└─ src
   ├─ app.contrller.js      # (typo in name) Bootstraps middleware & routes
   ├─ config/.env           # Environment variables (NOT committed)
   ├─ DB
   │  ├─ connectionDB.js    # MongoDB connect logic (resilient)
   │  └─ models
   │     ├─ user.model.js   # User schema (name, email, password, role)
   │     ├─ book.model.js   # Book schema (title, author, publishedYear,...)
   │     └─ transaction.model.js # Transaction schema (borrow / return)
   ├─ middleware
   │  ├─ authentication.js  # Parses Authorization header & verifies JWT
   │  ├─ authorization.js   # Role-based guard helpers (adminOnly,...)
   │  ├─ globalErrorHandling.js # Centralized error formatter
   │  └─ validation.js      # Generic Joi validation wrapper
   ├─ modules
   │  └─ user
   │     ├─ user.controller.js  # User auth/profile routes
   │     ├─ user.service.js     # Business logic for user ops
   │     ├─ user.validation.js  # Joi schemas for register/login
   │     └─ book
   │        ├─ book.controller.js        # Book CRUD routes
   │        ├─ book.controller.test.js   # Sample test route placeholder
   │        ├─ book.service.js           # Book logic
   │        ├─ book.validation.js        # Joi schemas (create/update/delete)
   │        └─ transaction
   │           ├─ transation.controller.js    # Transaction routes (typo in name)
   │           ├─ transaction.service.js      # Borrow/return logic
   │           └─ transaction.validation.js   # Joi schemas (borrow/return)
   └─ utils
      ├─ index.js            # Re-exports Hash & Token utilities
      ├─ Hash
      │  ├─ hash.js          # Hash plaintext
      │  ├─ compare.js       # Compare hash
      │  └─ index.js         # Re-export
      └─ Token
         ├─ generateToken.js # Create JWT (role-based secret)
         ├─ verifyToken.js   # Verify JWT
         └─ index.js         # Re-export
```

---

## 🔐 Authentication & Authorization

- Login issues a JWT signed with role-specific secret:
  - member → `JWT_SECRET_USER`
  - admin → `JWT_SECRET_ADMIN`
- Each request requiring auth must send header:

```
Authorization: <role> <token>
# Examples:
Authorization: member eyJhbGciOiJIUzI1NiIsInR5cCI6...
Authorization: admin  eyJhbGciOiJIUzI1NiIsInR5cCI6...
```

- Middleware sequence for protected routes: `authentication` → (optional) `adminOnly`

---

## 🧾 Environment Variables (`src/config/.env`)

```
PORT=5000
DB_URL=mongodb://localhost:27017/library_db
SALT_ROUNDS=10
JWT_SECRET=fallbackSecret                # Optional fallback
JWT_SECRET_USER=memberSecretKey          # Member sign secret
JWT_SECRET_ADMIN=adminSecretKey          # Admin sign secret
```

Change secrets in production. Never commit real secrets.

---

## 🧪 Models

### User

| Field      | Type                | Notes             |
| ---------- | ------------------- | ----------------- |
| name       | String              | required          |
| email      | String              | unique, required  |
| password   | String              | bcrypt hashed     |
| role       | enum(member, admin) | default member    |
| createdAt  | Date                | auto              |
| timestamps | yes                 | Mongoose built-in |

### Book

| Field | Type | Notes |
| title | String | required |
| author | String | required |
| publishedYear | Number | required |
| availableCopies | Number | default 1, required |

### Transaction

| Field | Type | Notes |
| userId | ObjectId(User) | required |
| bookId | ObjectId(Book) | required |
| borrowDate | Date | default now |
| returnDate | Date | set on return |
| status | enum(borrowed, returned) | workflow |

---

## 🌐 API Endpoints

Base URL (local): `http://localhost:<PORT>`

### Auth & User

| Method | Path            | Auth         | Description                  |
| ------ | --------------- | ------------ | ---------------------------- |
| POST   | /users/register | public       | Register user (member/admin) |
| POST   | /users/login    | public       | Login & receive JWT          |
| GET    | /users/profile  | member/admin | Get current user profile     |

### Books

| Method | Path                | Auth          | Description  |
| ------ | ------------------- | ------------- | ------------ | ---------- |
| POST   | /books              | admin         | Add new book |
| GET    | /books?sortBy=title | publishedYear | member/admin | List books |
| PUT    | /books/:id          | admin         | Update book  |
| DELETE | /books/:id          | admin         | Delete book  |

### Transactions

| Method | Path                     | Auth         | Description                          |
| ------ | ------------------------ | ------------ | ------------------------------------ |
| POST   | /transactions/borrow     | member/admin | Borrow a book (body: userId, bookId) |
| PUT    | /transactions/return/:id | member/admin | Return by transaction id             |
| GET    | /transactions/user       | member/admin | List transactions for logged-in user |

---

## 📥 Request Examples

### Register

```http
POST /users/register
Content-Type: application/json
{
  "name": "Alice",
  "email": "alice@example.com",
  "password": "Pass123!",
  "role": "member"
}
```

### Login

```http
POST /users/login
{
  "email": "alice@example.com",
  "password": "Pass123!"
}
```

### Add Book (admin)

```http
POST /books
Authorization: admin <JWT>
{
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "publishedYear": 2008,
  "availableCopies": 5
}
```

### Borrow Book

```http
POST /transactions/borrow
Authorization: member <JWT>
{
  "userId": "<userObjectId>",
  "bookId": "<bookObjectId>"
}
```

---

## ✅ Validation Layer

`src/middleware/validation.js` dynamically traverses provided Joi schema map keys (`body`, `params`, etc). It aggregates all errors and returns 400 with structured details.

Schemas live beside their related services (e.g., `user.validation.js`, `book.validation.js`).

---

## 🧱 Error Handling

All thrown `Error` objects may include `{ cause: <statusCode> }` which is used in `globalErrorHandling.js` to set HTTP status. Response shape:

```json
{
  "message": "Book not found",
  "stack": "<stack>",
  "error": { ... }
}
```

(Consider hiding stack in production.)

---

## 🔄 Borrow / Return Flow

1. Borrow: Check copies > 0 → create transaction (status=borrowed) → decrement `availableCopies`.
2. Return: Validate transaction exists & not already returned → set status=returned + returnDate → increment book `availableCopies`.

---

## 🛠 Setup & Run

### Prerequisites

- Node.js 18+ (ESM module support)
- MongoDB running locally (or provide remote URI)

### Install

```
npm install
```

### Environment

Create `src/config/.env` with the variables listed earlier.

### Run (development with nodemon if added globally)

```
npm run dev
```

Or production:

```
npm start
```

Server logs: `Example app listening on port <PORT>!`

### Quick Manual Test

1. Register user (POST /users/register)
2. Login → copy token
3. Call protected route with header: `Authorization: member <token>`
4. As admin, create books then borrow & return.

---

## 🧪 Testing Notes

- `book.controller.test.js` is a placeholder route used to confirm router mounting (`/books/test`).
- `test-api.js` logs example payloads for manual tools (Postman / Thunder Client).
- Suggested next: add real tests using Jest + Supertest.

---

## ⚠️ Known Issues / Typos

| Item                                      | Suggestion                                                  |
| ----------------------------------------- | ----------------------------------------------------------- |
| `app.contrller.js`                        | Rename to `app.controller.js` (update import in `index.js`) |
| `transation.controller.js`                | Rename to `transaction.controller.js`                       |
| Error responses expose stack              | Hide in production                                          |
| Borrow endpoint requires sending `userId` | Can derive from `req.user._id` to prevent spoofing          |
| No pagination on book list                | Add `limit` & `page` params                                 |

---

## 🚀 Recommended Improvements

- Add OpenAPI / Swagger documentation
- Add rate limiting (e.g., express-rate-limit)
- Add refresh tokens & password reset flow
- Add pagination & filtering for books
- Enforce ownership (only user can borrow as themselves)
- Add unit/integration tests (Jest + Supertest)
- Implement soft deletes or archival
- CI workflow (GitHub Actions) for tests & lint
- Linting (ESLint + Prettier)

---

## 📄 License

Currently `ISC` per `package.json`. Adjust as needed.

---

## 📬 Contact / Contribution

1. Fork & create feature branch
2. Follow commit hygiene
3. Open PR with description

---

## 🧭 High-Level Request Lifecycle

```
Client → Route (Express Router) → Validation (Joi) → AuthN (JWT) → AuthZ (role) → Service Logic → Mongoose Model → Response / Error → Global Error Handler
```

---

## 📚 Tech Stack

- Express, Mongoose, JWT, Bcrypt, Joi
- Helmet, CORS, Morgan for security & logging
- Node.js ES Modules

---

Happy building!
