# LifeLink — Smart Blood Donation & Emergency Management System

LifeLink is a full-stack healthcare platform for blood donation coordination, emergency response, hospital coordination, donor discovery, and blood bank inventory management.

## Stack

- Frontend: React + Vite + TypeScript + Tailwind + Redux Toolkit
- Backend: Node.js + Express + TypeScript + MongoDB + Mongoose + Socket.IO
- Auth: JWT + bcrypt + RBAC
- Validation: Zod
- UI: Recharts, React Router, Lucide icons

## Project structure

- `client/` — React frontend
- `server/` — Express API + MongoDB models

## Quick start

1. Copy env files
   - `cp server/.env.example server/.env`
   - `cp client/.env.example client/.env`
2. Install dependencies
   - `cd server && npm install`
   - `cd ../client && npm install`
3. Start MongoDB locally or via Docker
4. Run backend and frontend
   - `cd server && npm run dev`
   - `cd client && npm run dev`

## Demo credentials

- Admin: `admin@lifelink.dev` / `Admin@123`
- Hospital: `hospital@lifelink.dev` / `Hospital@123`
- Blood Bank: `bank@lifelink.dev` / `Bank@123`
- Donor: `donor@lifelink.dev` / `Donor@123`
- Patient: `patient@lifelink.dev` / `Patient@123`

## Scripts

### Backend
- `npm run dev`
- `npm run build`
- `npm run start`
- `npm run seed`
- `npm run test`

### Frontend
- `npm run dev`
- `npm run build`
- `npm run preview`

## Features

- Donor search with filters and sorting
- Emergency blood requests
- Request tracking timeline
- Role-based dashboards
- Real-time notifications with Socket.IO
- Inventory management for blood banks
- Hospital and admin analytics
- Security with JWT, validation, and RBAC

## Notes

This project is designed as a working SIH prototype and can be extended to production with optional email, SMS, and location integrations.
