# Course Management Application

## Tech Stack

- **Frontend:** React
- **Backend:** Node.js, Express
- **Database:** SQLite
- **Authentication:** JWT

## Features

- User registration
- User login with JWT
- Course CRUD operations
- Protected routes

## How to Run Locally

### Prerequisites

- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Backend Setup

1. Navigate to the backend folder:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file in the backend folder with the following content:
   ```
   PORT=5000
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   DB_PATH=./database/courses.db
   ```

4. Start the backend server:
   ```
   npm start
   ```

   The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend folder:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the React development server:
   ```
   npm start
   ```

   The frontend will run on `http://localhost:3000` and will automatically open in your browser.

## Screenshots

- Login page
- Register page
- Courses page

(Screenshots will be added manually later.)

## Project Structure

```
course_management_app/
├── backend/
│   ├── database/
│   │   └── db.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── routes/
│   │   ├── auth/
│   │   │   ├── register.js
│   │   │   └── login.js
│   │   └── courses.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Courses.js
│   │   │   └── Navbar.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

## API Endpoints

### Authentication Endpoints

- **POST** `/api/auth/register` - Register a new user
  - Body: `{ "name": "string", "email": "string", "password": "string" }`

- **POST** `/api/auth/login` - Login user
  - Body: `{ "email": "string", "password": "string" }`
  - Returns: JWT token and user information

### Courses Endpoints (Protected - Requires JWT Token)

All course endpoints require the JWT token in the Authorization header:
```
Authorization: Bearer <your_token>
```

- **GET** `/api/courses` - Get all courses
- **GET** `/api/courses/:id` - Get a single course by ID
- **POST** `/api/courses` - Create a new course
  - Body: `{ "name": "string", "description": "string", "instructor": "string" }`
- **PUT** `/api/courses/:id` - Update a course by ID
  - Body: `{ "name": "string", "description": "string", "instructor": "string" }`
- **DELETE** `/api/courses/:id` - Delete a course by ID

## Notes

- The database file (`courses.db`) will be automatically created in the `backend/database/` folder when you first run the server
- JWT tokens expire after 24 hours
- Passwords must be at least 6 characters long
- All course routes are protected and require authentication
- Email format validation is implemented for registration
