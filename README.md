# Finance Dashboard Backend

A role-based finance management backend built with Node.js, Express, MongoDB, and JWT authentication.

---

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB + Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Zod
- **Password Hashing**: bcryptjs

---

## Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)

### Installation
```bash
git clone <your-repo-url>
cd finance-backend
npm install
```

### Environment Setup

Create a `.env` file in the root:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/finance_db
JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

### Run the server
```bash
npm run dev
```

---

## Roles & Permissions

| Action                        | Viewer | Analyst | Admin |
|-------------------------------|--------|---------|-------|
| Register / Login              | ✅     | ✅      | ✅    |
| View own profile              | ✅     | ✅      | ✅    |
| View records                  | ✅     | ✅      | ✅    |
| View dashboard summary        | ✅     | ✅      | ✅    |
| View recent activity          | ✅     | ✅      | ✅    |
| View category breakdown       | ✅     | ✅      | ✅    |
| View monthly trends           | ❌     | ✅      | ✅    |
| Create / Edit / Delete records| ❌     | ❌      | ✅    |
| Manage users                  | ❌     | ❌      | ✅    |

---

## API Endpoints

### Auth
| Method | Endpoint              | Access  | Description          |
|--------|-----------------------|---------|----------------------|
| POST   | `/api/auth/register`  | Public  | Register a new user  |
| POST   | `/api/auth/login`     | Public  | Login and get token  |
| GET    | `/api/auth/me`        | Private | Get current user     |

### Users
| Method | Endpoint           | Access | Description       |
|--------|--------------------|--------|-------------------|
| GET    | `/api/users`       | Admin  | Get all users     |
| GET    | `/api/users/:id`   | Admin  | Get user by ID    |
| PATCH  | `/api/users/:id`   | Admin  | Update user       |
| DELETE | `/api/users/:id`   | Admin  | Soft delete user  |

#### Query Params for GET /api/users
- `role` — filter by role (viewer, analyst, admin)
- `isActive` — filter by status (true/false)
- `page` — page number (default: 1)
- `limit` — results per page (default: 10)

### Financial Records
| Method | Endpoint            | Access    | Description          |
|--------|---------------------|-----------|----------------------|
| POST   | `/api/records`      | Admin     | Create a record      |
| GET    | `/api/records`      | All roles | Get all records      |
| GET    | `/api/records/:id`  | All roles | Get record by ID     |
| PATCH  | `/api/records/:id`  | Admin     | Update a record      |
| DELETE | `/api/records/:id`  | Admin     | Soft delete a record |

#### Query Params for GET /api/records
- `type` — income or expense
- `category` — filter by category
- `startDate` — filter from date (YYYY-MM-DD)
- `endDate` — filter to date (YYYY-MM-DD)
- `sortBy` — field to sort by (default: date)
- `order` — asc or desc (default: desc)
- `page` — page number (default: 1)
- `limit` — results per page (default: 10)

### Dashboard
| Method | Endpoint                      | Access         | Description              |
|--------|-------------------------------|----------------|--------------------------|
| GET    | `/api/dashboard/summary`      | All roles      | Income, expenses, balance|
| GET    | `/api/dashboard/by-category`  | All roles      | Totals by category       |
| GET    | `/api/dashboard/recent`       | All roles      | Last 5 transactions      |
| GET    | `/api/dashboard/trends`       | Analyst, Admin | Monthly trends           |

---

## Features

- JWT based authentication
- Role based access control (Viewer, Analyst, Admin)
- Financial records with filtering, sorting and pagination
- Soft delete for both users and records
- MongoDB aggregation pipelines for dashboard analytics
- Zod input validation
- Consistent API response format
- Global error handling and 404 handling

---

## Assumptions

- Only admins can create records — viewers and analysts are read-only
- Soft deleted users cannot login or be fetched
- An admin cannot delete their own account
- Registration is public — roles can be assigned at register time
- Passwords are never returned in any API response

---

## Project Structure
```
src/
├── config/         # Database connection
├── middlewares/    # Auth and role guards
├── modules/
│   ├── auth/       # Register, login, me
│   ├── users/      # User management
│   ├── records/    # Financial records
│   └── dashboard/  # Analytics APIs
├── utils/          # Response helpers, error class
├── validators/     # Zod schemas
└── app.js          # Express app
```