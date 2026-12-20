# HireHub — Job Recruitment Platform

HireHub is a full-stack recruitment platform built with HTML, CSS, vanilla JavaScript, Node.js, Express and MongoDB. It supports candidate, recruiter and administrator roles.

## Project structure

```text
HireHub/
├── public/
│   ├── css/styles.css
│   ├── js/{config.js,api.js,app.js}
│   └── index.html
├── src/
│   ├── config/db.js
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── utils/
├── uploads/
├── postman/
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Run locally

1. Install Node.js 18 or later.
2. Open a terminal in this folder (the folder containing `package.json`).
3. Run `npm install`.
4. Create `.env` using `.env.example` as a guide and fill in your MongoDB/JWT/email settings.
5. Run `npm run dev` for development or `npm start` for production.
6. Open `http://localhost:5001`.

The frontend and API are served from the same Express service. The browser uses `/api`, so no separate frontend server or frontend API URL is required.

## Render deployment (single Web Service)

Create one Render **Web Service** for this repository:
- Root Directory: leave blank
- Build Command: `npm install`
- Start Command: `npm start`

Add the required environment variables in Render, including `MONGO_URI`, `JWT_SECRET`, and any optional email settings. Set `NODE_ENV=production`. Render supplies `PORT` automatically. Connect MongoDB Atlas and allow the Render service to connect.

After deployment, the homepage is served at `/` and the health check is available at `/api/health`.

## Important

- Never commit `.env` or share database credentials.
- Resume/image uploads are stored in `uploads/`. On Render, configure a persistent disk if uploaded files must survive redeploys.
- Set `CLIENT_URL` to the deployed site origin if you want to restrict CORS; otherwise the server allows requests as configured in `server.js`.
- Configure SMTP values to enable email notifications.
- The included Postman collection is in `postman/`.
