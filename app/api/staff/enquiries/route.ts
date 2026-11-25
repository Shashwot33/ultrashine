import { listEnquiries } from "../../../../lib/enquiries";
import { hasStaffAccess } from "../../../../lib/staff-auth";

export async function GET(request: Request) {
  if (!hasStaffAccess(request)) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }
  try {
    return Response.json({ enquiries: await listEnquiries() }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ error: "Enquiries are temporarily unavailable." }, { status: 503 });
  }
}
