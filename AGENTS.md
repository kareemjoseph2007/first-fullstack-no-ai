# Project guide for AI coding agents

This is a small Next.js app with a simple login flow, Prisma for the database, and Tailwind for styling. Keep changes small and easy to read.

## What this app does
- The main pages live under app/.
- The login and signup pages are simple forms that send data to server actions.
- The dashboard page is a basic placeholder page for successful login.

## Where to put things
- app/login/ and app/signup/: page UI for the auth screens.
- app/utils/: shared helpers. This is where the login/signup server actions and Prisma setup live.
- prisma/: database schema and migrations.
- app/generated/prisma/: generated Prisma client. Do not edit this by hand.

## Important patterns
- Keep UI code and database logic separate. Put database work in the utils layer, not inside page components.
- Server actions use FormData when a form is submitted. Follow that pattern when adding new form flows.
- Use the @/ path alias for imports inside the app.
- If you change the Prisma schema, update the database and regenerate the Prisma client.
- Keep secrets and credentials out of the codebase. Use environment variables instead.

## Common commands
- npm run dev
- npm run build
- npm run lint

## Database notes
- Prisma config lives in prisma/schema.prisma.
- The app expects a DATABASE_URL environment variable.
- If the schema changes, run Prisma commands to apply the change and regenerate the client.

## Good default behavior
- Prefer small, clear edits over big rewrites.
- Match the style already used in the app.
- Use plain TypeScript and keep functions easy to follow.

## If you are unsure
- Check the local Next.js docs in node_modules/next/dist/docs/ before changing framework behavior.

