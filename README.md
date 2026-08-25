# Luméra Perfumes

A full-stack luxury perfume e-commerce system: React + Vite frontend, Express + MongoDB API, JWT roles, order checkout, and an admin area.

## Start locally

1. Copy `backend/.env.example` to `backend/.env`, set `MONGO_URI` (for example `mongodb://127.0.0.1:27017/lumera_perfumes`) and a strong `JWT_SECRET`.
2. In the project root run `npm install`, then `npm run install:all`.
3. Seed the catalogue and administrator with `npm --prefix backend run seed`.
4. Run both applications with `npm run dev`, or separately run `npm --prefix backend run dev` and `npm --prefix frontend run dev`.
5. Open `http://localhost:5173`.

The seed uses `ADMIN_EMAIL` and `ADMIN_PASSWORD` from `backend/.env`; their safe development defaults are documented in `backend/.env.example`. Change them before deployment.

## Structure

- `frontend/` — Vite React UI, router, Axios service and client cart/auth state.
- `backend/` — Express API, Mongoose schemas, middleware, controllers, routes and seed script.

## Important endpoints

- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET /api/products`, `GET /api/products/:id`; admin: `POST|PUT|DELETE /api/products`
- `POST /api/orders`, `GET /api/orders/my-orders`; admin: `GET /api/orders`, `PUT /api/orders/:id/status`
- `GET|POST|PUT|DELETE /api/gallery` and `/api/videos` (writes require admin)
- `POST /api/messages`; admin: `GET /api/messages`, `GET /api/users`, `GET /api/dashboard/stats`
- `GET /api/reviews/:productId`, `POST /api/reviews`

All API writes validate through Mongoose, passwords are bcrypt-hashed, and authenticated calls require `Authorization: Bearer <JWT>`.
