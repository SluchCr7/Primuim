# Premium E-Commerce Marketplace

A full-stack MERN marketplace with Next.js, Express, MongoDB, Socket.IO, Stripe-ready payments, seller management, loyalty, inventory, analytics, and administrative tools.

## Repository layout

| Path | Purpose |
| --- | --- |
| `Back/` | Express API, Mongoose models, Swagger, email, uploads, and Socket.IO |
| `front/` | Next.js web application |
| `docker-compose.yml` | MongoDB, Redis, API, and frontend containers |

## Requirements

- Node.js 20+
- npm 10+
- MongoDB 7+ or a MongoDB Atlas connection
- Docker Desktop with Compose v2 for containerized setup
- Optional: Cloudinary, SMTP email, and payment webhook credentials

## Local development

### 1. Configure the backend

```powershell
cd Back
Copy-Item .env.example .env
npm install
npm run dev
```

Set `MONGO_URI`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, and `FRONTEND_ORIGIN` in `Back/.env`. Optional Cloudinary and SMTP settings enable uploads and email.

### 2. Configure the frontend

In a second terminal:

```powershell
cd front
Copy-Item .env.example .env.local
npm install
npm run dev
```

The frontend uses `http://localhost:3000` and expects the API at `http://localhost:5000/api`.

### 3. Open the application

- Frontend: `http://localhost:3000`
- API: `http://localhost:5000`
- Swagger UI: `http://localhost:5000/api-docs`
- OpenAPI JSON: `http://localhost:5000/api-docs/swagger.json`
- Health check: `http://localhost:5000/health`

## Docker Compose

Create a root `.env` from the root example, then start the stack:

```powershell
Copy-Item .env.example .env
docker compose up --build
```

Fill in the required secrets in `.env` before starting. Docker Compose loads this root file for both application containers. It overrides `MONGO_URI` inside the API container to connect to the Compose MongoDB replica set; `MONGO_URI` in the root file is for local backend development.

Docker starts:

- MongoDB on the internal Compose network at `mongodb:27017`
- Redis at `localhost:6379`
- API at `http://localhost:5000`
- Frontend at `http://localhost:3000`

Useful commands:

```powershell
docker compose ps
docker compose logs -f backend
docker compose down
docker compose down -v
```

The final `down -v` command removes MongoDB and Redis volumes and deletes their persistent data.

## Environment variables

### Backend

| Variable | Required | Purpose |
| --- | --- | --- |
| `MONGO_URI` | Yes | MongoDB connection string |
| `JWT_ACCESS_SECRET` | Yes | Signing key for short-lived access tokens |
| `JWT_REFRESH_SECRET` | Yes | Signing key for refresh tokens |
| `FRONTEND_ORIGIN` | Yes | Allowed frontend origin(s), comma-separated |
| `PORT` | No | API port; defaults to `5000` |
| `API_PUBLIC_URL` | No | Public API URL shown in Swagger |
| `CLOUDINARY_NAME` | Uploads | Cloudinary cloud name |
| `API_KEY` | Uploads | Cloudinary API key |
| `API_SECRET_KEY` | Uploads | Cloudinary API secret |
| `EMAIL_NAME` / `EMAIL_USER` | Email | SMTP account/user |
| `EMAIL_APP_PASS` / `EMAIL_PASSWORD` | Email | SMTP password or app password |
| `EMAIL_HOST` | No | SMTP host; defaults to Gmail |
| `EMAIL_PORT` | No | SMTP port; defaults to `465` |
| `EMAIL_SECURE` | No | Whether SMTP uses implicit TLS |
| `PAYMENT_WEBHOOK_SECRET` | Webhooks | Shared webhook verification secret |

### Frontend

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | Yes | API URL including `/api` |
| `NEXT_PUBLIC_SOCKET_URL` | No | Socket.IO server URL |
| `NEXT_PUBLIC_SITE_URL` | Yes | Public frontend URL |

Never commit real secrets. Rotate any credentials that have already been committed or shared.

## Swagger and API authentication

Swagger reads route JSDoc annotations under `Back/Routers/` and serves the generated OpenAPI 3 document.

Protected endpoints use a bearer access token:

```http
Authorization: Bearer <access-token>
```

Login at `POST /api/auth/login` to obtain an access token. Refresh tokens are stored by the API in an HttpOnly cookie.

## Testing

Backend tests:

```powershell
cd Back
npm test
```

Frontend production build:

```powershell
cd front
npm run build
```

## MongoDB replica-set migration note

The Docker setup starts MongoDB as a `rs0` replica set. Existing databases should not use the automatic Docker initialization for transactions or migrations unless they have been backed up and tested.

Before changing inventory reservation indexes on an existing database, reconcile reserved stock and replace old indexes manually. New installations create the required non-TTL expiry index and compound reservation key through Mongoose.
