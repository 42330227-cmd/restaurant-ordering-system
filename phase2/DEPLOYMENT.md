# Hosting Urban Bites

Use the phase2 directory of the main branch. The repository root contains Phase 1.

## Railway

1. Provision a MySQL service and an API service in the same project. Set the API root directory to /phase2/backend and the config file path to /phase2/backend/railway.toml.
2. Set NODE_ENV=production. Use Railway variable references from the MySQL service for MYSQLHOST, MYSQLPORT, MYSQLUSER, MYSQLPASSWORD and MYSQLDATABASE. Use the private network host. Railway supplies PORT.
3. Set ADMIN_EMAIL and ADMIN_PASSWORD for initial provisioning. Store credentials only in server variables. The backend creates tables and seeds the empty menu. Remove ADMIN_PASSWORD after successful admin creation. This does not migrate local accounts or customer data.
4. Set CONTACT_TO and GOOGLE_CLIENT_ID. For email, set RESEND_API_KEY and a verified MAIL_FROM address or use SMTP_USER and SMTP_PASS on a plan with outbound SMTP. Leave the unused provider unset.
5. Generate an HTTPS domain for the API and verify /health returns {"ok":true}.

## Netlify

Use phase2/frontend as the base directory. The build command is node netlify-build.cjs and the publish directory is build relative to that base. Set API_ORIGIN to the API HTTPS origin without a trailing slash. Redeploy after changing it. If omitted, the build displays a read-only menu preview.

Request urbanbites-liu as the site name. Add the actual Netlify HTTPS origin to the web client in Google Cloud under Authorized JavaScript origins. Leave the existing localhost origins for local development.

## Check before sharing

Confirm /api/foods shows JSON on the frontend domain. Test signup, order placement, admin order updates, Google sign-in and message receipt. Keep .env out of Git and never use the local XAMPP server as a public database.
