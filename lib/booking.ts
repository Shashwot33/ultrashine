import { randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { MongoClient, MongoServerError } from "mongodb";
import { services } from "./services";

export const timeZone = process.env.BOOKING_TIME_ZONE || "Asia/Kathmandu";
const slots = ["09:00", "11:00", "13:00", "15:00"];
const clock = new Intl.DateTimeFormat("en-CA", { timeZone, dateStyle: "short" });
const hours = new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" });

function dateAllowed(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const parsed = new Date(date + "T00:00:00Z");
  if (!Number.isFinite(+parsed) || parsed.toISOString().slice(0, 10) !== date) return false;
  const today = clock.format(new Date());
  const horizon = new Date(today + "T00:00:00Z");
  horizon.setUTCDate(horizon.getUTCDate() + 60);
  return date >= today && date <= horizon.toISOString().slice(0, 10) && parsed.getUTCDay() !== 0;
}

function bookableSlots(date: string) {
  if (!dateAllowed(date)) return [];
  const now = new Date();
  return date === clock.format(now) ? slots.filter(slot => slot > hours.format(now)) : slots;
}

type Booking = { id: string; date: string; slot: string; service: string; name: string; email: string; vehicle: string; createdAt: string };
let mongo: Promise<MongoClient> | undefined;
let local: DatabaseSync | undefined;

export async function getMongoDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;
  mongo ??= new MongoClient(uri, { serverSelectionTimeoutMS: 5000 }).connect().catch(error => {
    mongo = undefined;
    throw error;
  });
  return (await mongo).db(process.env.MONGODB_DB || "ultrashine");
}

async function collection() {
  return (await getMongoDatabase())?.collection<Booking & { _id: string }>("bookings");
}

export function getLocalDatabase() {
  if (process.env.NODE_ENV === "production") throw new Error("MONGODB_URI is required in production");
  if (!local) {
    mkdirSync(".ultrashine", { recursive: true });
    local = new DatabaseSync(".ultrashine/bookings.sqlite");
    local.exec("PRAGMA busy_timeout = 3000; CREATE TABLE IF NOT EXISTS bookings (slot_key TEXT PRIMARY KEY, date TEXT NOT NULL, time TEXT NOT NULL, booking TEXT NOT NULL)");
  }
  return local;
}

export async function availability(date: string) {
  const allowed = bookableSlots(date);
  if (!allowed.length) return [];
  const records = await collection();
  const used = records
    ? (await records.find({ date }).project<{ slot: string }>({ slot: 1 }).toArray()).map(record => record.slot)
    : getLocalDatabase().prepare("SELECT time FROM bookings WHERE date = ?").all(date).map(row => row.time);
  return allowed.filter(slot => !used.includes(slot));
}

export function parseBooking(input: unknown) {
  if (!input || typeof input !== "object") return null;
  const fields = input as Record<string, unknown>;
  const field = (key: string) => typeof fields[key] === "string" ? fields[key].trim() : "";
  const date = field("date");
  const slot = field("slot");
  const service = field("service");
  const name = field("name");
  const email = field("email");
  const vehicle = field("vehicle");
  if (!bookableSlots(date).includes(slot) || !services.some(item => item.id === service)) return null;
  if (name.length < 2 || name.length > 100 || vehicle.length < 2 || vehicle.length > 100) return null;
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  return { date, slot, service, name, email, vehicle };
}

export async function createBooking(fields: NonNullable<ReturnType<typeof parseBooking>>) {
  const booking = { ...fields, id: randomUUID(), createdAt: new Date().toISOString() };
  const key = booking.date + "T" + booking.slot;
  const records = await collection();
  if (records) {
    try {
      await records.insertOne({ _id: key, ...booking });
    } catch (error) {
      if (error instanceof MongoServerError && error.code === 11000) return null;
      throw error;
    }
  } else {
    const result = getLocalDatabase().prepare("INSERT INTO bookings VALUES (?, ?, ?, ?) ON CONFLICT(slot_key) DO NOTHING")
      .run(key, booking.date, booking.slot, JSON.stringify(booking));
    if (!result.changes) return null;
  }
  return booking;
}

export async function listBookings(date: string) {
  const records = await collection();
  return records
    ? await records.find({ date }).sort({ slot: 1 }).project({ _id: 0 }).toArray()
    : getLocalDatabase().prepare("SELECT booking FROM bookings WHERE date = ? ORDER BY time").all(date).map(row => JSON.parse(String(row.booking)));
}
