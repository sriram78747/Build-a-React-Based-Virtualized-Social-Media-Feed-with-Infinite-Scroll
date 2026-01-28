# Virtualized Social Media Feed

A high-performance social media feed application built with React, Vite, and Tailwind CSS. Features UI virtualization, infinite scroll, optimistic UI updates, and client-side image compression.

## 🚀 Features

- **Virtualized Infinite Scroll**: efficiently renders large lists using `react-window`.
- **Optimistic Updates**: Instant feedback on "Like" actions.
- **Image Compression**: Client-side compression before upload using `browser-image-compression`.
- **Responsive Design**: Mobile-first UI with Tailwind CSS.
- **Skeleton Loading**: Smooth loading states.
- **Dockerized**: specific `docker-compose` setup for easy deployment.

## 🛠 Tech Stack

- **Frontend**: React, Vite
- **Styling**: Tailwind CSS
- **State Management**: Zustand (UI), SWR (Server)
- **Virtualization**: react-window, react-window-infinite-loader
- **Mock Backend**: json-server

## 🏁 Getting Started

### Prerequisites

- Docker and Docker Compose
- Node.js (for local dev)

### Run with Docker (Recommended)

1. Clone the repository.
2. Run the application:
   ```bash
   docker-compose up --build
   ```
3. Open [http://localhost:3000](http://localhost:3000).
4. The API is available at [http://localhost:8000](http://localhost:8000).

### Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the Mock API (in a separate terminal):
   ```bash
   cd api
   # Initial seed data is in db.json
   npx json-server --watch db.json --port 8000
   ```
3. Start the React App:
   ```bash
   npm run dev
   ```

## 🧪 Implementation Details

- **Global Image Compression**: `window.compressImage` is exposed for verification.
- **Error Boundary**: Feed items are wrapped in an error boundary to prevent crash on individual item failure.
- **Data Generation**: `api/db.json` is pre-populated with 100 posts. You can regenerate it using `node scripts/generate-db.js`.
