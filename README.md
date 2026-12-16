# ShopSphere – MERN Stack E-Commerce Platform

ShopSphere is a full stack ecommerce web application built using the MERN stack. It provides a simple and user-friendly shopping experience for customers and a dedicated dashboard for administrators to manage products, categories, users, and orders.

The project focuses on essential ecommerce functionality, secure authentication, product management, and responsive UI design.


## Features

### Customer Features

- Browse available products.
- Search products by name.
- Filter products by category and price range.
- Sort products by newest, price, and name.
- Navigate products using server-side pagination.
- View individual product details.
- Add products to the shopping cart.
- Manage cart items and quantities.
- Place orders using Cash on Delivery (COD).
- View a responsive shopping interface.

### Admin Features

- Admin dashboard with key store statistics.
- View total products, users, and orders.
- Manage products (Create, Read, Update, Delete).
- Upload product images.
- Manage product categories.
- View and manage customer orders.
- Update order statuses.
- View and manage registered users.
- Monitor low-stock products.

### Authentication & Security

- Role-based access control (Admin and Customer).
- Secure authentication using HTTP-only cookies.
- Protected routes for authenticated users.
- Backend authorization for admin operations.
- CORS configuration with credentials.

## Technology Stack

### Frontend

- **React.js** – Building user interfaces.
- **Vite** – Frontend development and build tool.
- **React Router** – Client-side routing.
- **TanStack Query** – Server-state management and data fetching.
- **Axios** – API requests.
- **Tailwind CSS** – Styling and responsive layouts.
- **Lucide React** – Icons.
- **Sonner** – Toast notifications.

### Backend

- **Node.js** – JavaScript runtime.
- **Express.js** – Backend framework and REST API.
- **MongoDB** – NoSQL database.
- **Mongoose** – MongoDB object modeling.
- **JWT** – Authentication.
- **Cookie Parser** – Handling authentication cookies.
- **Multer** – File and image uploads.
- **Cloudinary** – Cloud-based image storage.

### Development & Deployment

- **Postman** – API testing.
- **MongoDB Atlas** – Cloud database.
- **Cloudinary** – Image hosting.
- **Vercel** – Frontend deployment.
- **Render** – Backend deployment.
- **Git & GitHub** – Version control.

## Project Structure

```text
ShopSphere/
│
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Application pages
│   │   ├── layouts/        # Page layouts
│   │   ├── services/       # API service functions
│   │   ├── hooks/          # Custom hooks
│   │   └── ...
│   └── package.json
│
├── backend/                 # Express backend
│   ├── controllers/        # Request handlers
│   ├── models/             # Mongoose models
│   ├── routes/             # API routes
│   ├── middleware/         # Custom middleware
│   ├── utils/              # Helper functions
│   └── package.json
│
└── README.md
```


## Getting Started

Follow these steps to run ShopSphere locally.

### 1. Clone the Repository

```bash
git clone https://github.com/Muhammadyasir77/ShopSphere.git

cd ShopSphere
```

### 2. Install Dependencies

Install the frontend dependencies:

```bash
cd frontend
npm install
```

Install the backend dependencies:

```bash
cd ../backend
npm install
```

### 3. Environment Variables

Create a `.env` file in your backend directory and configure the required environment variables.

Example:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
etc from .env.example file
```

Create a `.env` file in your frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Make sure the environment variable names match those used in your application code.

### 4. Run the Application

Start the backend:

```bash
cd backend
npm run dev
```

Start the frontend in another terminal:

```bash
cd frontend
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

## Order Management

ShopSphere uses Cash on Delivery (COD) for order placement.

Orders support the following statuses:

- Pending
- Processing
- Shipped
- Delivered
- Cancelled

Administrators can manage orders and update their statuses through the admin dashboard.

## Future Improvements

- Online payment gateway integration.
- Wishlist functionality.
- Product reviews and ratings.
- Advanced sales analytics.
- Email notifications.
- Improved order tracking.

## Live Demo

- **Frontend:** https://shopsphere-frontend-six-mu.vercel.app
- **Backend API:** https://shopsphere-backend-bkrl.onrender.com
- **GitHub Repository:** https://github.com/Muhammadyasir77/ShopSphere

## Author

**Muhammad Yasir**

BS Computer Science Student | Full-Stack Developer

GitHub: [Muhammadyasir77](https://github.com/Muhammadyasir77)
