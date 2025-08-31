# Astrologer Landing Page

Simple landing page project with a React + Vite front end and a small Node-based server. This repository contains a client (front-end) app and a server that provides demo data used by the UI.

## Contents
- client/ — Vite + React application (source in `src/`)
- server/ — lightweight Node server and demo data

## Features
- Responsive landing page built with React
- Demo API served from the `server` folder
- Development workflow with hot-reload (Vite) and a simple backend

## Tech stack
- Front-end: React, Vite
- Back-end: Node (simple server.js)
- Package manager: npm

## Prerequisites
- Node.js (v14+ recommended)
- npm

## Setup

1. Clone the repository (or download files).
2. Install dependencies for both client and server:

   - Front-end:
     cd client
     npm install

   - Back-end:
     cd server
     npm install

## Running locally

- Start the server:
  cd server
  npm start
  (or: node server.js — check `server/package.json` for the exact start script)

- Start the client (in a separate terminal):
  cd client
  npm run dev

Open the URL printed by Vite (usually http://localhost:5173) to view the app. The front-end consumes the demo endpoints provided by the server — check `server/server.js` and `server/data.js` for routes and sample data.

## Build & Preview

- Build the front-end for production:
  cd client
  npm run build

- Preview the production build:
  npm run preview

Serve the built assets with any static server, or integrate with the server code if desired.

## Project structure (high level)
- client/
  - src/ — React source code and components (Hero, Offer, Services, Stats, Testimonials)
  - public/ — static assets
  - vite.config.js
- server/
  - server.js — lightweight server entry
  - data.js — demo data used by the server
  - package.json

## Notes
- Check `client/src/api/api.js` for how the front-end calls the backend API.
- Adjust ports and API base URLs in the client or server if you run into conflicts.

## Contributing
Contributions are welcome. Fork the repo, make changes, and open a pull request. Keep changes small and focused.

## License
Specify a license as needed (this project does not include an explicit license file).