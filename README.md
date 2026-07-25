# AuraWave Spotify Project

Premium Spotify-inspired music streaming application with an Express/Mongo backend and React/Vite frontend.

## Available Backend APIs

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/music/upload`

Authentication uses a JWT stored in the `token` cookie. Song upload uses multipart field `music`.

## Local Development

Backend:

```bash
npm install
npm run dev
```

Frontend:

```bash
cd Frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173` and backend runs at `http://localhost:3000`.

## Docker

Create `.env` from `.env.example`, then configure secrets:

```bash
cp .env.example .env
```

Start the full stack:

```bash
docker compose up --build
```

Services:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:3000`
- MongoDB: `localhost:27017`

Uploads require `ImageKIT_PRIVATE_KEY` to be configured.
