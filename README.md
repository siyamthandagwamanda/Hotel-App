<img src="https://socialify.git.ci/siyamthandagwamanda/Hotel-App/image?language=1&owner=1&name=1&stargazers=1&theme=Light" alt="Hotel-App" width="640" height="320" />

<div align="center">

![StayHop](https://socialify.git.ci/siyamthandagwamanda/hotel-app/image?description=1&font=Inter&language=1&name=1&owner=1&pattern=Plus&theme=Dark)

# StayHop

**A full-stack hotel booking app for independent stays across South Africa.**

[Live site](https://hotel-app-axiu.onrender.com) · [API](https://nextstay-api.onrender.com/api) · [Frontend docs](./frontend/README.md) · [Backend docs](./backend/README.md)

</div>

---

## What it is

StayHop lets guests search for independent stays, see honest all-in prices in rand, reserve a room, and pay online. Hotel staff use a separate admin dashboard to manage hotels, rooms, availability and reservations.

## How it is different

- **Home deck:** hotels sit on shelves you swipe sideways, so there is no endless vertical scroll.
- **Honest pricing:** one final price per night in ZAR.
- **15-minute hold:** a room is held while you pay, so two guests can never book the same room.
- **Admin approval:** a paid booking waits for an admin to confirm it.
- **Loyalty promo:** 10% off after 5 paid trips.
- **Near you:** the closest hotels to the visitor's location. The location is used for one request and is never stored.
- **Separate admin accounts:** admins have their own sign-in and cannot use the guest app.

## Features

**Guests**
- Register and sign in (email and password, JWT session)
- Search by place, dates and guests, with filters, sort and pagination
- Hotel pages with photo gallery, rooms, facilities, reviews and map coordinates
- Save favourites to their account
- Book a room, pay with Paystack, cancel, and see all trips
- Post one review per hotel after a confirmed stay
- Edit their profile

**Admins**
- Sign in at `/admin/signin`
- Add and edit hotels, rooms and photos
- Set room availability
- View, approve, reject, cancel and re-date reservations

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 19, TypeScript, Vite, Redux Toolkit, React Router, plain CSS |
| Backend | Node.js, Express 5, TypeScript (run with `tsx`) |
| Database | PostgreSQL (Supabase) with the `pg` driver |
| Auth | bcryptjs password hashing, JSON Web Tokens |
| Payments | Paystack (test mode, hosted checkout, server-side verification) |
| Hosting | Render (static site and web service), Supabase (database) |

## Project structure

```
hotel-app/
├── backend/    Express API, services, routes, database setup  → backend/README.md
├── frontend/   React app, Redux slices, pages, styles         → frontend/README.md
└── README.md   You are here
```

## Run it locally

You need Node.js 22 and a PostgreSQL database.

```bash
git clone https://github.com/siyamthandagwamanda/hotel-app.git
cd hotel-app

# 1. Backend (see backend/README.md for the .env values)
cd backend
npm install
npm run dev

# 2. Frontend, in a second terminal (see frontend/README.md for the .env value)
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173` and the API at the port set in the backend `.env`.

## Create an admin

There is no public admin sign-up. Create the admin account from the backend folder:

```bash
npm run make-admin -- admin@example.com "Admin Name" "a-strong-password"
```

Then sign in at `/admin/signin`.

## Roles and protected routes

| Role | Can do | Cannot do |
|---|---|---|
| Visitor | Browse and search | Book, save, review |
| Guest | Everything a visitor can, plus book, pay, favourite, review, edit profile | Open the admin dashboard |
| Admin | Manage hotels, rooms, availability and reservations | Use guest features (an admin is sent to the dashboard) |

The frontend hides pages by role for convenience. The API enforces the same rules on every request, which is the real protection.

## Security

- Passwords are hashed with bcrypt and never stored as text
- Signed JWTs carry the user id and role
- Rate limiting on sign-in and sign-up (10 attempts per 15 minutes)
- Parameterised SQL queries only
- CORS limited to the site's own address
- Card details never reach the server, because payment happens on Paystack's page
- Payments are verified server-side before a booking is marked paid
- Secrets live in environment variables, never in the repository

## Status and known limits

- Sign-in uses email and password. Google OAuth is not added yet.
- Payments use Paystack **test mode** only.
- There is no Paystack webhook yet, so a payment is verified when the guest returns to the site.
- In-app notifications and an audit log are not built yet.
- Refunds are not automatic.

## Author

Siyamthanda Gwamanda