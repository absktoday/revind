# Revind

A snappy, responsive, self-hosted web application for gamers and homelabbers to upload, share, and view game clips.

## Features

- **Upload & Share**: Easily upload gaming clips (up to ~100MB) with titles, descriptions, and game names.
- **Video Feed**: View a responsive feed of recent gaming clips.
- **Authentication**: Built-in user authentication and profiles.
- **Self-Hosted First**: Easy, isolated deployment using Docker and Docker Compose.
- **OpenGraph Support**: Share links on Discord and other platforms that nicely "unfurl" to show clip titles and thumbnails.
- **Comments**: Discuss your favorite clips with the community.
- **Role-Based Access Control**: Admins and original uploaders can manage content.

## Tech Stack

- **Frontend:** SvelteKit (TypeScript, Server-Side Rendering)
- **Styling:** Tailwind CSS
- **Backend / Database / Auth:** [PocketBase](https://pocketbase.io/)
- **Deployment:** Docker & Docker Compose

## Production Deployment (Docker)

The easiest way to run Revind is using Docker Compose.

1. Clone the repository.
2. Build and start the containers:
   ```bash
   docker-compose up -d --build
   ```
3. Access the frontend application at `http://localhost:3000`.

The PocketBase backend and admin UI are available at `http://localhost:8090/_/`.

## Local Development

1. Start the PocketBase backend via Docker (or run it locally):
   ```bash
   docker-compose up backend -d
   ```
2. Install frontend dependencies:
   ```bash
   pnpm install
   ```
3. Start the SvelteKit development server:
   ```bash
   pnpm run dev
   ```
4. Open the application in a new browser tab or visit `http://localhost:5173/`.
