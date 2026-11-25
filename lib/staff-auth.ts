import { timingSafeEqual } from "node:crypto";

export function hasStaffAccess(request: Request) {
  const token = process.env.STAFF_API_TOKEN;
  if (!token) return false;
  const expected = Buffer.from("Bearer " + token);
  const actual = Buffer.from(request.headers.get("authorization") ?? "");
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}
