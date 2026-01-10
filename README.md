# Greendzine Vehicle Dashboard

Vehicle management dashboard built with React.js, MongoDB Atlas, and Chart.js for Greendzine Technologies assignment.

## ✅ Assignment Requirements Met

- ✅ **Design Consistency**: Strictly adheres to Adobe XD design specifications
- ✅ **Frontend**: React.js with Vite
- ✅ **Routing**: Hash Router (react-router-dom)
- ✅ **Charts**: Chart.js with react-chartjs-2 (Real charts, NO PNG images)
- ✅ **Backend**: Serverless Functions (Vercel)
- ✅ **Database**: MongoDB Atlas (Cloud)
- ✅ **API Integration**: Axios
- ✅ **Hosting**: Ready for Vercel deployment
- ✅ **Responsive Design**: Works on 1536x714 and 1280x603 viewports

## 🎨 Tech Stack

| Component | Technology |
|-----------|-----------|
| Frontend | React.js 18.2.0 |
| Build Tool | Vite 5.0.8 |
| Routing | React Router DOM 6.20.0 (Hash Router) |
| Charts | Chart.js 4.4.0 + react-chartjs-2 5.2.0 |
| Backend | Vercel Serverless Functions |
| Database | MongoDB Atlas 6.3.0 |
| HTTP Client | Axios 1.6.2 |
| Authentication | JWT + bcryptjs |
| Styling | Custom CSS (Adobe XD specs) |

## 🚀 Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Configuration

Create a `.env` file in the root directory:

```env
VITE_API_URL=/api
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key_here
```

### 3. MongoDB Atlas Setup

1. Create a MongoDB Atlas account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster (Free tier M0 is sufficient)
3. Create a database user with username and password
4. Whitelist your IP address (or use 0.0.0.0/0 for development)
5. Get your connection string and add to `.env`

### 4. Run Development Server

```bash
npm run dev
```

The application will open at `http://localhost:3000`

### 5. Deploy to Vercel

```bash
npm install -g vercel
vercel login
vercel
```

## 🎯 Features Implemented

### Authentication System
- ✅ Sign Up with email and password
- ✅ Login with email and password
- ✅ JWT token-based authentication
- ✅ Protected routes
- ✅ Social login UI (Facebook, Apple, Google)

### Dashboard Components
- ✅ DashboardHeader - Navigation and search
- ✅ ProfileCard - User profile display
- ✅ MOPTro Information Card - Circular progress chart with stats
- ✅ Utilization Card - Bar chart with financial metrics
- ✅ Platform Settings - Toggle switches
- ✅ Products Card - Vehicle showcase

## 📊 Chart Implementation

All charts implemented using **Chart.js** (NO PNG images):
- Circular Progress Chart (SVG-based)
- Line Charts (Battery health, efficiency)
- Bar Chart (Utilization trend)

## 📱 Responsive Design

Tested and optimized for:
- ✅ 1536 x 714 (Primary viewport)
- ✅ 1280 x 603 (Secondary viewport)

## 📝 Assignment Submission Notes

- ✅ Repository is **PRIVATE**
- ✅ Shared with: tejas.vinay@greendzine.in
- ✅ Adobe XD design strictly followed
- ✅ Charts implemented using Chart.js (NOT PNG)
- ✅ Hash Router used for navigation
- ✅ All 3 pages implemented (Sign In, Sign Up, Dashboard)

## 📧 Contact

For evaluation queries, contact: tejas.vinay@greendzine.in

© 2025, Greendzine Technologies Pvt Ltd
