# Lead Management Dashboard (Studebt_Khabri)

A full-stack Mini CRM dashboard built with **Next.js 15 (Frontend)** and **Bun + Express (Backend)** with **MongoDB**.

## Features
- **Lead Management**: Create, view, search, filter, sort, and paginate leads.
- **Analytics**: View total leads, converted leads, and conversion rates.
- **Authentication**: Simple login system.
- **Responsive Design**: Mobile-friendly UI with Glassmorphism aesthetics.
- **Seeding**: Script to generate 500+ dummy leads.

## Technology Stack
- **Frontend**: Next.js, React, Tailwind CSS (v4).
- **Backend**: Bun, Express, Mongoose.
- **Database**: MongoDB.

## Setup Instructions

### Prerequisites
- Node.js or Bun installed.
- MongoDB installed locally or an Atlas connection string.

### 1. Clone the Repository
```bash
git clone <repo-url>
cd Studebt_Khabri
```

### 2. Backend Setup
Navigate to the backend folder:
```bash
cd backend
bun install
```

Create a `.env` file in `backend/` based on the example:
```env
PORT=8080
MONGO_URI=mongodb://localhost:27017/studebt_khabri
JWT_SECRET=your_jwt_secret
FRONTEND_URL=http://localhost:3000
```

Seed the database with dummy data:
```bash
bun run seed
```

Start the backend server:
```bash
bun run dev
```
The server will run on `http://localhost:8080`.

### 3. Frontend Setup
Navigate to the frontend folder:
```bash
cd ../frontend
bun install
```

Create a `.env.local` file in `frontend/`:
```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

Start the frontend development server:
```bash
bun run dev
```
The app will run on `http://localhost:3000`.

## Deployment

### Backend (Render/Railway)
1. Push code to GitHub.
2. Create a new service on Render.com linked to the repo.
3. Set Root Directory to `backend`.
4. Set Build Command to `bun install` (or npm install if using node).
5. Set Start Command to `bun index.ts` (or node index.js).
6. Add Environment Variables (`MONGO_URI`, `JWT_SECRET`, etc.).

### Frontend (Vercel)
1. Push code to GitHub.
2. Import project in Vercel.
3. Set Root Directory to `frontend`.
4. Vercel automatically detects Next.js.
5. Add `NEXT_PUBLIC_API_URL` environment variable pointing to your deployed backend URL.

## Demo Credentials
- **Email**: admin@example.com
- **Password**: admin123 (or any, logic is open for demo)
