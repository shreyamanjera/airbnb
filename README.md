# RoamStay

RoamStay is a full-stack travel listing and booking platform inspired by Airbnb. It supports listing discovery, account authentication, owner-controlled CRUD, image uploads, reviews, and responsive server-rendered pages.

## Phase 1: Project foundation

This phase includes:

- An Express.js server
- EJS server-side templates
- MVC-inspired folder structure
- A responsive Bootstrap 5 homepage
- A responsive Bootstrap 5 interface and custom visual styling
- Static folders for CSS, browser JavaScript, and images

Database, authentication, image uploads, reviews, and bookings will be added in future phases.

## Tech used in this phase

- Node.js
- Express.js
- EJS
- Bootstrap 5 (loaded from CDN)
- Nodemon (development only)

## Folder structure

```
roamstay/
├── controllers/       # Page logic
├── models/            # Database models will be added later
├── public/            # Browser-accessible CSS, JavaScript, and images
├── routes/            # URL routes
├── views/             # EJS page templates and reusable partials
├── app.js             # Server entry point
└── package.json       # Scripts and dependencies
```

## Run locally

Copy `.env.example` to `.env` and supply Cloudinary credentials to upload images. MongoDB must be running for accounts and persistent listings.

For Vercel, configure `MONGODB_URI` with a cloud-accessible MongoDB connection string, `SESSION_SECRET` with a long random secret, and `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_KEY`, and `CLOUDINARY_SECRET` with your Cloudinary credentials. Allow connections from Vercel in your database network settings. Redeploy after setting variables. Existing images stored only in a local `public/uploads` folder must be uploaded to persistent storage separately.

1. Install [Node.js](https://nodejs.org/) (the LTS version is recommended).
2. Open Terminal and move into this project folder:

   ```bash
   cd "/Users/bharat/Documents/Codex/2026-11-22/i-want-to-build-a-complete"
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

Use `Control + C` in Terminal to stop the server.

## Available scripts

- `npm start` — run the app normally
- `npm run dev` — run the app with Nodemon; it restarts after you save server files
