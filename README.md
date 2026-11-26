# UltraShine

UltraShine is a Next.js automotive detailing site with service pages, a gallery and an appointment booking flow. The homepage includes official campaign artwork, selected photos supplied by UltraShine, and review summaries linked to each branch’s Google Maps listing. Ratings and review counts are a dated snapshot.

## Local development

Use Node.js 24 or newer.

```powershell
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Open [the local site](http://localhost:3000). For local development, bookings use SQLite in the ignored `.ultrashine` directory when `MONGODB_URI` is empty. Production booking writes require MongoDB. Build with `npm run build` and start with `npm start`.

GitHub Actions runs a clean install, production build and TypeScript check on updates to `main` and pull requests. The workflow keeps the build separate from hosting and uses no application credentials.

## Booking configuration

- Local sample hours are 09:00, 11:00, 13:00 and 15:00, Monday through Saturday. The booking window is 60 days. Confirm hours and service capacity before opening bookings to customers.
- Set `BOOKING_TIME_ZONE` to the studio's time zone. The current default is Asia/Kathmandu.
- Set `MONGODB_URI` and `MONGODB_DB` to use MongoDB. One appointment can reserve each date and time. Development SQLite records are separate from MongoDB records.
- Set a strong `STAFF_API_TOKEN` to enable staff lookup at `GET /api/staff/bookings?date=YYYY-MM-DD` with an Authorization bearer header.
- Set the contact email and international WhatsApp number in `.env.local` to display the contact links.

Live social feeds, verified reviews and testimonials, email notifications, production anti-abuse controls, and deployment are pending.

The homepage enquiry form saves callbacks to SQLite locally or MongoDB in production. Staff can retrieve the newest 100 enquiries at `GET /api/staff/enquiries` using the existing `STAFF_API_TOKEN` bearer header. Appointment reservations are available at `/booking`.
