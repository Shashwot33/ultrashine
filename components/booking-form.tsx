"use client";

import { useEffect, useState, type FormEvent } from "react";
import { services } from "../lib/services";

export default function BookingForm({ service }: { service?: string }) {
  const [date, setDate] = useState("");
  const [slots, setSlots] = useState<string[]>([]);
  const [zone, setZone] = useState("");
  const [loading, setLoading] = useState(false);
  const [availabilityError, setAvailabilityError] = useState("");
  const [message, setMessage] = useState("");
  const [reference, setReference] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!date) return;
    const controller = new AbortController();
    fetch("/api/availability?date=" + encodeURIComponent(date), { signal: controller.signal })
      .then(async response => {
        const result = await response.json();
        if (!response.ok) throw new Error(result.error);
        setSlots(result.slots);
        setZone(result.timeZone);
      })
      .catch(error => {
        if (!controller.signal.aborted) setAvailabilityError(error.message || "Could not load availability.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [date]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setMessage("");
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      const result = await response.json();
      if (response.status === 409) setSlots(current => current.filter(slot => slot !== fields.slot));
      if (!response.ok) throw new Error(result.error);
      setReference(result.reference);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not submit your booking.");
    } finally {
      setSubmitting(false);
    }
  }

  if (reference) return <div className="card" role="status"><h2>Appointment reserved</h2><p>Keep this confirmation reference for your records.</p><code>{reference}</code></div>;

  return <form className="card booking-form" onSubmit={submit}>
    <label>Service<select name="service" defaultValue={services.some(item => item.id === service) ? service : ""} required><option value="" disabled>Choose a service</option>{services.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
    <div className="form-row">
      <label>Date<input name="date" type="date" value={date} required onChange={event => {
        setDate(event.target.value);
        setSlots([]);
        setAvailabilityError("");
        setLoading(Boolean(event.target.value));
      }} /></label>
      <label>Time<select key={date} name="slot" defaultValue="" required disabled={!slots.length}>
        <option value="" disabled>Choose a time</option>
        {slots.map(slot => <option key={slot}>{slot}</option>)}
      </select></label>
    </div>
    {date && <p className="form-note" role="status">{loading ? "Checking availability…" : availabilityError || (slots.length ? "Studio time · " + zone : "No times are available on this date.")}</p>}
    <label>Your name<input name="name" autoComplete="name" minLength={2} maxLength={100} required /></label>
    <label>Email<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
    <label>Vehicle make and model<input name="vehicle" minLength={2} maxLength={100} required /></label>
    {message && <p className="form-note" role="alert">{message}</p>}
    <button className="button" disabled={!slots.length || submitting}>{submitting ? "Reserving…" : "Reserve appointment"}</button>
  </form>;
}
