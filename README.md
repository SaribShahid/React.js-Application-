# 🔐 User Admin Authentication System

A full-stack authentication and authorization system built with **Node.js, Express.js, MongoDB, React, and Vite**. The project implements secure user authentication using **JWT (Access & Refresh Tokens)** and **Role-Based Access Control (RBAC)** with **Super Admin**, **Admin**, and **User** roles.

Designed using industry best practices, this project provides secure authentication, authorization, user management, activity logging, and a modern React frontend.

---

## 📌 Table of Contents

- Features
- Technologies Used
- Project Structure
- System Architecture
- Authentication Flow
- User Roles
- Installation
- Environment Variables
- Running the Project
- API Endpoints
- Security Features
- Frontend Pages
- Folder Structure
- Future Improvements
- Contributing
- License
- Author

---

# ✨ Features

## Backend

- User Registration
- Secure Login
- Logout
- JWT Authentication
- Access Token
- Refresh Token
- Refresh Token Rotation
- Email Verification
- Protected Routes
- Role-Based Authorization
- Password Hashing using bcrypt
- Activity Logging
- Error Handling
- Middleware-based Authentication
- Environment Variables
- RESTful API Architecture

---

## Frontend

- Modern React UI
- Vite Build System
- User Login
- User Registration
- Dashboard
- Protected Routes
- Role-Based Navigation
- JWT Authentication
- Responsive Design
- API Integration

---

# 👥 User Roles

## 👑 Super Admin

- Full system access
- Create Admins
- Delete Admins
- Manage Users
- View All Users
- Manage Roles

---

## 🛡️ Admin

- Manage Users
- View Users
- Delete Users
- Update User Information

---

## 👤 User

- Register
- Login
- View Profile
- Update Profile
- Logout

---

# 🛠 Technologies Used

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- Cookie Parser
- Helmet
- Express Rate Limit
- dotenv
- Nodemailer

---

## Frontend

- React
- Vite
- React Router
- Axios
- CSS

---

# 📁 Project Structure

```
User_Admin_Authentication/
│
├── config/
│
├── controllers/
│
├── middleware/
│
├── helper/
│
├── models/
│
├── routes/
│
├── utils/
│
├── my-app/                 # React Frontend
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── server.js
├── package.json
├── .env
└── README.md
```

---

# 🏗 System Architecture

```
                React Frontend
                      │
                      │ HTTP Requests
                      ▼
              Express REST API
                      │
        ┌─────────────┴─────────────┐
        │                           │
 Authentication               Authorization
        │                           │
        ▼                           ▼
      JWT                    Role Middleware
        │                           │
        └─────────────┬─────────────┘
                      │
                  MongoDB
```

---

# 🔐 Authentication Flow

```
User Registers
       │
       ▼
Email Verification
       │
       ▼
User Login
       │
       ▼
Access Token + Refresh Token
       │
       ▼
Protected API Routes
       │
       ▼
Role Verification
       │
       ▼
Authorized Response
```

---

# ⚙ Installation

## 1 Clone Repository

```bash
git clone https://github.com/yourusername/User_Admin_Authentication.git

cd User_Admin_Authentication
```

---

## 2 Install Backend Dependencies

```bash
npm install
```

---

## 3 Install Frontend Dependencies

```bash
cd my-app

npm install
```

---

# 🔑 Environment Variables

Create a `.env` file in the project root.

Example:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

JWT_REFRESH_SECRET=your_refresh_secret

EMAIL_USER=your_email

EMAIL_PASS=your_email_password

CLIENT_URL=http://localhost:5173
```

---

# ▶ Running the Backend

Development

```bash
npm run dev
```

Production

```bash
npm start
```

Backend runs on

```
http://localhost:5000
```

---

# ▶ Running the Frontend

Move into frontend folder

```bash
cd my-app
```

Run development server

```bash
npm run dev
```

Frontend runs on

```
http://localhost:5173
```

---

# 📡 API Endpoints

## Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | /api/auth/register | Register User |
| POST | /api/auth/login | Login |
| POST | /api/auth/logout | Logout |
| POST | /api/auth/refresh-token | Generate New Access Token |
| GET | /api/auth/verify/:token | Verify Email |

---

## User

| Method | Endpoint |
|---------|----------|
| GET | /api/user/profile |
| PUT | /api/user/profile |

---

## Admin

| Method | Endpoint |
|---------|----------|
| GET | /api/admin/users |
| PUT | /api/admin/user/:id |
| DELETE | /api/admin/user/:id |

---

## Super Admin

| Method | Endpoint |
|---------|----------|
| POST | /api/superadmin/create-admin |
| GET | /api/superadmin/admins |
| DELETE | /api/superadmin/admin/:id |

---

# 🔒 Security Features

- JWT Authentication
- Refresh Token Rotation
- Password Hashing using bcrypt
- Secure Cookies
- Role-Based Authorization
- Helmet Security
- API Rate Limiting
- Environment Variables
- MongoDB Validation
- Error Handling Middleware
- Protected Routes
- Activity Logging

---

# 📊 Database Models

## User

```javascript
{
    username,
    email,
    password,
    role,
    isVerified,
    refreshToken,
    createdAt
}
```

---

## Activity Log

```javascript
{
    userId,
    action,
    ipAddress,
    userAgent,
    timestamp
}
```

---

# 💻 Frontend Pages

- Home
- Login
- Register
- Dashboard
- User Profile
- Admin Dashboard
- Super Admin Dashboard
- Unauthorized Page
- Not Found (404)

---

# 📂 Backend Folder Structure

```
config/
controllers/
middleware/
models/
routes/
helper/
utils/
```

---

# 📷 Screenshots

You can add screenshots here.

```
screenshots/

login.png

register.png

dashboard.png

admin-dashboard.png
```

Example:

```markdown
## Login

![Login](screenshots/login.png)

## Dashboard

![Dashboard](screenshots/dashboard.png)
```

---

# 🚀 Future Improvements

- Two Factor Authentication (2FA)
- Google Authentication
- GitHub OAuth
- Password Reset
- Redis Session Store
- Docker Support
- Unit Testing
- Integration Testing
- CI/CD Pipeline
- Email Notifications
- User Analytics
- Profile Picture Upload

---

# 📦 Tech Stack Summary

### Frontend

- React
- Vite
- Axios
- React Router

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- Helmet
- Cookie Parser
- dotenv

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository

2. Create a new branch

```bash
git checkout -b feature-name
```

3. Commit changes

```bash
git commit -m "Added new feature"
```

4. Push branch

```bash
git push origin feature-name
```

5. Open a Pull Request

---

# 📄 License

This project is licensed under the MIT License.

---

# 👨‍💻 Author

**Sarib Shahid**

Computer Science Student

Backend Developer | Full Stack Developer | Machine Learning Enthusiast

### Connect with me

- GitHub: https://github.com/SaribShahid
- LinkedIn: *linkedin.com/in/sarib-shahid-6abb05323*

---

# ⭐ Support

If you found this project helpful, please consider giving it a **⭐ Star** on GitHub. It helps others discover the project and supports future development.
