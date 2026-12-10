# Gallery Plus

A photo gallery for uploading images, searching by title, and organizing photos into albums.

**Live on Railway:** [Open Gallery Plus](https://gallery-plus-frontend-production-772898cf.up.railway.app)

## Screenshot

![Gallery Plus running in production](public/production-preview.png)

## Features

- Upload JPG, JPEG, or PNG images up to 50 MB each.
- Search for photos by title and filter the gallery by album.
- Create albums and add or remove photos from them.
- View photo details, navigate between photos, and delete images.

## Technologies and libraries

| Area | Libraries and tools |
| --- | --- |
| UI and navigation | React, React DOM, React Router, and nuqs |
| HTTP requests and caching | Axios and TanStack Query |
| Forms and validation | React Hook Form, Hook Form Resolvers, and Zod |
| Styling and components | Tailwind CSS, Tailwind Variants, classnames, Radix UI Dialog, Sonner, and tw-animate-css |
| API | Fastify with `@fastify/cors`, `@fastify/multipart`, and `@fastify/static` |
| Build and linting | TypeScript, Vite, `@vitejs/plugin-react-swc`, `@tailwindcss/vite`, `vite-plugin-svgr`, tsup, and ESLint |

## Local setup

Use Node.js 24 and pnpm 12.28.0. The pnpm version is specified in `package.json`.

```bash
pnpm install
```

Create a `.env.local` file in the project root and set the API and image URLs.

```dotenv
VITE_API_URL=http://localhost:5799
VITE_IMAGES_URL=http://localhost:5799/images
```

Start the API in one terminal.

```bash
pnpm dev-server
```

Start the frontend in another terminal.

```bash
pnpm dev
```

Open the URL printed by Vite, usually `http://localhost:5173`. The API listens on port `5799` by default and exposes a health check at `/health`. If you change the API port with the `PORT` environment variable, update both frontend URLs to match.

## Commands

| Command | Description |
| --- | --- |
| `pnpm lint` | Runs ESLint. |
| `pnpm build` | Builds the frontend into `dist/` and the backend into `server/dist/`. |
| `pnpm build-server` | Type-checks and builds the backend. |
| `pnpm run-server` | Starts the compiled backend. |
| `pnpm preview` | Serves the built frontend locally for preview. |

## Project structure and storage

- `src/` contains the frontend and the photo and album modules.
- `server/` contains the API, routes, and storage services.
- `data/db.json` stores metadata and associations between photos and albums. Uploaded images are stored in `data/images/`.
- The [Postman collection](Gallery%2B.postman_collection.json) contains example API requests.
