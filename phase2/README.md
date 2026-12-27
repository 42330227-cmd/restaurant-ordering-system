# Urban Bites | Phase 2

Open two terminals in this directory with Node 20.20 or later.

## Terminal 1 - backend

On a fresh checkout, run these commands and then complete the database setup below.

    cd backend
    npm ci

After configuration, start the API on http://127.0.0.1:5000 with `npm start`. Leave it running.

## Terminal 2 - frontend

    cd frontend
    npm ci
    npm start

Open http://localhost:3000. On later runs, skip npm ci in both terminals.

## Configuration

1. Start XAMPP MySQL. For the Windows port 3307 setup, run `npm run mysql` in backend in a third terminal and set DB_PORT=3307. Skip this if MariaDB is already running. If port 3306 is occupied, configure XAMPP to use a free port and use the same DB_PORT below.
2. Work in the backend directory for the next steps.
3. Copy `.env.example` to `.env`. Set DB_HOST, DB_PORT, DB_USER, DB_PASSWORD and a fresh DB_NAME. The server creates the database and tables and imports seed.json when the menu is empty. Use a local account with permission to create the database and tables.
4. Set ADMIN_EMAIL to an unused address and ADMIN_PASSWORD to a strong unique password (8 characters minimum, 72 bytes maximum). Run `npm start`. This creates the admin once. Remove ADMIN_PASSWORD after successful setup. Changing the variable later does not reset an existing password. Keep .env private.
5. In a second terminal in frontend run `npm start`. Open http://localhost:3000/login. Admins and customers share the form. Only customers can sign up. Test with separate browser profiles so the sessions stay independent.
6. To enable Google customer registration and login, create a Google OAuth web client with http://localhost:3000 as an authorized JavaScript origin. Put the client ID in GOOGLE_CLIENT_ID, restart the API and reload React. No client secret is needed. Accounts registered with a password continue using that password.
7. Customers submit pickup orders in Cart. The dashboard refreshes every five seconds. Advance each order through preparation, ready and completed. Times display in the browser's local time. Total time runs from placement through completion. Add new items on the dashboard using an image URL.

The React development proxy forwards /api to port 5000. For production, configure a same-origin HTTPS reverse proxy and NODE_ENV=production. Payment and delivery are outside this update.

## Contact inbox

Contact submissions go into MySQL immediately. Admins can open Contact messages on the dashboard. Set CONTACT_TO to the restaurant inbox in backend/.env. To enable forwarding, set SMTP_USER to a sender email and SMTP_PASS to its SMTP app password in backend/.env. The defaults are Gmail on port 465. For another provider, change SMTP_HOST and SMTP_PORT to match. Restart the backend after saving. Pending messages are sent on startup and failures retry after five minutes. SMTP acceptance does not guarantee inbox delivery.


## Google welcome emails

Each Google login queues a personalized greeting. Configure SMTP as described above.

## Documentation

[Phase 2 report](docs/CSCI426_Urban_Bites_Phase2.pdf) | [Screenshots](docs/screenshots) | [Database schema](backend/urban_bites.sql)

![Admin order tracking](docs/screenshots/admin.jpg)

![Customer cart](docs/screenshots/cart.jpg)

The screenshots use isolated test accounts. The app uses Unsplash image URLs in backend/seed.json, Home.js and About.js. The original Phase 1 image assets are included under frontend/public/images.
