# Deploy

1. Create a private/public GitHub repository and upload the project files.
2. On a Docker-capable host, clone the repository.
3. Create `.env` from `.env.example`; never commit `.env`.
4. Point a domain to the host and configure HTTPS reverse proxy.
5. Run `docker compose up -d --build`.
6. Configure Telegram bot Web App URL to the HTTPS address.

For hosts without Docker, install Node.js 22+, run `npm install` in `server` and `client`,
build the client with `npm run build`, then run server with `npm start`.
