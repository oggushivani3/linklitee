# LinkLitee Pro - URL Shortening SaaS

LinkLitee Pro is a production-ready URL shortener built with the MERN stack (MongoDB, Express, React, Node.js). It features custom aliases, robust analytics, user authentication, and a modern, fully responsive UI.

## Features
- **JWT Authentication**: Secure login and registration.
- **Custom Aliases**: Logged-in users can create custom short links (e.g., `linklitee.com/my-campaign`).
- **Real-time Analytics**: Track total links, total clicks, and view click history charts.
- **QR Code Generation**: Automatically generate and download QR codes for your short links.
- **Premium UI**: Built with Tailwind CSS and Framer Motion for beautiful animations and a true SaaS feel.

## Local Development

### 1. Database Setup
You will need a MongoDB database. You can create a free cluster at [MongoDB Atlas](https://www.mongodb.com/atlas/database).

### 2. Backend Setup
1. Navigate to the `server` directory: `cd server`
2. Install dependencies: `npm install`
3. Create a `.env` file based on `.env.example`:
```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
NODE_ENV=development
```
4. Start the server: `npm run dev`

### 3. Frontend Setup
1. Navigate to the root directory.
2. Install dependencies: `npm install`
3. Create a `.env` file:
```
VITE_API_URL=http://localhost:5000/api
```
4. Start the Vite server: `npm run dev`

## Deployment Guide

### Deploying the Backend (Render)
1. Push your code to GitHub.
2. Log in to [Render.com](https://render.com) and click **New > Web Service**.
3. Connect your GitHub repository.
4. Settings:
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Root Directory: `server`
5. Environment Variables:
   - Add `MONGODB_URI`
   - Add `JWT_SECRET`
   - Add `NODE_ENV=production`
6. Click **Deploy**. Note the generated URL (e.g., `https://linklitee-api.onrender.com`).

### Deploying the Frontend (Vercel)
1. Log in to [Vercel.com](https://vercel.com) and click **Add New > Project**.
2. Connect the same GitHub repository.
3. Settings:
   - Framework Preset: `Vite`
   - Root Directory: `./`
4. Environment Variables:
   - Add `VITE_API_URL` and set it to your Render backend URL **plus `/api`** (e.g., `https://linklitee-api.onrender.com/api`).
5. Click **Deploy**.

## Architecture
- **Frontend**: React, Vite, Tailwind CSS, Framer Motion, Recharts, React Router.
- **Backend**: Node.js, Express, Mongoose, JWT, bcryptjs, Helmet, express-rate-limit.
- **Database**: MongoDB.
