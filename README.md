# Basic JWT Authentication Template

A TypeScript Express server template for  JWT (JSON Web Token) authentication with two different implementations: localStorage (Authorization header) and httpOnly cookies.

## Features

- ✅ JWT token generation and verification
- ✅ Two authentication strategies:
  - **localStorage + Authorization header** (default)
  - **httpOnly cookies** (more secure, see `server-using-cookies.ts`)
- ✅ Protected and public routes


## Tech Stack

- **Node.js** with **Express 5**
- **TypeScript** (ES Modules)
- **jsonwebtoken** for JWT handling
- **cookie-parser** for cookie authentication

## Project Structure

```
basic-jwt/
├── src/
│   ├── auth/
│   │   ├── authTokenLocal.ts      # Authorization header authentication
│   │   └── authTokenCookies.ts    # Cookie-based authentication
│   ├── constants/
│   │   └── constants.ts           # HTTP status codes, JWT secret
│   ├── interfaces/
│   │   └── interfaces.ts          # TypeScript interfaces
│   ├── mock_data/
│   │   └── user.ts                # Mock user data
│   ├── server.ts                  # Main server (localStorage auth)
│   └── server-using-cookies.ts    # Cookie-based auth server
├── package.json
├── tsconfig.json
└── .env (create this)
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd basic-jwt
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env` file** (optional)
   ```bash
   PORT=3000
   JWT_SECRET=your_super_secret_key_here
   NODE_ENV=development
   ```

## Usage

### Development Mode

**Run localStorage authentication server (port 3000):**
```bash
npm run dev
```

**Run cookie authentication server (port 3001):**
```bash
npm run dev:cookies
```

### Production Build

```bash
npm run build
npm start
```

## API Endpoints

### Public Routes

#### `GET /`
Returns a welcome message.

**Response:**
```json
"Server is running"
```

---

### Authentication Routes

#### `POST /login`
Login with username and password, returns JWT token.

**Request Body:**
```json
{
  "username": "user",
  "password": "123"
}
```

**Response (200):**
```json
{
  "message": "Login Successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response (401):**
```json
{
  "message": "Username or password is incorrect"
}
```

---

### Protected Routes

#### `GET /you-need-access`
Requires valid JWT token in `Authorization` header.

**Headers:**
```
Authorization: Bearer <your_jwt_token>
```

**Response (200):**
```json
{
  "message": "You have the correct access",
  "user": {
    "userId": 1,
    "username": "user"
  }
}
```

**Response (401):** No token provided  
**Response (403):** Invalid token

---


## Authentication Strategies Comparison

| Feature | localStorage + Header | httpOnly Cookie |
|---------|----------------------|-----------------|
| **Frontend Storage** | Manual (localStorage) | Automatic (browser) |
| **Security** | Vulnerable to XSS | Protected from XSS |
| **CSRF Protection** | Not needed | Required (sameSite) |
| **Mobile Apps** | Easy to implement | More complex |
| **Implementation** | `server.ts` | `server-using-cookies.ts` |

## Mock Credentials

For testing purposes:
- **Username:** `user`
- **Password:** `123`


## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3000` | Server port |
| `JWT_SECRET` | `SUPERsecret` | Secret key for JWT signing |
| `NODE_ENV` | `development` | Environment mode |

## Security Considerations

- 🔒 **JWT_SECRET:** Use a strong, random secret in production
- 🔒 **HTTPS:** Always use HTTPS in production
- 🔒 **Token Expiry:** Tokens expire after 30 minutes
- 🔒 **httpOnly Cookies:** Use cookie-based auth for better XSS protection
- 🔒 **Password Hashing:** Implement bcrypt for password storage in production

## Frontend Integration

### Using localStorage (default server)

```javascript
// 1. Login
const response = await fetch('http://localhost:3000/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username: 'user', password: '123' })
});
const { token } = await response.json();

// 2. Store token
localStorage.setItem('token', token);

// 3. Use token for protected routes
const protectedResponse = await fetch('http://localhost:3000/you-need-access', {
  headers: { 
    'Authorization': `Bearer ${localStorage.getItem('token')}` 
  }
});
```

### Using Cookies (cookie server)

```javascript
// 1. Login (cookie is set automatically)
await fetch('http://localhost:3001/login-with-cookie', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username: 'user', password: '123' }),
  credentials: 'include' // Important: sends cookies
});

// 2. Access protected routes (cookie sent automatically)
const protectedResponse = await fetch('http://localhost:3001/cookie-protected', {
  credentials: 'include' // Important: sends cookies
});
```

## TypeScript Configuration

This project uses:
- **ES Modules** (`"type": "module"`)
- **Strict type checking**
- **Module resolution:** `bundler`
- Import paths without `.ts` extensions



