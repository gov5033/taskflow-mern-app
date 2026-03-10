# TaskFlow - Task Management System

A full-stack MERN task management application that allows users to register, login, create, update, delete, and manage their tasks.

## Features

### Authentication
- User registration and login
- JWT token-based authentication
- Protected routes
- Password hashing with bcrypt

### Task Management
- Create new tasks
- Edit existing tasks
- Delete tasks
- Mark tasks as complete/incomplete
- Filter tasks by status (All, Pending, In Progress, Completed)
- Task statistics dashboard

### Tech Stack

#### Frontend
- React.js
- React Router for navigation
- Axios for API calls
- Tailwind CSS for styling

#### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcrypt for password hashing

## Project Structure

```
todoapp/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── tasks.js
│   ├── middleware/
│   │   └── auth.js
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── PrivateRoute.js
│   │   │   ├── TaskForm.js
│   │   │   ├── TaskFilter.js
│   │   │   └── TaskList.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── Dashboard.js
│   │   │   ├── Login.js
│   │   │   └── Register.js
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   └── tailwind.config.js
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file with the following variables:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskflow
JWT_SECRET=your_jwt_secret_key_here_change_in_production
NODE_ENV=development
```

4. Start the backend server:
```bash
npm run dev
```

The backend will be running on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the frontend development server:
```bash
npm start
```

The frontend will be running on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/verify` - Verify JWT token

### Tasks
- `GET /api/tasks` - Get all tasks for authenticated user
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task
- `PATCH /api/tasks/:id/toggle` - Toggle task completion status

## Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Task Collection
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  status: String (pending, in-progress, completed),
  userId: ObjectId (ref: User),
  createdAt: Date,
  updatedAt: Date
}
```

## Usage

1. Register for a new account or login with existing credentials
2. View your dashboard with task statistics
3. Create new tasks using the "Add New Task" button
4. Edit existing tasks by clicking the "Edit" button
5. Mark tasks as complete by checking the checkbox
6. Delete tasks using the "Delete" button
7. Filter tasks by status using the filter buttons
8. Logout when done

## Development

### Running in Development Mode

1. Start the backend server:
```bash
cd backend && npm run dev
```

2. Start the frontend server:
```bash
cd frontend && npm start
```

### Building for Production

1. Build the frontend:
```bash
cd frontend && npm run build
```

2. The build files will be in the `build` directory

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License
