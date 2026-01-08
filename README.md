# Greendzine Vehicle Dashboard

Vehicle management dashboard built with React.js, MongoDB Atlas, and Chart.js.

## Tech Stack

- **Frontend:** React.js with Vite
- **Routing:** React Router (Hash Router)
- **Charts:** Chart.js with react-chartjs-2
- **Backend:** Serverless Functions (Vercel)
- **Database:** MongoDB Atlas
- **API:** Axios
- **Hosting:** Vercel

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Configuration

Create a `.env` file in the root directory:

```
VITE_API_URL=http://localhost:3000/api
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key_here
```

### 3. MongoDB Atlas Setup

1. Create a MongoDB Atlas account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster
3. Create a database user
4. Whitelist your IP address
5. Get your connection string and add it to `.env`

### 4. Run Development Server

```bash
npm run dev
```

### 5. Build for Production

```bash
npm run build
```

### 6. Deploy to Vercel

```bash
npm install -g vercel
vercel login
vercel
```

## Features

- User Authentication (Sign Up/Login)
- Vehicle Dashboard with real-time data
- Interactive charts (Chart.js)
- Responsive design (1536x714, 1280x603)
- Secure API endpoints
- Cloud MongoDB integration

## Project Structure

```
greendzine-vehicle-dashboard/
├── api/                    # Serverless API functions
│   ├── auth/              # Authentication endpoints
│   ├── config/            # Database configuration
│   └── vehicles/          # Vehicle data endpoints
├── public/                # Static assets
│   └── assets/
│       └── images/
├── src/                   # Source files
│   ├── components/
│   │   ├── Auth/         # Login/Signup components
│   │   ├── Common/       # Reusable components
│   │   └── Dashboard/    # Dashboard components
│   ├── styles/           # CSS files
│   └── utils/            # Utility functions
├── .env                  # Environment variables
├── package.json
└── vercel.json          # Vercel configuration
```

## Notes

- This repository is PRIVATE for assignment evaluation
- Shared with: tejas.vinay@greendzine.in
- Design strictly follows Adobe XD specifications
- Charts implemented using Chart.js (no PNG images)
