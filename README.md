# Primetrade - Task Management System

A scalable REST API with Authentication & Role-Based Access Control, built with the MERN stack. This project demonstrates secure backend development practices with a modern, responsive frontend interface.

## 🚀 Features

### Backend

- ✅ User registration & login with JWT authentication
- ✅ Password hashing using bcryptjs
- ✅ Role-based access control (User & Admin)
- ✅ Complete CRUD operations for Tasks
- ✅ API versioning (v1)
- ✅ Input validation & sanitization
- ✅ Comprehensive error handling
- ✅ MongoDB database with Mongoose ODM

### Frontend

- ✅ React.js with Vite
- ✅ Beautiful, responsive UI with Tailwind CSS
- ✅ User registration & login
- ✅ Protected dashboard with JWT
- ✅ Task management (Create, Read, Update, Delete)
- ✅ Filter tasks by status and priority
- ✅ Real-time error/success notifications
- ✅ Modern, clean design

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher)
- **MongoDB** (local installation or MongoDB Atlas connection string)
- **npm** or **yarn**

## 🛠️ Installation & Setup

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd Primetrade
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file manually or copy from env.example
# Create a file named .env in the backend directory with the following content:
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/primetrade
# JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
# JWT_EXPIRE=7d
# NODE_ENV=development
#
# Or on Windows PowerShell:
# Copy-Item env.example .env
# Then edit .env with your configuration

# Start the server (development mode with nodemon)
npm run dev

# Or start in production mode
npm start
```

The backend server will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
# Open a new terminal, navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will run on `http://localhost:3000`

### 4. MongoDB Setup

#### Option A: Local MongoDB

- Ensure MongoDB is running on your local machine
- Default connection: `mongodb://localhost:27017/primetrade`

#### Option B: MongoDB Atlas (Cloud)

- Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create a cluster and get your connection string
- Update `MONGODB_URI` in backend `.env` file

### 5. Create First Admin User

**Important**: By default, all new registrations create users with `role: "user"`. You need to create the first admin manually.

#### Method 1: Using the Script (Recommended)

```bash
cd backend
node scripts/createAdmin.js <email> <password> <name>
```

Example:

```bash
node scripts/createAdmin.js admin@example.com admin123 "Admin User"
```

#### Method 2: Via MongoDB Shell

1. Connect to your MongoDB database
2. Run:

```javascript
use primetrade
db.users.insertOne({
  name: "Admin User",
  email: "admin@example.com",
  password: "$2a$10$...", // Use bcrypt hash (can be generated via script)
  role: "admin",
  createdAt: new Date(),
  updatedAt: new Date()
})
```

#### Method 3: Via API (After First Admin is Created)

1. Create a regular user first via registration
2. Login as an existing admin
3. Use the promote endpoint:

```bash
PUT /api/v1/users/:userId/promote
Authorization: Bearer <admin_token>
```

## 📚 API Endpoints

### Authentication

- `POST /api/v1/auth/register` - Register a new user
- `POST /api/v1/auth/login` - Login user
- `GET /api/v1/auth/me` - Get current user profile (Protected)

### Tasks

- `GET /api/v1/tasks` - Get all tasks (Protected, filtered by user role)
- `GET /api/v1/tasks/:id` - Get task by ID (Protected)
- `POST /api/v1/tasks` - Create a new task (Protected)
- `PUT /api/v1/tasks/:id` - Update task (Protected)
- `DELETE /api/v1/tasks/:id` - Delete task (Protected)

### Users (Admin Only)

- `GET /api/v1/users` - Get all users (Admin only)
- `GET /api/v1/users/:id` - Get user by ID (Admin only)
- `PUT /api/v1/users/:id/promote` - Promote user to admin (Admin only)

### Health Check

- `GET /health` - Server health check
- `GET /` - API information

**Note:** All protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## 🔐 Security Features

- **Password Hashing**: bcryptjs with salt rounds
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: express-validator for request validation
- **Input Sanitization**: Automatic trimming and normalization
- **Role-Based Access**: User and Admin role separation
- **CORS**: Configured for cross-origin requests
- **Error Handling**: Centralized error handling middleware

## 🗄️ Database Schema

### User Model

```javascript
{
  name: String (required, 2-50 chars),
  email: String (required, unique, validated),
  password: String (required, min 6 chars, hashed),
  role: String (enum: 'user' | 'admin', default: 'user'),
  createdAt: Date,
  updatedAt: Date
}
```

### Task Model

```javascript
{
  title: String (required, 3-100 chars),
  description: String (optional, max 500 chars),
  status: String (enum: 'pending' | 'in-progress' | 'completed', default: 'pending'),
  priority: String (enum: 'low' | 'medium' | 'high', default: 'medium'),
  createdBy: ObjectId (reference to User),
  createdAt: Date,
  updatedAt: Date
}
```

## 📖 API Documentation

Once the server is running, visit:

- **Swagger UI**: `http://localhost:5000/api-docs`

The Swagger documentation provides:

- Interactive API testing
- Request/response schemas
- Authentication requirements
- Example requests

## 🎨 Frontend Features

- **Modern UI**: Clean, responsive design with Tailwind CSS
- **Authentication Pages**: Beautiful login and registration forms
- **Protected Dashboard**: JWT-protected route with user info
- **Task Management**: Full CRUD interface with modal dialogs
- **Filtering**: Filter tasks by status and priority
- **Notifications**: Toast notifications for success/error messages
- **Loading States**: Visual feedback during API calls

## 🚀 Deployment

### Backend Deployment

1. Set environment variables in production
2. Use process manager like PM2: `pm2 start server.js`
3. Configure reverse proxy (nginx) if needed
4. Ensure MongoDB connection is configured

### Frontend Deployment

1. Build the production bundle: `npm run build`
2. Deploy `dist` folder to hosting service (Vercel, Netlify, etc.)
3. Update API base URL in environment variables

## 📊 Scalability Considerations

### Current Architecture

- **Modular Structure**: Separate routes, controllers, models, and middleware
- **API Versioning**: Easy to add new API versions (v2, v3, etc.)
- **Database Indexing**: Indexed fields for better query performance
- **Pagination**: Implemented for task listing

### Future Scalability Enhancements

1. **Caching Layer**: Integrate Redis for frequently accessed data
2. **Load Balancing**: Use Nginx or cloud load balancers
3. **Microservices**: Split into separate services (auth, tasks, users)
4. **Database Sharding**: Partition MongoDB collections for large datasets
5. **CDN**: Serve static assets via CDN
6. **Message Queue**: Use RabbitMQ/Kafka for async processing
7. **Containerization**: Docker for consistent deployments
8. **Monitoring**: Add logging and monitoring (Winston, Sentry)

## 🧪 Testing the APIs

### Using Postman/cURL

```bash
# Register
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'

# Get Tasks (with token)
curl -X GET http://localhost:5000/api/v1/tasks \
  -H "Authorization: Bearer <your_token>"
```

## 📝 Project Structure

```
Primetrade/
├── backend/
│   ├── controllers/       # Request handlers
│   │   ├── auth.controller.js
│   │   ├── task.controller.js
│   │   └── user.controller.js
│   ├── middleware/        # Custom middleware
│   │   ├── auth.middleware.js
│   │   └── errorHandler.middleware.js
│   ├── models/           # Mongoose models
│   │   ├── User.model.js
│   │   └── Task.model.js
│   ├── routes/           # API routes
│   │   ├── auth.routes.js
│   │   ├── task.routes.js
│   │   └── user.routes.js
│   ├── utils/            # Utility functions
│   │   └── generateToken.util.js
│   ├── .env.example      # Environment variables template
│   ├── .gitignore
│   ├── package.json
│   └── server.js         # Entry point
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/   # React components
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── TaskCard.jsx
│   │   │   └── TaskModal.jsx
│   │   ├── pages/        # Page components
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── utils/        # Utility functions
│   │   │   ├── api.js
│   │   │   └── auth.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
└── README.md
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Primetrade Development Team**

## 🙏 Acknowledgments

- Express.js team for the excellent framework
- MongoDB for the robust database solution
- React team for the amazing frontend library
- Tailwind CSS for the utility-first CSS framework
- All open-source contributors

---

**Note**: This project was built as a demonstration of scalable backend development practices. For production use, ensure proper security hardening, environment variable management, and comprehensive testing.
