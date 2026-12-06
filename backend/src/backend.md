# The Scenic backend

REST API for the The Scenic hotel booking app, built with Node.js, Express 5 and TypeScript, using PostgreSQL.

## Run it

```bash
npm install
npm run dev        # development
npm start          # as used on Render
```

The server creates its tables and sample data on start.

## Environment variables

Create `backend/.env` (it is git-ignored, never commit it):

| Variable | Required | What it is |
|---|---|---|
| `DATABASE_URL` | yes | PostgreSQL connection string |
| `DATABASE_SSL` | for Supabase | `true` when the database needs SSL |
| `JWT_SECRET` | yes | Long random text used to sign tokens |
| `JWT_EXPIRES_IN` | no | Token lifetime, default `7d` |
| `CLIENT_ORIGIN` | yes | The frontend address allowed by CORS |
| `PORT` | no | Port to listen on |
| `PAYSTACK_SECRET_KEY` | for payments | Paystack **test** secret key. Without it, payment endpoints answer 503 |

## Folder structure

```
src/
├── server.ts        Express setup, route mounting, startup
├── config/          env.ts (settings), pool.ts (database connection)
├── middleware/      auth.ts (requireAuth, requireRole), errorHandler.ts (HttpError)
├── routes/          URL → controller, plus auth guards
├── controllers/     Read and validate the request, shape the reply
├── services/        Business rules and SQL
└── scripts/         makeAdmin.ts (create an admin account)
```

**Request flow:** `route → controller → service → database`. Errors are thrown as `HttpError` and turned into JSON by `errorHandler`.

## API overview

All paths start with `/api`.

| Area | Endpoints |
|---|---|
| Status | `GET /getStatus` |
| Auth | `POST /auth/register`, `POST /auth/login`, `POST /auth/admin/login`, `PATCH /auth/profile` |
| Hotels | `GET /hotels` (search), `GET /hotels/shelves`, `GET /hotels/near`, `GET /hotels/amenities`, `GET /hotels/:id`, `GET /hotels/:id/rooms`, `GET /hotels/:id/reviews`, `GET /hotels/:id/review-status`, `POST /hotels/:id/reviews` |
| Favourites (guest) | `GET /favourites`, `PUT /favourites/:hotelId`, `DELETE /favourites/:hotelId` |
| Bookings (guest) | `POST /bookings`, `GET /bookings`, `GET /bookings/loyalty`, `GET /bookings/:reference`, `POST /bookings/:reference/cancel`, `.../pay`, `.../verify` |
| Admin | `GET /admin/reservations`, approve, reject, cancel and change dates; `GET`, `POST` and `PATCH` for hotels, rooms and availability |

Errors come back as `{ "error": { "code": "...", "message": "..." } }`.

## Database

Tables are created in `services/tableService.ts` when the server starts.

`users`, `hotels`, `hotel_images`, `amenities`, `hotel_amenities`, `hotel_policies`, `room_types`, `rooms_inventory`, `bookings`, `booking_items`, `payments`, `favourites`, `reviews`

- Prices are stored as whole **cents**.
- `rooms_inventory` has one row per room type per night, so availability is exact.
- Hotel ratings are out of 10, reviews are 1 to 5.

## Important behaviour

- **Booking without double-booking:** booking runs in a transaction and locks the night rows with `FOR UPDATE`.
- **Holds:** a new booking is `held` for 15 minutes, then released if unpaid.
- **Booking statuses:** `held`, `paid_pending_approval`, `confirmed`, `rejected`, `cancelled`, `expired`, `completed`.
- **Paystack:** the server creates a payment with a unique reference, the guest pays on Paystack's page, and the server verifies the reference and amount before marking it paid.
- **Pagination:** search uses keyset pagination.
- **Near you:** distance is calculated with the haversine formula. The location is not stored.
- **Loyalty:** 10% off after 5 paid trips.

## Security

- bcrypt password hashing, signed JWTs, role checks on every protected route
- Rate limit of 10 sign-in or sign-up attempts per 15 minutes
- Parameterised SQL, input validation in controllers and services
- `trust proxy` is set so rate limiting sees the real client address behind Render

## Create an admin

```bash
npm run make-admin -- admin@example.com "Admin Name" "a-strong-password"
```

## Deploying to Render

- Type: Web Service, root directory `backend`
- Build command: `npm install`
- Start command: `npm start`
- Environment: set the variables above. Use `NODE_VERSION=22`.
- Do not commit `node_modules`. It must stay in `.gitignore`.