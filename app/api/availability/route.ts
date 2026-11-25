import { availability, timeZone } from "../../../lib/booking";

export async function GET(request: Request) {
  try {
    const date = new URL(request.url).searchParams.get("date") ?? "";
    return Response.json({ slots: await availability(date), timeZone }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ error: "Availability is temporarily unavailable." }, { status: 503 });
  }
}
