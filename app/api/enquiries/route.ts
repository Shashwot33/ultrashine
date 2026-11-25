import { parseEnquiry, saveEnquiry } from "../../../lib/enquiries";

export async function POST(request: Request) {
  if (request.headers.get("origin") && request.headers.get("sec-fetch-site") === "cross-site") {
    return Response.json({ error: "Invalid request origin." }, { status: 403 });
  }
  if (!/^application\/json(?:;|$)/i.test(request.headers.get("content-type") ?? "")) {
    return Response.json({ error: "Expected JSON." }, { status: 415 });
  }
  const reader = request.body?.getReader();
  if (!reader) return Response.json({ error: "Missing enquiry." }, { status: 400 });
  const decoder = new TextDecoder();
  let payload = "";
  let bytes = 0;
  try {
    for (;;) {
      const chunk = await reader.read();
      if (chunk.done) break;
      bytes += chunk.value.length;
      if (bytes > 4096) {
        await reader.cancel();
        return Response.json({ error: "Enquiry is too large." }, { status: 413 });
      }
      payload += decoder.decode(chunk.value, { stream: true });
    }
    payload += decoder.decode();
  } catch {
    return Response.json({ error: "Could not read enquiry." }, { status: 400 });
  }

  let enquiry;
  try { enquiry = parseEnquiry(JSON.parse(payload)); } catch {}
  if (!enquiry) return Response.json({ error: "Check your contact details and choose a studio and service." }, { status: 400 });

  try {
    return Response.json({ reference: await saveEnquiry(enquiry) }, { status: 201 });
  } catch {
    return Response.json({ error: "Enquiries are temporarily unavailable. Please call the studio." }, { status: 503 });
  }
}
