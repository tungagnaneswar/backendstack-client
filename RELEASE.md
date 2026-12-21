# BackendStack release checklist

## Before a domain change

- Verify ownership, DNS and HTTPS for the chosen domain. Keep the existing origin until the new site is ready.
- Set the client's `NEXT_PUBLIC_SITE_URL` to the full HTTPS origin before building. If unset, metadata and the sitemap use `https://gnanadhan.com`.
- Set `API_URL` to the Express origin for server-side requests. Browsers use `/api` through Next.js rewrites or the same-host NGINX configuration in the server repository.
- On the server, set `NODE_ENV=production`, `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `AUTH_DB_USER`, `AUTH_DB_PASSWORD`, distinct private `JWT_SECRET` and `JWT_REFRESH_SECRET` values, and `CLIENT_URL` with the allowed client origins separated by commas. Keep secrets out of public variables.
- Verify the mailboxes before setting the public contact email variables in `.env.example`. The support page payment recipient is independent of the contact address. Check payment settings in test mode.
- Plan for users to sign in again. Browser-only progress and bookmarks stay on the old origin when the domain changes.

## Verify in staging

1. In the server project, run `npm test` and `npm run build` to test the routes and generate Prisma Client. This does not apply migrations.
2. In the client project, run `npm test`, `npm run lint` and `npm run build`. Use `npm start` for a production preview.
3. Check the homepage, Java course, first program and Spring Boot integration test on mobile and desktop. Try keyboard navigation, lesson progress and saved articles.
4. Test login, session refresh and logout with staging accounts. Verify that students cannot read support records or edit courses. Verify public feedback still works.
5. Inspect `/robots.txt`, `/sitemap.xml` and page canonical links for the intended origin. Redirect the old domain only after the new one serves the same paths over HTTPS.

On Windows, a running API can lock `query_engine-windows.dll.node`. If Prisma reports an `EPERM` rename error, run the build in a clean checkout or stop the local API before rebuilding and restart it afterward.
