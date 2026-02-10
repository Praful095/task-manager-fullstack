# Task Manager - Full Stack Application

A modern, scalable Task Manager application built with React.js frontend and Node.js/Express backend, featuring JWT authentication, CRUD operations, and a responsive dashboard.

## Features

### Authentication & Security
- JWT-based authentication with secure token storage
- Password hashing using bcrypt (12 salt rounds)
- Protected routes with role-based access control
- Input validation and sanitization
- CORS configuration for secure cross-origin requests

### Task Management
- Create, Read, Update, Delete (CRUD) tasks
- Task status tracking (pending, in-progress, completed, cancelled)
- Priority levels (low, medium, high, urgent)
- Due date management
- Tag system for task categorization
- Bulk operations (update/delete multiple tasks)
- Search and filter functionality

### Dashboard & Analytics
- Task statistics overview
- Completion rate tracking
- Status and priority breakdown
- Recent tasks display
- Progress visualization

### User Profile
- Profile management
- Password change functionality
- Account deletion
- Bio, phone, and location fields

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS** for styling
- **shadcn/ui** for UI components
- **React Router** for navigation
- **Axios** for API requests
- **Context API** for state management

### Backend
- **Node.js** with Express
- **MongoDB Atlas** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **express-validator** for input validation
- **CORS** for cross-origin handling

## Project Structure

```
├── backend/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   ├── userController.js    # User management
│   │   └── taskController.js    # Task CRUD operations
│   ├── middleware/
│   │   ├── auth.js              # JWT verification
│   │   └── validator.js         # Input validation
│   ├── models/
│   │   ├── User.js              # User schema
│   │   └── Task.js              # Task schema
│   ├── routes/
│   │   ├── authRoutes.js        # Auth endpoints
│   │   ├── userRoutes.js        # User endpoints
│   │   └── taskRoutes.js        # Task endpoints
│   ├── .env                     # Environment variables
│   ├── .env.example             # Example env file
│   ├── .gitignore               # Git ignore rules
│   ├── package.json             # Dependencies
│   ├── postman_collection.json  # API documentation
│   └── server.js                # Entry point
│
├── src/
│   ├── components/
│   │   ├── ui/                  # shadcn/ui components
│   │   ├── Layout.tsx           # App layout
│   │   └── ProtectedRoute.tsx   # Route protection
│   ├── context/
│   │   ├── AuthContext.tsx      # Auth state management
│   │   └── TaskContext.tsx      # Task state management
│   ├── pages/
│   │   ├── Login.tsx            # Login page
│   │   ├── Register.tsx         # Register page
│   │   ├── Dashboard.tsx        # Dashboard page
│   │   ├── Tasks.tsx            # Tasks management
│   │   └── Profile.tsx          # Profile page
│   ├── services/
│   │   └── api.ts               # API service
│   ├── types/
│   │   └── index.ts             # TypeScript types
│   ├── App.tsx                  # Main app component
│   └── main.tsx                 # Entry point
│
├── .env                         # Frontend env variables
├── .env.example                 # Example env file
├── .gitignore                   # Git ignore rules
├── package.json                 # Dependencies
├── tailwind.config.js           # Tailwind configuration
├── tsconfig.json                # TypeScript configuration
└── vite.config.ts               # Vite configuration
```

## Quick Start

### Prerequisites
- Node.js 18+ 
- MongoDB Atlas account
- npm or yarn

### 1. Clone and Setup

```bash
# Clone the repository
git clone <your-repo-url>
cd task-manager

# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

### 2. Environment Configuration

#### Backend (.env)
```env
MONGODB_URI=mongodb+srv://hustler:dbpassword@lazzydev.pdbtiee.mongodb.net/taskmanager?appName=lazzydev
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

#### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Run the Application

```bash
# Terminal 1: Start Backend
cd backend
npm run dev

# Terminal 2: Start Frontend (from root directory)
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## API Documentation

### Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | /api/auth/register | Register new user | No |
| POST | /api/auth/login | Login user | No |
| GET | /api/auth/me | Get current user | Yes |
| POST | /api/auth/logout | Logout user | Yes |
| POST | /api/auth/refresh | Refresh token | Yes |

### User Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | /api/users/profile | Get user profile | Yes |
| PUT | /api/users/profile | Update profile | Yes |
| PUT | /api/users/change-password | Change password | Yes |
| DELETE | /api/users/profile | Delete account | Yes |

### Task Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | /api/tasks | Get all tasks | Yes |
| POST | /api/tasks | Create task | Yes |
| GET | /api/tasks/:id | Get single task | Yes |
| PUT | /api/tasks/:id | Update task | Yes |
| DELETE | /api/tasks/:id | Delete task | Yes |
| PATCH | /api/tasks/:id/status | Update status | Yes |
| GET | /api/tasks/stats/overview | Get statistics | Yes |
| PATCH | /api/tasks/bulk/update | Bulk update | Yes |
| DELETE | /api/tasks/bulk/delete | Bulk delete | Yes |

### Query Parameters for GET /api/tasks

| Parameter | Type | Description |
|-----------|------|-------------|
| status | string | Filter by status |
| priority | string | Filter by priority |
| search | string | Search in title/description |
| sortBy | string | Sort field (default: createdAt) |
| order | string | Sort order: asc/desc |
| page | number | Page number |
| limit | number | Items per page |

## Testing with Postman

1. Import the `backend/postman_collection.json` file into Postman
2. Set the `baseUrl` variable to your API URL
3. Run the "Register" request to create a user
4. Run the "Login" request to get a token
5. The token will be automatically used for protected routes

## Scalability & Production Considerations

### 1. Database Optimization
- **Indexing**: All frequently queried fields are indexed (email, user, status, priority, dueDate)
- **Text Search**: Implemented text indexes for search functionality
- **Connection Pooling**: MongoDB connection pooling for handling concurrent requests
- **Database Sharding**: For horizontal scaling with large datasets

### 2. Caching Strategy
```javascript
// Recommended: Add Redis for caching
- Cache user sessions
- Cache frequently accessed tasks
- Cache dashboard statistics
- Implement cache invalidation on updates
```

### 3. API Rate Limiting
```javascript
// Recommended: Add rate limiting
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);
```

### 4. Security Enhancements
- **Helmet.js**: Add security headers
- **HPP**: Prevent HTTP Parameter Pollution
- **Mongo Sanitize**: Prevent NoSQL injection
- **CORS**: Restrict to specific origins in production
- **SSL/TLS**: Enforce HTTPS

### 5. File Upload Handling
```javascript
// For avatar uploads, use:
- Multer for file handling
- Cloudinary/AWS S3 for storage
- Image compression before upload
```

### 6. Monitoring & Logging
```javascript
// Recommended tools:
- Winston for logging
- Morgan for request logging
- Sentry for error tracking
- PM2 for process management
```

### 7. Frontend Optimizations
- **Code Splitting**: Lazy load routes
- **Service Workers**: Enable offline functionality
- **Image Optimization**: Use WebP format
- **CDN**: Serve static assets from CDN
- **Build Optimization**: Tree shaking, minification

### 8. Deployment Architecture
```
Production Setup:
├── Load Balancer (Nginx)
├── App Servers (Node.js - Multiple instances)
├── Database (MongoDB Atlas / Self-hosted Replica Set)
├── Redis (Caching & Sessions)
├── CDN (Static assets)
└── Monitoring (PM2, Sentry)
```

### 9. Environment-Specific Configurations
```javascript
// config/production.js
module.exports = {
  db: {
    uri: process.env.MONGODB_URI,
    options: {
      maxPoolSize: 50,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    }
  },
  jwt: {
    expiresIn: '1d', // Shorter expiry in production
    issuer: 'your-domain.com'
  }
};
```

### 10. CI/CD Pipeline
```yaml
# .github/workflows/deploy.yml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Install dependencies
        run: npm ci
      - name: Run tests
        run: npm test
      - name: Build
        run: npm run build
      - name: Deploy
        run: # Your deployment commands
```

## Security Checklist

- [x] Password hashing with bcrypt
- [x] JWT token authentication
- [x] Input validation with express-validator
- [x] CORS configuration
- [x] Error handling without exposing sensitive info
- [x] Protected routes middleware
- [ ] Rate limiting (recommended for production)
- [ ] Helmet.js security headers (recommended for production)
- [ ] HTTPS enforcement (recommended for production)
- [ ] Content Security Policy (recommended for production)

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, email saami@primetrade.ai or create an issue in the repository.

---

**Built with by [Your Name]** for the Frontend Developer Intern Assignment at PrimeTrade AI
