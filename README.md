# OrganConnect awareness

OrganConnect is a full-stack educational organ donation awareness platform. It
provides awareness content, internal voluntary pledges, campaigns, and volunteer
workflows. It does **not** provide medical eligibility decisions or official
government donor registration.

## Stack

- React 18, React Router, Axios, React Icons, Webpack, Babel, CSS
- Node.js, Express, MySQL2, JWT, bcryptjs, cookie-parser, Helmet, CORS,
  express-validator, Nodemailer
- MySQL 8-compatible schema

## Requirements

- Node.js 18 or newer
- npm 9 or newer
- MySQL 8 or compatible

## Setup

1. Install all dependencies:

   ```powershell
   npm run install:all
   ```

2. Copy the environment examples:

   ```powershell
   Copy-Item server/.env.example server/.env
   Copy-Item client/.env.example client/.env
   ```

3. Update `server/.env` with your MySQL credentials, JWT secret, SMTP settings,
   frontend origin, and application URL.

4. Create the database and seed development data:

   ```powershell
   Get-Content server/database/schema.sql | mysql -u root -p
   Get-Content server/database/seed.sql | mysql -u root -p organconnect_dev
   ```

   The seed creates `admin@organconnect.local` with password `Admin123!`.
   Change this password immediately outside development.

5. Run the client and server together:

   ```powershell
   npm run dev
   ```

   - Client: `http://localhost:3000`
   - API: `http://localhost:5000/api`

## Scripts

Run from the repository root:

- `npm run install:all` - install client and server dependencies
- `npm run dev` - run client and server together
- `npm test` - run server and client tests
- `npm run build` - create the production client build in `client/build`
- `npm start` - start the API server

Individual package scripts are also available under `client/` and `server/`.

## Production

Set `NODE_ENV=production` and provide all required values from
`server/.env.example`. Production startup rejects missing database, JWT, CORS,
application URL, or SMTP configuration.

Build the client:

```powershell
npm run build
```

Serve `client/build` with a static host configured to fall back to `index.html`
for React Router paths. Run the API with `npm start` and configure your
production frontend origin in `CLIENT_ORIGIN`.

## Security and content boundaries

- Passwords are bcrypt-hashed.
- Authentication uses a secure HTTP-only JWT cookie.
- Helmet, CORS, validation, role checks, and centralized errors are enabled.
- Private tokens and password hashes are never returned by the API.
- Internal pledges are explicitly not official donor registration.
- OrganConnect does not make medical eligibility decisions.
- Medical and legal information should be confirmed with qualified professionals
  and official government sources.
