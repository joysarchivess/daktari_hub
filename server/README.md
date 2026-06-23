# Daktari Hub — Backend API

Simple Node/Express API for appointments.

Setup

1. Change to the `server` folder and install dependencies:

```bash
cd server
npm install
```

2. Create a `.env` file based on `.env.example` and set `MONGO_URI` and optional `PORT`.

3. Run in development:

```bash
npm run dev
```

Endpoints

- `GET /api/appointments` — list appointments
- `POST /api/appointments` — create an appointment (JSON body)
- `GET /api/appointments/:id` — get appointment
- `DELETE /api/appointments/:id` — delete appointment

Notes

- CORS is enabled broadly for easy integration with the React frontend. Restrict origin in production.
- Uses MongoDB via Mongoose. For local testing you can run a local MongoDB or use a hosted cluster and set `MONGO_URI`.
