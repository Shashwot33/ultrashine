import { createBooking, parseBooking } from "../../../lib/booking";

export async function POST(request: Request) {
  if (!/^application\/json(?:;|$)/i.test(request.headers.get("content-type") ?? "")) {
    return Response.json({ error: "Submit the booking as JSON." }, { status: 415 });
  }
  let fields;
  try {
    fields = parseBooking(await request.json());
  } catch {
    return Response.json({ error: "Invalid booking data." }, { status: 400 });
  }
  if (!fields) return Response.json({ error: "Check your details and choose an available time." }, { status: 400 });
  try {
    const booking = await createBooking(fields);
    if (!booking) return Response.json({ error: "That time is already booked. Please choose another." }, { status: 409 });
    return Response.json({ reference: booking.id }, { status: 201 });
  } catch {
    return Response.json({ error: "Booking is temporarily unavailable." }, { status: 503 });
  }
}
