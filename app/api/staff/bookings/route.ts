import { listBookings } from "../../../../lib/booking";
import { hasStaffAccess } from "../../../../lib/staff-auth";

export async function GET(request: Request) {
  if (!hasStaffAccess(request)) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }
  const date = new URL(request.url).searchParams.get("date") ?? "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return Response.json({ error: "Provide a date in YYYY-MM-DD format." }, { status: 400 });
  try {
    return Response.json({ bookings: await listBookings(date) }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ error: "Bookings are temporarily unavailable." }, { status: 503 });
  }
}
