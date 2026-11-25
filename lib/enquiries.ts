import { randomUUID } from "node:crypto";
import { getMongoDatabase, getLocalDatabase } from "./booking";
import { services } from "./services";
import { studios } from "./brand";
import { estimateService, parseEstimate } from "./estimates";

export function parseEnquiry(input: unknown) {
  if (!input || typeof input !== "object") return null;
  const fields = input as Record<string, unknown>;
  const { services: selected } = fields;
  const field = (key: string) => typeof fields[key] === "string" ? fields[key].trim() : "";
  const name = field("name");
  const phone = field("phone");
  const studio = field("studio");
  const vehicle = field("vehicle");
  if (name.length < 2 || name.length > 100 || vehicle.length < 2 || vehicle.length > 100) return null;
  if (!/^\+?[\d() -]{7,23}$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, ""))) return null;
  if (!studios.some(branch => branch.name === studio)) return null;
  if (!Array.isArray(selected) || !selected.length || selected.length > services.length ||
      !selected.every(id => services.some(service => service.id === id))) return null;
  const estimate = parseEstimate(fields.estimate);
  if (fields.estimate !== undefined && (!estimate || !selected.includes(estimateService(estimate.finish)))) return null;
  return { name, phone, studio, vehicle, services: [...new Set<string>(selected)], ...(estimate && { estimate }) };
}

export async function saveEnquiry(fields: NonNullable<ReturnType<typeof parseEnquiry>>) {
  const enquiry = { ...fields, id: randomUUID(), createdAt: new Date().toISOString() };
  const mongo = await getMongoDatabase();
  if (mongo) {
    await mongo.collection("enquiries").insertOne(enquiry);
  } else {
    const local = getLocalDatabase();
    local.exec("CREATE TABLE IF NOT EXISTS enquiries (id TEXT PRIMARY KEY, created_at TEXT NOT NULL, enquiry TEXT NOT NULL)");
    local.prepare("INSERT INTO enquiries VALUES (?, ?, ?)").run(enquiry.id, enquiry.createdAt, JSON.stringify(enquiry));
  }
  return enquiry.id;
}

export async function listEnquiries() {
  const mongo = await getMongoDatabase();
  if (mongo) return mongo.collection("enquiries").find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).limit(100).toArray();
  const local = getLocalDatabase();
  local.exec("CREATE TABLE IF NOT EXISTS enquiries (id TEXT PRIMARY KEY, created_at TEXT NOT NULL, enquiry TEXT NOT NULL)");
  return local.prepare("SELECT enquiry FROM enquiries ORDER BY created_at DESC LIMIT 100").all().map(row => JSON.parse(String(row.enquiry)));
}
