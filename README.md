# StayFinder – Full-Stack Rental Listing Platform 🏠

StayFinder is an Airbnb-inspired full-stack rental listing platform built using **Node.js, Express.js, MongoDB, and EJS**. It allows users to explore rental properties, create and manage their own listings, upload property images, and interact through reviews and ratings.

The project focuses on backend engineering, secure authentication, authorization, database management, geospatial queries, and application performance optimization.

## 🚀 Live Demo

[**View StayFinder**](https://majorproject9307.onrender.com)


## 📸 Application Screenshots

### Homepage
![StayFinder Homepage](docs/images/homepage.png)

### Property Details
![Listing Details](docs/images/listing-details.png)

### Interactive Map
![Map Integration](docs/images/map-integration.png)

### Create Listing
![Create Listing](docs/images/create-listing.png)


### User Authentication
![signup Page](docs/images/signup.png)
![Login Page](docs/images/login.png)

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Frontend | EJS, HTML, CSS, Bootstrap 5, JavaScript |
| Authentication | Passport.js, Express Sessions |
| Session Storage | MongoDB Session Store |
| Image Storage | Cloudinary, Multer |
| Maps & Geolocation | Mapbox, GeoJSON |
| Validation | Joi |
| Security | Express Rate Limit, Secure Session Cookies |
| Performance | Mongoose `.lean()`, MongoDB Query Optimization |
| Deployment | Render |

## ✨ Features

### 🏡 Listing Management
- Create, view, update, and delete rental listings.
- Upload and manage property images using Cloudinary.
- Associate listings with their respective owners.
- Restrict listing modifications to authorized owners.
- Display rental information, descriptions, prices, and locations.

### 🔐 Authentication & Authorization
- User registration, login, and logout.
- Session-based authentication using Passport.js.
- Protected routes for authenticated users.
- Owner-based authorization for listing operations.
- Secure session cookie configuration.
- Persistent session management using MongoDB.

### ⭐ Reviews & Ratings
- Add reviews and ratings to rental listings.
- Associate reviews with registered users.
- Protect review-related operations using authentication and authorization.
- Maintain relationships between listings, users, and reviews using Mongoose references.
- Manage associated reviews when a listing is deleted.

### 🗺️ Maps & Geolocation
- Convert property addresses into geographic coordinates using Mapbox.
- Store geographical information using GeoJSON.
- Display property locations on interactive maps.
- Support location-based listing exploration using geospatial data.

### 🛡️ Application Security
- Implemented global rate limiting to control excessive requests.
- Added stricter rate limits for login and signup endpoints.
- Protected sensitive routes using authentication and authorization middleware.
- Configured session cookies with appropriate security settings.
- Used Joi validation to validate incoming listing and review data.

### ⚡ Backend & Performance Optimization
- Implemented server-side pagination to avoid fetching the entire listings collection.
- Used MongoDB `skip()` and `limit()` for paginated queries.
- Applied sorting to display the newest listings first.
- Used `countDocuments()` to calculate pagination metadata.
- Explored Mongoose `.lean()` to reduce document hydration overhead.
- Conducted database query benchmarks using different dataset sizes.
- Used response compression to reduce response payload sizes.
- Connected to MongoDB before starting the application server.

## 🛡️ Rate Limiting

Implemented endpoint-specific rate limiting using Express Rate Limit.

| Endpoint | Request Limit | Time Window |
|---|---:|---|
| General application routes | 300 requests | 15 minutes |
| Login | 10 requests | 15 minutes |
| Signup | 5 requests | 1 hour |

Requests exceeding the configured limits receive an HTTP `429 Too Many Requests` response.

### Rate Limiting Flow

The following diagram illustrates the request-processing flow,
including global and route-specific rate limiting.

![StayFinder Rate Limiting Flow](docs/images/rate-limiting-flow.png)

## 📄 Server-Side Pagination

The listings page uses server-side pagination to retrieve a limited number of records per request.

- Displays a limited number of listings per page.
- Uses MongoDB `skip()` and `limit()`.
- Sorts listings by newest first.
- Includes Previous, Next, and page navigation.
- Calculates total pages using `countDocuments()`.

This approach reduces the number of records retrieved for each page request.

## 📊 Database Performance Benchmarking

Experimented with Mongoose `.lean()` to understand its impact on MongoDB query performance.

**Why `.lean()`?**

By default, Mongoose converts query results into full Mongoose documents, which provide additional features such as change tracking and document methods.

Using `.lean()` returns plain JavaScript objects instead, avoiding document hydration overhead.

**Benchmark approach:**
- Tested datasets containing 1,000, 5,000, and 10,000+ listings.
- Executed warm-up queries before measurements.
- Performed repeated benchmark iterations.
- Compared normal Mongoose queries against `.lean()` queries.
- Used median execution times to reduce the impact of individual slow requests.

**Key takeaway:**

`.lean()` can reduce Mongoose overhead for read-only operations, but actual performance improvements depend on dataset size, query workload, and execution conditions.

## 📁 Project Structure

```text
MajorProject9307/
│
├── app.js
├── package.json
├── package-lock.json
│
├── controllers/
│   ├── listings.js
│   └── ...
│
├── models/
│   ├── listing.js
│   ├── review.js
│   └── user.js
│
├── routes/
│   ├── listing.js
│   ├── review.js
│   └── users.js
│
├── middleware/
│
├── utils/
│   └── rateLimiter.js
│
├── views/
│   ├── listings/
│   ├── users/
│   └── layouts/
│
└── public/
    ├── css/
    ├── js/
    └── images/
```

*Some directories may contain additional files not shown above.*

## ⚙️ Getting Started

### Prerequisites

- Node.js 22 or compatible version
- npm
- MongoDB Atlas account or local MongoDB instance
- Cloudinary account
- Mapbox access token

### 1. Clone the Repository

```bash
git clone https://github.com/RishiRaj5495/MajorProject9307.git
```

### 2. Navigate to the Project

```bash
cd MajorProject9307
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory.

Add the environment variables required by your application:

```env
PORT=8080

ATLASDB_URL=your_mongodb_connection_string
SECRET=your_session_secret

CLOUD_NAME=your_cloudinary_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret

MAP_TOKEN=your_mapbox_access_token
```

**Important:**
- Use the exact environment variable names expected by your application.
- Never commit your `.env` file.
- Never expose database credentials, API keys, or session secrets.
- Ensure your MongoDB Atlas network access settings allow your application to connect.

### 5. Start the Application

```bash
node app.js
```

Open your browser and visit:

```text
http://localhost:8080
```

## 🧠 What I Learned

Through this project, I gained practical experience in:

- Building a full-stack application using MVC architecture.
- Designing RESTful routes and separating business logic into controllers.
- Implementing authentication and authorization using Passport.js.
- Managing MongoDB relationships using Mongoose references and `populate()`.
- Handling image uploads through Multer and Cloudinary.
- Working with GeoJSON and geospatial data.
- Implementing endpoint-specific rate limiting.
- Building server-side pagination using MongoDB queries.
- Managing sessions and configuring secure cookies.
- Understanding Mongoose document hydration and `.lean()`.
- Benchmarking database queries with different dataset sizes.
- Handling application errors and HTTP status codes.

## 👨‍💻 Developer

**Rishi Raj Chandra**

- GitHub: [RishiRaj5495](https://github.com/RishiRaj5495)
- Portfolio: [My Portfolio](https://my-portfolio-3jcf.onrender.com)
- LinkedIn: [Connect on LinkedIn](https://www.linkedin.com/in/rishi-raj-chandra-260859296/)

---

⭐ If you find this project interesting, consider giving the repository a star!

*Built to explore practical full-stack development, backend engineering, database optimization, authentication, security, and scalable application design.*
