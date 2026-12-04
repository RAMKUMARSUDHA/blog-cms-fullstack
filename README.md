# Blog CMS – Full-Stack Content Management System

A full-stack blog platform built with the MERN stack. It includes a public-facing editorial blog and a protected admin console for managing articles, categories, tags, authors, images, and scheduled publishing.

## Project overview

The application has two main areas:

- **Public blog:** readers can browse and search published articles, explore categories and author pages, and open individual posts.
- **Admin CMS:** administrators can sign in, view publishing statistics, and create, edit, schedule, publish, and delete content.

## Features

### Public blog
- Homepage with featured and popular articles
- Paginated blog listing
- Keyword search and category filtering
- Individual article pages with reading-time and view-count information
- Category archive and author profile pages
- Related articles and previous/next article navigation
- Social sharing links
- SEO metadata, Open Graph/Twitter cards, canonical URLs and structured data
- XML sitemap and `robots.txt`

### Admin dashboard
- JWT-based authentication and protected admin routes
- Dashboard statistics for posts, drafts, scheduled posts and views
- Rich-text article editor powered by TipTap
- Article lifecycle management: draft, scheduled and published
- Category, tag and author management
- Image uploads using local storage in development or Cloudinary when configured
- Scheduled publishing with `node-cron`

## Tech stack

| Layer | Technologies |
|---|---|
| Frontend | React 18, Vite 6, React Router, Tailwind CSS, Axios |
| Rich-text editing | TipTap |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens (JWT), bcryptjs |
| Media | Multer, optional Cloudinary |
| Other | node-cron, express-validator, React Helmet Async, Lucide React |
| API testing | Postman collection |

## Repository structure

```text
Blog-CMS/
├── backend/
│   ├── config/          # MongoDB and Cloudinary configuration
│   ├── controllers/     # Request handlers
│   ├── middleware/      # Authentication, validation, uploads and errors
│   ├── models/          # Mongoose models
│   ├── routes/          # Public and admin API routes
│   ├── services/        # Scheduled publishing and sitemap services
│   ├── utils/           # Shared helper functions
│   ├── seed.js          # Creates initial admin and sample content
│   ├── server.js        # Express entry point
│   └── .env.example     # Environment variable template
├── frontend/
│   ├── public/
│   └── src/
│       ├── admin/       # Admin pages
│       ├── components/  # Reusable UI components
│       ├── context/     # Authentication and toast contexts
│       ├── hooks/
│       ├── layouts/
│       ├── pages/       # Public pages
│       ├── services/    # API client and service methods
│       └── utils/
├── postman/
│   └── Blog_CMS_API.postman_collection.json
├── .gitignore
└── README.md
```

## Getting started

### 1. Prerequisites

Install the following:

- Node.js 18 or later
- npm
- MongoDB Community Server running locally, or a MongoDB Atlas database
- Git (for version control)

### 2. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
cd YOUR-REPOSITORY
```

Replace the URL with your own GitHub repository URL.

### 3. Configure the backend

```bash
cd backend
npm install
```

Create a file named `.env` inside the `backend` directory by copying `.env.example`.

**Windows PowerShell:**
```powershell
Copy-Item .env.example .env
```

**macOS / Linux:**
```bash
cp .env.example .env
```

Update `backend/.env` with your own values:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/blog_cms
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173

# Optional: configure these to use Cloudinary for image storage
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

Use a strong, unique `JWT_SECRET`. Never commit `.env` or publish database credentials, API keys, or production secrets.

### 4. Initialize sample data

From the `backend` directory:

```bash
npm run seed
```

**Important:** The current seed script deletes existing User, Author, Category, Tag and Post records before inserting its sample data. Run it only against a fresh development database or a database you are happy to reset. Review and change the demo administrator credentials in `backend/seed.js` before publishing or deploying the project. Do not use demo credentials in production.

### 5. Start the backend

In the `backend` directory:

```bash
npm run dev
```

The API should start at:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/api/health
```

### 6. Start the frontend

Open a **second terminal** at the project root:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

- Public blog: `http://localhost:5173`
- Admin sign-in: `http://localhost:5173/admin/login`

The frontend uses `VITE_API_URL` when supplied; otherwise it uses the configured Vite development proxy / relative API path. For a separate deployed API, set `VITE_API_URL` to the backend base URL in the frontend hosting environment.

## API overview

The backend exposes REST endpoints including:

| Area | Example endpoints |
|---|---|
| Authentication | `POST /api/auth/login`, `GET /api/auth/me` |
| Posts | `GET /api/posts`, `GET /api/posts/:slug` |
| Categories | `GET /api/categories` |
| Tags | `GET /api/tags` |
| Authors | `GET /api/authors`, `GET /api/authors/:slug` |
| Admin posts | `/api/admin/posts` |
| Admin categories | `/api/admin/categories` |
| Admin tags | `/api/admin/tags` |
| Admin authors | `/api/admin/authors` |
| Image upload | `POST /api/admin/upload` |
| Health | `GET /api/health` |
| SEO | `GET /sitemap.xml`, `GET /robots.txt` |

For the full request collection, import `postman/Blog_CMS_API.postman_collection.json` into Postman.

## Production deployment

A typical deployment setup for this project is:

### Backend
Deploy the `backend` folder as a Node.js web service (for example, on Render).

- Build command: `npm install`
- Start command: `npm start`
- Configure `NODE_ENV`, `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL` and optional Cloudinary variables in the host's environment settings.

### Frontend
Deploy the `frontend` folder to a static hosting platform (for example, Vercel).

- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Set `VITE_API_URL` to the deployed backend URL.
- Configure the backend CORS `CLIENT_URL` to match the deployed frontend URL.

Before deploying, replace all demo credentials and secrets, configure production CORS and storage, and test the complete login, publishing and image-upload flows.

## GitHub upload checklist

Before pushing the project:

- [ ] Remove `backend/.env` from the files being committed.
- [ ] Keep `backend/.env.example` with placeholder values only.
- [ ] Do not upload `node_modules/` or generated build folders such as `frontend/dist/`.
- [ ] Keep `package-lock.json` files in the repository for reproducible installs.
- [ ] Change the demo admin credentials in `backend/seed.js`.
- [ ] Check that no passwords, API keys, tokens or private URLs are present in the code or commit history.
- [ ] Add screenshots of the public blog and admin dashboard if available.

If a secret has already been pushed to a public repository, deleting the file in a later commit is not enough: rotate/revoke that secret and remove it from Git history where appropriate.

## License

Add a license file if you intend to make this project open source. Choose a license that matches how you want others to use your code.
