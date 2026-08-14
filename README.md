# Trello Clone — Backend API

A RESTful backend API for a collaborative task management application inspired by Trello.

Built with **Node.js, Express.js, MongoDB, JWT, Joi, Socket.IO, Cloudinary, and MailerSend**.

This repository provides authentication, board management, column and card operations, user invitations, file uploads, and real-time notifications for the Trello Clone frontend.

---

## ✨ Features

### Authentication & User Management

* User registration
* Email verification
* Login / logout
* JWT authentication
* Access token + refresh token flow
* `httpOnly` authentication cookies
* Password hashing with bcrypt
* Update account information
* Update password
* Avatar upload

Authentication routes include registration, verification, login, logout, refresh token, and authenticated account updates.

### Board Management

* Create boards
* Public / private board types
* Board ownership
* Board membership
* Retrieve board details
* Update boards
* Search boards
* Pagination
* Move cards between columns

Board access is protected through authentication middleware, while request data is validated before reaching the controller layer.

### Column Management

* Create columns
* Update columns
* Delete columns
* Maintain column ordering inside boards

### Card Management

* Create cards
* Update card information
* Move cards between columns
* Manage card members
* Add comments
* Upload card cover images

Card cover images are uploaded to Cloudinary from the backend before the resulting secure URL is persisted.

### Board Invitations

* Invite users to boards
* Retrieve pending invitations
* Accept / reject invitations
* Automatically add accepted users to board members

The invitation API exposes endpoints for creating, retrieving, and updating board invitations.

### Real-time Communication

* Socket.IO server integration
* Real-time board invitation events
* Client notification updates

The backend creates an HTTP server around Express and attaches a Socket.IO server for real-time communication.

### File Upload

* Avatar upload
* Card cover upload
* Multer-based multipart handling
* File type validation
* File size limitation
* Cloudinary cloud storage

---

## 🛠️ Tech Stack

### Runtime & Framework

* **Node.js**
* **Express.js**

### Database

* **MongoDB**
* MongoDB native driver

### Authentication & Security

* JSON Web Token (`jsonwebtoken`)
* `bcryptjs`
* `cookie-parser`
* CORS
* Joi validation

### Real-time

* **Socket.IO**

### File Storage

* **Cloudinary**
* Multer
* Streamifier

### Email

* **MailerSend**

### Build & Development

* Babel
* Nodemon
* ESLint
* dotenv
* cross-env

The backend package configuration currently uses Node.js 18+, Express, MongoDB, JWT, Joi, bcryptjs, Cloudinary, MailerSend, Multer and Socket.IO among its main dependencies.

---

## 🏗️ Backend Architecture

The backend follows a layered and modular structure:

```text
src/
├── config/
│
├── controllers/
│
├── middlewares/
│
├── models/
│
├── providers/
│
├── routes/
│   ├── v1/
│   └── v2/
│
├── services/
│
├── sockets/
│
├── utils/
│
├── validations/
│
└── server.js
```

### Layer Responsibilities

**Routes**

Define HTTP endpoints and middleware chains.

**Validations**

Validate incoming request data before business logic is executed.

**Controllers**

Handle HTTP requests and responses.

**Services**

Contain application and business logic.

**Models**

Handle MongoDB operations and data structures.

**Providers**

Integrate external services such as:

* JWT
* Cloudinary
* MailerSend

**Middlewares**

Handle cross-cutting concerns such as:

* Authentication
* Error handling
* File uploads
* CORS

This separation keeps the backend modular and makes individual responsibilities easier to maintain.

---

## 🔐 Authentication Flow

The authentication system uses access and refresh tokens.

```text
Client
  │
  │ Login
  ▼
Express API
  │
  ├── Validate credentials
  ├── Verify password
  ├── Generate access token
  └── Generate refresh token
  │
  ▼
httpOnly Cookies
```

For authenticated requests:

```text
Request
  │
  ▼
authMiddleware
  │
  ├── Read accessToken from cookies
  ├── Verify JWT
  │
  ├── Valid → continue request
  │
  └── Expired → return refresh-token signal
```

The authentication middleware reads the access token from cookies, verifies it with the JWT provider, and attaches the decoded payload to `req.jwtDecoded`.

---

## 📡 API Structure

The API is versioned under `/v1`.

```text
/v1
├── /boards
├── /columns
├── /cards
├── /users
└── /invitations
```

The API also exposes:

```text
GET /v1/status
```

which returns the API readiness status.

### Example Endpoints

#### Users

```text
POST   /v1/users/register
PUT    /v1/users/verify
POST   /v1/users/login
DELETE /v1/users/logout
GET    /v1/users/refresh_token
PUT    /v1/users/update
```

#### Boards

```text
GET    /v1/boards
POST   /v1/boards
GET    /v1/boards/:id
PUT    /v1/boards/:id
PUT    /v1/boards/supports/moving_card
```

#### Columns

```text
POST   /v1/columns
PUT    /v1/columns/:id
DELETE /v1/columns/:id
```

#### Cards

```text
POST   /v1/cards
PUT    /v1/cards/:id
```

#### Invitations

```text
POST /v1/invitations/board
GET  /v1/invitations
PUT  /v1/invitations/board/:invitationId
```

---

## 🗄️ MongoDB Data Model

The application is organized around several main collections:

```text
users
boards
columns
cards
invitations
```

A board maintains relationships with:

* Owners
* Members
* Columns
* Cards

For example, a board stores ordered column IDs as well as owner and member IDs, allowing the application to maintain board structure and membership relationships.

Board detail queries also use MongoDB aggregation and `$lookup` to retrieve related columns, cards, owners, and members.

---

## ☁️ External Services

### Cloudinary

Used for storing:

* User avatars
* Card cover images

The backend streams uploaded file buffers to Cloudinary and stores the resulting secure URL in MongoDB.

### MailerSend

Used for sending account verification emails during registration.

### Socket.IO

Used to deliver real-time board invitation events from the backend to connected frontend clients.

---

## 🚀 Getting Started

### Prerequisites

* Node.js `>= 18.x`
* npm
* MongoDB database
* Cloudinary account
* MailerSend account / API key

### 1. Clone the repository

```bash
git clone https://github.com/truong6243/trello-api.git
cd trello-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file based on `.env.example`.

```env
MONGODB_URI=
DATABASE_NAME=

LOCAL_DEV_APP_HOST=
LOCAL_DEV_APP_PORT=

BUILD_MODE=dev

MAILER_SEND_API_KEY=
MAILER_ADMIN_SENDER_EMAIL=
MAILER_ADMIN_SENDER_NAME=

ACCESS_TOKEN_SECRET_SIGNATURE=
ACCESS_TOKEN_LIFE=

REFRESH_TOKEN_SECRET_SIGNATURE=
REFRESH_TOKEN_LIFE=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

> Do not commit your `.env` file or production credentials to Git.

The repository already excludes `.env` from version control.

### 4. Start development server

```bash
npm run dev
```

The project uses Babel and Nodemon for development.

### 5. Build the project

```bash
npm run build
```

### 6. Run production build

```bash
npm run production
```

---

## 🔄 Request Processing Flow

A typical authenticated request follows:

```text
HTTP Request
     │
     ▼
CORS
     │
     ▼
Authentication Middleware
     │
     ▼
Request Validation
     │
     ▼
Controller
     │
     ▼
Service
     │
     ▼
Model
     │
     ▼
MongoDB
     │
     ▼
Response
```

Errors are handled through a centralized error-handling middleware before the response is returned to the client.

---

## 🎯 Engineering Highlights

This project demonstrates practical experience with:

* RESTful API design
* Layered backend architecture
* MongoDB data modeling
* Authentication and authorization
* JWT access/refresh token flow
* Secure cookie-based authentication
* Request validation with Joi
* Centralized error handling
* File upload processing
* Cloud storage integration
* Email service integration
* Real-time communication with Socket.IO
* API versioning
* Environment-based configuration
* Modular service/provider architecture

---

## 🔗 Related Repository

### Frontend

**Trello Clone — Frontend**

https://github.com/truong6243/trello-web

---

## 👨‍💻 Author

### Lam Ngoc Truong

Information Technology Student — PTIT

GitHub:
https://github.com/truong6243

---

## 📄 License

This project was created for learning, portfolio development, and demonstrating full-stack web development skills.
