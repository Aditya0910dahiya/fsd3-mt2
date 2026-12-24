# Campus Facility Complaint Management System

A full-stack web application for students to submit and track campus facility complaints.

## Technologies Used
- React.js (Vite)
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- React Router
- Fetch API

## Features
- Submit campus complaints
- View all complaints
- View individual complaint details
- Update complaint status
- Delete complaints
- Dashboard with complaint statistics

## Complaint Categories
Classroom, Laboratory, Library, Washroom, Electricity, Internet, Other.

## Backend Setup
cd Backend
npm install

Create a .env file with:
PORT=5001
MONGO_URI=your_mongodb_connection_string

Run:
npm run dev

## Frontend Setup
cd Frontend
npm install
npm run dev

## API Endpoints
- POST /api/complaints
- GET /api/complaints
- GET /api/complaints/:id
- PUT /api/complaints/:id
- DELETE /api/complaints/:id
- GET /api/dashboard

## Student Details
Name: Aditya Dahiya
Roll Number: 2500320100080
## Deploy Link
Frontend (Render Static Site): https://campuscare-frontend-3y9g.onrender.com
Backend API (Render Web Service): https://fsd3-mt2-hiia.onrender.com
Database: MongoDB Atlas (CampusComplaintDB)

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/Aditya0910dahiya/fsd3-mt2)
