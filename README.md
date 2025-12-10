# Multi-Tenant Blogging Platform

A modern, scalable blogging platform built with Next.js and Node.js that supports multiple tenants, role-based access control, markdown posts, and real-time comments.

## 🚀 Features

- **Multi-Tenant Architecture**: Support multiple blogs with isolated content and users
- **Role-Based Access Control**: Admin, Author, and User roles with different permissions
- **Markdown Support**: Rich content creation with full markdown capabilities
- **Real-Time Comments**: Comment system with approval workflow
- **Image Upload & Management**: Featured images with automatic resizing and thumbnails
- **Analytics Dashboard**: Comprehensive insights into post performance and user engagement
- **Real-Time Notifications**: WebSocket-powered live updates for comments and activities
- **Post Analytics**: View counts, read time, and engagement metrics
- **User Engagement Tracking**: Monitor user activity and contribution levels
- **Trending Posts**: Discover popular content automatically
- **Responsive Design**: Modern, mobile-first UI built with Tailwind CSS
- **Authentication**: JWT-based authentication with secure password hashing
- **Post Management**: Create, edit, publish, and manage blog posts
- **Search & Pagination**: Find posts easily with search and pagination
- **Modern UI/UX**: Beautiful, intuitive interface with smooth animations

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express.js
- **PostgreSQL** database with Sequelize ORM
- **JWT** authentication
- **bcryptjs** for password hashing
- **Multer** for file uploads
- **Sharp** for image processing
- **Socket.io** for real-time WebSocket communication
- **CORS** enabled for cross-origin requests

### Frontend
- **Next.js 13** with React 18
- **Tailwind CSS** for styling
- **Heroicons** for beautiful icons
- **React Hook Form** for form management
- **Axios** for API communication
- **React Hot Toast** for notifications
- **React Markdown** for content rendering

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher)
- **PostgreSQL** (v12 or higher)
- **npm** or **yarn**

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd multi-tenant_blogging_platform
```

### 2. Database Setup

First, make sure PostgreSQL is running and create a database:

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE multi_tenant_blog;

# Exit psql
\q
```

### 3. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Set up environment variables (optional)
cp .env.example .env
# Edit .env with your database credentials

# Set up database (creates tables and seeds initial data)
npm run setup-db

# Start the backend server
npm run dev
```

The backend will run on `http://localhost:4001`

**Default Admin Credentials:**
- Email: `admin@example.com`
- Password: `admin123`

### 4. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev

### 5. Docker Setup (Recommended)

Run the entire stack with Docker Compose:

```bash
docker-compose up --build
```

The application will be available at:
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:4001`
- Database: `postgres:5432`
```

The frontend will run on `http://localhost:3001`

## 🔧 Configuration

### Backend Configuration

Edit `backend/config.js` or set environment variables:

```bash
# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=multi_tenant_blog
DB_USER=postgres
DB_PASSWORD=your_password

# JWT
JWT_SECRET=your-super-secret-jwt-key

# Server
PORT=4001
NODE_ENV=development
```

### Frontend Configuration

The frontend is configured to connect to `http://localhost:4001` by default. Update the API base URL in the auth hook if needed.

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Tenants
- `GET /api/tenants` - List all active tenants
- `POST /api/tenants` - Create new tenant (admin only)

### Posts
- `GET /api/tenants/:tenantId/posts` - List posts for a tenant
- `GET /api/tenants/:tenantId/posts/:postId` - Get specific post
- `POST /api/tenants/:tenantId/posts` - Create new post
- `PUT /api/tenants/:tenantId/posts/:postId` - Update post
- `DELETE /api/tenants/:tenantId/posts/:postId` - Delete post

### Comments
- `POST /api/tenants/:tenantId/posts/:postId/comments` - Add comment
- `PUT /api/tenants/:tenantId/posts/:postId/comments/:commentId/approve` - Approve comment

### Images
- `POST /api/upload/image` - Upload featured image
- `DELETE /api/upload/image/:filename` - Delete image

### Analytics
- `GET /api/analytics/stats/:tenantId` - Get platform statistics
- `GET /api/analytics/posts/:tenantId` - Get post performance metrics
- `GET /api/analytics/users/:tenantId` - Get user engagement data
- `GET /api/analytics/trending/:tenantId` - Get trending posts
- `POST /api/analytics/track-view/:postId` - Track post view

## 🎯 Usage

### For Users
1. **Browse Posts**: Visit the blog to read published posts
2. **Leave Comments**: Comment on posts (requires approval)
3. **Search**: Use the search bar to find specific content
4. **Register**: Create an account to access more features

### For Authors
1. **Create Posts**: Write and publish blog posts
2. **Manage Drafts**: Save work in progress
3. **Edit Content**: Update existing posts
4. **Markdown Support**: Use markdown for rich formatting

### For Admins
1. **User Management**: Manage user roles and permissions
2. **Content Moderation**: Approve comments and manage posts
3. **Tenant Management**: Create and manage multiple blog instances
4. **System Configuration**: Configure platform settings

## 🏗️ Project Structure

```
multi-tenant_blogging_platform/
├── backend/
│   ├── config.js              # Configuration file
│   ├── index.js               # Main server file
│   ├── setup-db.js            # Database setup script
│   ├── package.json           # Backend dependencies
│   └── .env.example          # Environment variables template
├── frontend/
│   ├── components/            # Reusable React components
│   │   └── Layout.js         # Main layout component
│   ├── hooks/                 # Custom React hooks
│   │   └── useAuth.js        # Authentication hook
│   ├── pages/                 # Next.js pages
│   │   ├── _app.js           # App wrapper
│   │   ├── index.js          # Homepage
│   │   ├── login.js          # Login page
│   │   ├── register.js       # Registration page
│   │   ├── blog/             # Blog pages
│   │   │   ├── index.js      # Blog listing
│   │   │   └── [id].js       # Individual post
│   │   └── create-post.js    # Post creation
│   ├── styles/                # CSS files
│   │   └── globals.css       # Global styles with Tailwind
│   ├── tailwind.config.js     # Tailwind configuration
│   ├── postcss.config.js      # PostCSS configuration
│   └── package.json           # Frontend dependencies
└── README.md                  # This file
```

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcryptjs for secure password storage
- **Role-Based Access**: Granular permissions for different user types
- **Input Validation**: Server-side validation for all inputs
- **CORS Protection**: Configurable cross-origin resource sharing
- **SQL Injection Protection**: Sequelize ORM with parameterized queries

## 💻 Development Standards

### Linting & Formatting

This project uses ESLint and Prettier to ensure code quality and consistent formatting.

**Backend:**
```bash
cd backend
npm run lint    # Check for issues
npm run format  # Fix formatting
```

**Frontend:**
```bash
cd frontend
npm run lint    # Check for issues
npm run format  # Fix formatting
```

## 🚀 Deployment

### Backend Deployment

1. Set production environment variables
2. Use a process manager like PM2
3. Set up a reverse proxy (nginx)
4. Use environment-specific database credentials

### Frontend Deployment

1. Build the production version: `npm run build`
2. Deploy to Vercel, Netlify, or your preferred hosting
3. Update API endpoints for production
4. Configure environment variables


## 🔮 Future Enhancements

- **Real-time Notifications**: WebSocket support for live updates
- **Image Upload**: File management for blog images
- **SEO Optimization**: Meta tags and sitemap generation
- **Analytics Dashboard**: Post performance metrics
- **Email Notifications**: Comment and post notifications
- **Multi-language Support**: Internationalization
- **API Rate Limiting**: Protection against abuse
- **Caching**: Redis integration for performance

---

**Happy Blogging! 🎉**
