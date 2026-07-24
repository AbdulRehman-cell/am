# Deploy Guide (≤ 5 minutes)

This app is a Node.js/Express server (with MongoDB via mongoose) that serves
a built client from `client/`. It ships with a multi-stage Docker build and
is preconfigured for **Render**.

## Prerequisites

- A [Render](https://render.com) account (free)
- A [MongoDB Atlas](https://www.mongodb.com/atlas) free cluster (or any
  reachable MongoDB URI)
- This repo pushed to GitHub/GitLab

## Option A: One-click Blueprint deploy (fastest)

1. Push this repo to GitHub.
2. Get your MongoDB connection string from Atlas (Database > Connect >
   Drivers).
3. In Render Dashboard: **New → Blueprint**, select this repo (it will
   detect `render.yaml` automatically).
4. When prompted, set the env vars:
   - `MONGODB_URI` → your Atlas connection string
   - `CLIENT_ORIGIN` → the Render URL you're given (e.g.
     `https://am-app.onrender.com`), or update after first deploy
5. Click **Apply** — Render builds the Dockerfile and deploys.

That's it — 3 commands total from your terminal before step 3:

```bash
git add -A
git commit -m "Add production deployment config"
git push origin main
```

## Option B: Manual Web Service (no Blueprint)

1. Render Dashboard → **New → Web Service** → connect this repo.
2. Runtime: **Docker**. Dockerfile path: `./Dockerfile`.
3. Set environment variables (Settings → Environment):
   - `NODE_ENV=production`
   - `PORT=10000`
   - `MONGODB_URI=<your Atlas URI>`
   - `CLIENT_ORIGIN=https://<your-service>.onrender.com`
4. Health Check Path: `/api/health`
5. Click **Create Web Service**.

## Enabling auto-deploy from CI (optional)

1. In Render service → Settings → **Deploy Hook**, copy the URL.
2. In GitHub repo → Settings → Secrets and variables → Actions, add:
   - `RENDER_DEPLOY_HOOK_URL` = the copied URL
3. Every push to `main` now runs tests, builds the Docker image, and
   triggers a Render deploy automatically via `.github/workflows/deploy.yml`.

## Run locally with Docker

```bash
docker compose up --build
```

Visit `http://localhost:10000` — MongoDB runs as a local container, no
Atlas needed for local testing.

## Verify a deployment

```bash
curl -fsS https://<your-service>.onrender.com/api/health
```

Expected: HTTP 200. If your server doesn't yet expose `/api/health`, add:

```js
app.get("/api/health", (req, res) => res.status(200).json({ status: "ok" }));
```

## Troubleshooting

- **Build fails on `npm --prefix client ci`**: ensure `client/package-lock.json`
  is committed.
- **App crashes on boot**: check `MONGODB_URI` is reachable from Render
  (Atlas Network Access must allow `0.0.0.0/0` or Render's IPs).
- **CORS errors**: confirm `CLIENT_ORIGIN` matches the exact deployed
  frontend URL (including `https://`, no trailing slash).