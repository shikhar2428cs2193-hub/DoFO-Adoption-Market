# 🐾 DoFo — Pet Adoption & Marketplace

A modern full-stack web application designed for ethical pet adoption and a curated pet marketplace.

---

## 🚀 Tech Stack

- **Backend**: Node.js, Express.js, MongoDB (Mongoose), Firebase Admin SDK
- **Frontend**: Next.js 14 (App Router), Tailwind CSS, Zustand, Lucide React, Firebase Client SDK
- **Security & Hardening**: Helmet, CORS origin allowlist, Express Rate Limiter, Zod request validation, Morgan & Winston structured logging, Centralized Error Handling

---

## 📁 Project Architecture

```
project/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js             # Mongoose database connection
│   │   │   ├── firebase.js       # Firebase Admin SDK init & custom claims
│   │   │   └── logger.js         # Winston logger (console & file logging)
│   │   ├── controllers/
│   │   │   ├── user.controller.js     # User sync, profile, leaderboard, claims, delete
│   │   │   ├── pet.controller.js      # Pet listings (adoption & marketplace)
│   │   │   └── adoption.controller.js # Adoption applications & workflow
│   │   ├── middleware/
│   │   │   ├── auth.middleware.js     # Bearer-token verification with Firebase Admin
│   │   │   ├── roles.middleware.js    # Role-based authorization (admin / user)
│   │   │   ├── rateLimiter.middleware.js # Express rate limiters
│   │   │   ├── validate.middleware.js # Zod request validation middleware
│   │   │   └── error.middleware.js    # Centralized error handler & 404
│   │   ├── models/
│   │   │   ├── user.model.js          # User schema (roles, points, premium status)
│   │   │   ├── pet.model.js           # Pet listing schema (type, health, pricing)
│   │   │   └── adoption.model.js      # Application & order request schema
│   │   ├── routes/
│   │   │   ├── index.js               # /api/v1 router mount
│   │   │   ├── health.routes.js       # Health-check endpoint
│   │   │   ├── user.routes.js         # Profile, leaderboard, custom claims
│   │   │   ├── pet.routes.js          # Pet discovery & marketplace
│   │   │   └── adoption.routes.js     # Adoption workflow
│   │   ├── utils/
│   │   │   ├── apiResponse.js         # Standardized JSON response formatting
│   │   │   └── seedData.js            # Realistic seed script
│   │   ├── app.js                     # Express app setup (Helmet, CORS, Morgan)
│   │   └── server.js                  # HTTP server bootstrap
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── app/                       # Next.js App Router (layout, page, styles)
│   │   ├── components/                # Modular React components
│   │   │   ├── Navbar.jsx             # Top navigation with auth status & actions
│   │   │   ├── Hero.jsx               # Search bar and category chips
│   │   │   ├── PetCard.jsx            # Card view for pet listings
│   │   │   ├── PetDetailModal.jsx     # Detailed pet preview modal
│   │   │   ├── AdoptionModal.jsx      # Adoption application modal
│   │   │   ├── CreatePetModal.jsx     # Post a pet listing form
│   │   │   ├── LeaderboardView.jsx    # Paginated premium-user leaderboard
│   │   │   ├── AuthModal.jsx          # Firebase & Demo authentication
│   │   │   └── Toast.jsx              # Global notification toast
│   │   ├── lib/
│   │   │   ├── api.js                 # API client wrapper
│   │   │   └── firebase.js            # Firebase client SDK initialization
│   │   └── store/
│   │       └── useStore.js            # Zustand state management
│   ├── .env.example
│   └── package.json
└── README.md
```

---

## 📡 REST API v1 Endpoints

### 1. Health Check
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/v1/health` | System status, database state, memory usage, uptime |

### 2. User & Authentication
| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `POST` | `/api/v1/users/sync` | Bearer Token | User provisioning and sync from Firebase token |
| `GET` | `/api/v1/users/profile` | Bearer Token | Retrieve logged-in user profile |
| `PATCH` | `/api/v1/users/profile` | Bearer Token | Update user profile fields |
| `GET` | `/api/v1/users/leaderboard` | Public | **Paginated premium-user leaderboard** (`?page=1&limit=10&filter=all`) |
| `GET` | `/api/v1/users/:id` | Public | Public user profile retrieval |
| `POST` | `/api/v1/users/:id/role` | Bearer Token (Admin) | **Admin role updates via Firebase custom claims** |
| `DELETE` | `/api/v1/users/profile` | Bearer Token | **Account deletion that also removes the Firebase user** |

### 3. Pet Listings & Marketplace
| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `GET` | `/api/v1/pets` | Public | Filtered pet listings (`type`, `species`, `search`, `minPrice`, `maxPrice`, pagination) |
| `GET` | `/api/v1/pets/featured` | Public | Featured pets for adoption & marketplace |
| `GET` | `/api/v1/pets/:id` | Public | Single pet details |
| `POST` | `/api/v1/pets` | Bearer Token | Post a new pet for adoption or marketplace (+25 pts) |
| `PATCH` | `/api/v1/pets/:id` | Bearer Token (Owner/Admin) | Update listing details |
| `DELETE` | `/api/v1/pets/:id` | Bearer Token (Owner/Admin) | Remove listing |

### 4. Adoption Applications
| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `POST` | `/api/v1/adoptions` | Bearer Token | Apply for adoption or submit marketplace purchase inquiry |
| `GET` | `/api/v1/adoptions/my-requests` | Bearer Token | Get applications submitted by current user |
| `GET` | `/api/v1/adoptions/incoming` | Bearer Token | Get applications received for user listings |
| `PATCH` | `/api/v1/adoptions/:id/status` | Bearer Token (Owner/Admin) | Approve, reject, or complete application |

---

## ⚡ Quick Start

### 1. Backend Setup
```bash
cd backend
npm install

# Start MongoDB if running locally
# Seed realistic demo pets, users, and leaderboard data:
npm run seed

# Run in development mode:
npm run dev
# The backend will start on http://localhost:5000
# Check health: http://localhost:5000/api/v1/health
```

### 2. Frontend Setup
```bash
cd frontend
npm install

# Run the Next.js development server:
npm run dev
# Open your browser at http://localhost:3000
```

---

## 🔒 Security Hardening Highlights

1. **Helmet**: Secures HTTP headers against common vulnerabilities (XSS, clickjacking, MIME sniffing).
2. **CORS Allowlist**: Configurable origin verification to prevent unauthorized cross-origin requests.
3. **Rate Limiting**: Protects against brute-force and DDoS via `express-rate-limit`.
4. **Request Validation**: Enforces strict schemas on body, params, and query strings using `Zod`.
5. **Morgan & Winston Logging**: Combined and error logs written to disk (`logs/error.log`, `logs/combined.log`) and colorized console stream.
6. **Centralized Error Handling**: Standardized error responses eliminating sensitive server stack leaks in production.
