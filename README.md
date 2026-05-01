# Team Task Manager

A full-stack project management and task tracking application built with the MERN stack (MongoDB, Express, React, Node.js). 

## Features

- **Authentication & Authorization**: JWT-based login and registration with Role-Based Access Control (Admin vs Member).
- **Project Management**: Admins can create projects and assign team members.
- **Task Management**: Admins can create and assign tasks to members with deadlines.
- **Status Tracking**: Members can update the status of their assigned tasks (Pending, In Progress, Completed).
- **Dashboard**: A comprehensive overview of task statistics (total, pending, completed, overdue).
- **Responsive UI**: Clean, modern, and fully responsive user interface built with Tailwind CSS.

## Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, React Router, Context API, Axios, react-hot-toast.
- **Backend**: Node.js, Express.js, MongoDB (Mongoose), JSON Web Tokens (JWT), bcryptjs.

## Setup Instructions

### Prerequisites
- Node.js installed on your machine
- MongoDB running locally or a MongoDB Atlas URI

### 1. Clone & Install Dependencies

Open your terminal and run:

```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### 2. Environment Variables

Navigate to the `server` directory and rename `.env.example` to `.env` (or create a new `.env` file):

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/team-task-manager
JWT_SECRET=supersecretjwtkey_12345
NODE_ENV=development
```

### 3. Run the Application

You'll need two terminal windows/tabs.

**Terminal 1 (Backend):**
```bash
cd server
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd client
npm run dev
```

The application will be running at `http://localhost:5173`.

## API Endpoints

### Auth Routes (`/api/auth`)
- `POST /register` - Register a new user (Admin/Member)
- `POST /login` - Authenticate user & get token
- `GET /users` - Get all users (Protected)

### Project Routes (`/api/projects`)
- `GET /` - Get all projects (Protected)
- `POST /` - Create a project (Admin only)
- `GET /:id` - Get project by ID (Protected)
- `PUT /:id/members` - Update project members (Admin only)

### Task Routes (`/api/tasks`)
- `GET /my-tasks` - Get tasks assigned to logged-in user
- `GET /dashboard-stats` - Get user task statistics
- `GET /project/:projectId` - Get tasks by project ID
- `POST /` - Create a new task (Admin only)
- `PUT /:id/status` - Update task status (Protected)
