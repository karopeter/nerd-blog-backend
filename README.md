# Blog Platform - Backend API

A robust RESTful API built with Node.js, Express, TypeScript, and MongoDB for managing blog posts with image upload functionality via Cloudinary.

## 🚀 Features

### Core Features
- ✅ **RESTful API** with pagination and search
- ✅ **Blog Post Management** (Create, Read, List)
- ✅ **Advanced Search** - Filter by title, content, author, and tags
- ✅ **Pagination** - Configurable page size with query parameters
- ✅ **Image Upload** - Multi-image upload (up to 5 images) via Cloudinary
- ✅ **Image Optimization** - Automatic resizing and format optimization
- ✅ **Type Safety** - Full TypeScript implementation
- ✅ **Data Validation** - MongoDB schema validation
- ✅ **Error Handling** - Centralized error handling middleware
- ✅ **CORS Enabled** - Cross-origin resource sharing configured

### Bonus Features
- 🎯 **Multiple Image Support** - Upload up to 5 images per post
- 🎯 **Text Search Indexing** - MongoDB text indexes for fast search
- 🎯 **Cloud Storage** - Cloudinary integration for image hosting
- 🎯 **Request Logging** - Console logging for debugging
- 🎯 **Environment Configuration** - Secure environment variable management

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher)
- **npm** (v9 or higher)
- **MongoDB** (v6 or higher) - Local or Atlas account
- **Cloudinary Account** - For image storage ([Sign up free](https://cloudinary.com))

---

## 🛠️ Technology Stack

| Technology | Purpose |
|------------|---------|
| **Node.js** | Runtime environment |
| **Express** | Web framework |
| **TypeScript** | Type safety and developer experience |
| **MongoDB** | NoSQL database |
| **Mongoose** | MongoDB ODM |
| **Cloudinary** | Image storage and optimization |
| **Multer** | File upload middleware |
| **CORS** | Cross-origin resource sharing |
| **dotenv** | Environment variable management |

---

## 📦 Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd backend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Configuration

Create a `.env` file in the root directory:
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/blog-platform
# Or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/blog-platform

# Cloudinary Configuration (Required for image uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

#### Getting Cloudinary Credentials:
1. Sign up at [cloudinary.com](https://cloudinary.com)
2. Go to your Dashboard
3. Copy **Cloud Name**, **API Key**, and **API Secret**
4. Paste them into your `.env` file

---

## 🚀 Running the Application

### Development Mode (with auto-reload)
```bash
npm run dev
```
Server will start at `http://localhost:5000`

### Production Build
```bash
# Build TypeScript to JavaScript
npm run build

# Start production server
npm start
```

### Seed Database (Optional)
```bash
npm run seed
```
This will populate your database with sample blog posts.

---

## 📚 API Endpoints

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### 1. Get All Posts (with pagination & search)
```http
GET /posts?page=1&limit=9&search=javascript
```

**Query Parameters:**
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `page` | number | 1 | Page number |
| `limit` | number | 9 | Posts per page (max 50) |
| `search` | string | "" | Search query (title, content, author, tags) |

**Response:**
```json
{
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "Getting Started with React",
      "content": "Full post content...",
      "author": "John Doe",
      "excerpt": "Brief summary...",
      "images": [
        "https://res.cloudinary.com/.../image1.jpg",
        "https://res.cloudinary.com/.../image2.jpg"
      ],
      "coverImage": "https://res.cloudinary.com/.../image1.jpg",
      "tags": ["react", "javascript", "tutorial"],
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 5,
    "totalItems": 42,
    "itemsPerPage": 9,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

#### 2. Get Single Post
```http
GET /posts/:id
```

**Response:** Single post object

#### 3. Create New Post
```http
POST /posts
Content-Type: multipart/form-data
```

**Request Body (FormData):**
```javascript
{
  title: "Post Title",
  author: "Author Name",
  excerpt: "Brief summary",
  content: "Full post content",
  tags: "tag1, tag2, tag3",
  images: [File, File, File] // Up to 5 images
}
```

**Response:** Created post object

---

## 🗂️ Project Structure
```
backend/
├── src/
│   ├── config/
│   │   ├── database.ts       # MongoDB connection
│   │   └── cloudinary.ts     # Cloudinary configuration
│   ├── controllers/
│   │   └── Post.controller.ts # Post business logic
│   ├── middleware/
│   │   ├── errorHandler.ts   # Error handling middleware
│   │   └── upload.middleware.ts # Multer + Cloudinary setup
│   ├── models/
│   │   └── Post.model.ts     # Mongoose schema
│   ├── routes/
│   │   └── post.routes.ts    # API routes
│   ├── types/
│   │   └── index.ts          # TypeScript interfaces
│   └── server.ts             # Express app entry point
├── .env                       # Environment variables (create this)
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🔒 Security Best Practices

✅ **Implemented Security Measures:**
- **Environment Variables** - Sensitive data stored in `.env` (never committed)
- **Input Validation** - Mongoose schema validation
- **File Type Validation** - Only image files accepted
- **File Size Limits** - 5MB per image, max 5 images
- **CORS Configuration** - Controlled cross-origin access
- **Error Handling** - No sensitive info leaked in errors
- **TypeScript** - Type safety prevents runtime errors
- **Rate Limiting** - Cloudinary has built-in rate limiting

🔐 **Additional Recommendations for Production:**
- Implement rate limiting (e.g., express-rate-limit)
- Add authentication (JWT)
- Use helmet.js for HTTP headers security
- Enable HTTPS
- Implement request validation middleware
- Add logging (Winston, Morgan)
- Use a reverse proxy (Nginx)

---

## 🧪 Testing the API

### Using cURL

**Get all posts:**
```bash
curl http://localhost:5000/api/posts
```

**Search posts:**
```bash
curl "http://localhost:5000/api/posts?search=react&page=1&limit=5"
```

**Create post (with images):**
```bash
curl -X POST http://localhost:5000/api/posts \
  -F "title=Test Post" \
  -F "author=John Doe" \
  -F "excerpt=Test excerpt" \
  -F "content=Test content" \
  -F "tags=test,demo" \
  -F "images=@/path/to/image1.jpg" \
  -F "images=@/path/to/image2.jpg"
```

### Using Postman
1. Import the API endpoints
2. Set `Content-Type: multipart/form-data` for POST /posts
3. Add form-data fields and files

---

## 🐛 Troubleshooting

### MongoDB Connection Issues
```bash
# Check MongoDB is running
mongod --version

# Verify connection string in .env
MONGODB_URI=mongodb://localhost:27017/blog-platform
```

### Cloudinary Upload Errors
```bash
# Error: Must supply api_key
# Solution: Check .env file has correct Cloudinary credentials

# Verify credentials are loaded
console.log(process.env.CLOUDINARY_CLOUD_NAME) # Should not be undefined
```

### Port Already in Use
```bash
# Change port in .env
PORT=3000

# Or kill process on port 5000
lsof -ti:5000 | xargs kill -9  # Mac/Linux
netstat -ano | findstr :5000   # Windows
```

---

## 📝 Available Scripts

| Command | Description |
|---------|-------------|
| `npm install` | Install dependencies |
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Compile TypeScript to JavaScript |
| `npm start` | Start production server |

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the ISC License.

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@karopeter](https://github.com/karopeter)

---

## 🙏 Acknowledgments

- Express.js team for the robust framework
- MongoDB for the flexible database
- Cloudinary for image hosting and optimization
- TypeScript for type safety
