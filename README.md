<img src="https://socialify.git.ci/siyamthandagwamanda/Hotel-App/image?language=1&owner=1&name=1&stargazers=1&theme=Light" alt="Hotel-App" width="640" height="320" />

# Scenic frontend

The Scenic web app, built with React 19, TypeScript, Vite and Redux Toolkit.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check and build for production
npm run lint
```

## Environment

Create `frontend/.env` (git-ignored):

```
VITE_API_URL=http://localhost:4000/api
```

Use your backend's address. For the hosted site it is `https://nextstay-api.onrender.com/api`. Vite reads this value **at build time**, so rebuild after changing it.

## Folder structure

```
src/
├── main.tsx          Provider (store) and Router
├── App.tsx           Routes, favourites loading, admin redirect
├── store.ts          configureStore: one reducer per slice
├── slices/           Redux state, one file per feature
├── pages/            Whole screens
├── components/
│   ├── shared/       Cards, rooms, forms, account menu, footer
│   └── admin/        Reservations and hotels panels
├── hooks/            Typed Redux hooks, useFavourites
├── utils/            apiRequest and small helpers
└── styles/           Plain .css files, tokens in tokens.css
```

## Pages and routes

| Route | Page | Access |
|---|---|---|
| `/` | Landing, then the home deck | Everyone |
| `/hotels/:id` | Hotel details, rooms, reviews, reserve | Everyone (sign in to reserve) |
| `/signin`, `/register` | Guest sign-in and sign-up | Everyone |
| `/trips`, `/bookings/:reference`, `/profile` | Trips, booking and payment, profile | Guests |
| `/admin/signin` | Admin sign-in | Everyone who knows the address |
| `/admin` | Admin dashboard | Admins only |

`RequireAuth` guards the protected pages. A signed-in admin who opens a guest page is sent to `/admin`.

## State management

Redux Toolkit, written with plain `createSlice` and `createAsyncThunk`. No RTK Query.

| Slice | Holds |
|---|---|
| `authSlice` | Signed-in user and token, sign-in, sign-up, admin sign-in, profile edit. The session is saved in `localStorage` under `auth_session` |
| `searchSlice` | City, dates, guests, filters, sort |
| `hotelSlices` | Home shelves, search results, amenities |
| `hotelDetailSlices` | One hotel, its rooms and reviews |
| `bookingSlice` | Bookings, payment start and verify, cancel, loyalty |
| `favouriteSlice` | Saved hotels (updated optimistically, rolled back if the server refuses) |
| `reviewSlice` | Review form status |
| `adminSlice` | Reservations, hotels, rooms, availability, photos |
| `nearSlice` | Hotels near the visitor |
| `journeySlice` | Current page of the home deck |

**How state moves:** a component calls `dispatch(thunk)`, the thunk fetches from the API, the slice's reducers record `pending`, `fulfilled` or `rejected`, and components read the result with `useAppSelector`. Authenticated calls go through `callAsUser`, which attaches the token and signs the user out if the API answers 401.

## Styling

Plain `.css` files, one per page or component. Colours, spacing and type sizes are shared design tokens (`--space-*`, `--color-*`, `--text-*`). The layout is mobile-first and responsive.

## Deploying to Render

- Type: Static Site, root directory `frontend`
- Build command: `npm install && npm run build`
- Publish directory: `dist`
- Environment: `VITE_API_URL` set to the API address
- Rewrite rule: `/*` to `/index.html` (type **Rewrite**), so page refreshes work