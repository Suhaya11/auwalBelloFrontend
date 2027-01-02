# Auwal Monogram frontend

This React/Vite app provides the shop, customer account pages, and admin tools. The shared header updates its links for the signed-in customer or admin.

All product prices are displayed and entered in Nigerian naira (NGN).

## Pages

Customer pages:

- `/` — browse available products and add items to your cart
- `/signup` and `/login` — create a customer account or sign in
- `/my-cart` — review, remove, and check out cart items
- `/my-orders` — review or cancel pending orders
- `/messages` — message the store
- `/notifications` — view customer notifications
- `/about` — editable sample developer profile

Every admin page uses the requested `/wannan_path_din_admin_ne/` prefix:

- `/wannan_path_din_admin_ne/login` — admin sign in
- `/wannan_path_din_admin_ne/products` — view and delete products
- `/wannan_path_din_admin_ne/products/new` — add a product
- `/wannan_path_din_admin_ne/products/:id/edit` — edit a product
- `/wannan_path_din_admin_ne/orders` — view and update orders
- `/wannan_path_din_admin_ne/messages` — browse customer conversations
- `/wannan_path_din_admin_ne/notifications` — customer activity notifications

Shopper login and signup routes redirect signed-in shoppers away from the auth forms. Admin pages and customer pages use separate navigation; the storefront does not link to admin pages, and admin navigation does not link to storefront pages. Admin conversation previews identify whether the latest message was sent by the admin or customer.

The backend has no admin signup endpoint: admin credentials are created from backend environment settings. Admin-only frontend routes also check the backend session; the backend remains responsible for securing API requests.

## Image storage

Product creation sends selected image files as multipart data to `POST ${VITE_ROOT_URL}/api/products/`. The backend stores the binary files in MongoDB GridFS and puts `gridfs:<id>` references in the product's `images` array. Image bytes are served from `/api/products/images/:id`. Each file is limited to 5 MB and the total to 7 MB. Existing URL strings remain supported by the backend.

## Beginner guide: where to edit

- `src/App.jsx` — the complete route list. Customer URLs are listed first; admin URLs use the special prefix.
- `src/components/SiteHeader.jsx` — navigation links visible across all pages.
- `src/components/RequireRole.jsx` — redirects customers/admins who do not have the required session.
- `src/components/GuestOnlyRoute.jsx` — prevents signed-in customers/admins from seeing the corresponding login/signup pages.
- `src/pages/AboutDeveloperPage.jsx` — sample developer profile text you can replace manually.
- `src/pages/` — one component per page. Start here when changing a particular screen.
- `src/lib/api.js` — shared backend request helper; it uses `VITE_ROOT_URL`, includes session cookies, and displays backend errors.
- `src/components/` — reusable page pieces such as the product image, brand, shared form controls, and layout.
- `src/index.css` — Tailwind import, colors, and fonts. Most page styling uses Tailwind utility classes in JSX.

For example, to change a page's fields, open that page component. To change the header across the whole app, open `SiteHeader.jsx`. To add a page, create a file under `src/pages/` and add its route in `App.jsx`.

## Run the frontend

Set `VITE_ROOT_URL` in `.env` to the backend base URL, then run:

```sh
npm install
npm run dev
```

## Render deployment

Create a Render **Static Site** for `frontend/`, with build command `npm install && npm run build` and publish directory `dist`. Set `VITE_ROOT_URL` in the Static Site's environment settings to the backend service's full HTTPS URL (without a trailing slash). This value is embedded at build time, so changing it requires a new deployment. Add a rewrite rule from `/*` to `/index.html` with status `200` so direct links and refreshes work with the client-side routes.

Set the backend service's `FRONT_END_URL` to this Static Site's full HTTPS origin. For local development, `frontend/.env.example` and `backend/.env.example` show the corresponding local URL values.
