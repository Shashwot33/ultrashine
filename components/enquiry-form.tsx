"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { services } from "../lib/services";
import { studios } from "../lib/brand";
import { estimateEvent, estimateService, parseEstimate, type Estimate } from "../lib/estimates";

export default function EnquiryForm() {
  const [status, setStatus] = useState("");
  const [reference, setReference] = useState("");
  const [busy, setBusy] = useState(false);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [estimate, setEstimate] = useState<Estimate | null>(null);
  const servicePicker = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const applyEstimate = (event: Event) => {
      const plan = parseEstimate((event as CustomEvent).detail);
      if (!plan) return;
      const service = estimateService(plan.finish);
      setEstimate(plan);
      setSelectedServices(current => current.includes(service) ? current : [...current, service]);
      setStatus("");
      setReference("");
    };
    window.addEventListener(estimateEvent, applyEstimate);
    return () => window.removeEventListener(estimateEvent, applyEstimate);
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    const selected = data.getAll("services");
    if (!selected.length) {
      setStatus("Choose at least one service.");
      if (servicePicker.current) {
        servicePicker.current.open = true;
        servicePicker.current.querySelector("input")?.focus();
      }
      return;
    }

    setBusy(true);
    setStatus("");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(data), services: selected, ...(estimate && { estimate }) }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Could not save your enquiry.");
      setReference(result.reference);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Could not save your enquiry. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (reference) return <div className="card" role="status"><h3>Enquiry received</h3><p>Your reference is <strong>{reference}</strong>.</p></div>;

  return <form className="booking-form enquiry-form card" data-spotlight onSubmit={submit}>
    <div className="form-row">
      <label>Full name<input name="name" autoComplete="name" required minLength={2} maxLength={100} /></label>
      <label>Phone<input name="phone" type="tel" autoComplete="tel" required minLength={7} maxLength={24} /></label>
      <label>Preferred studio<select name="studio" required defaultValue=""><option value="" disabled>Choose a studio</option>{studios.map(studio => <option key={studio.name}>{studio.name}</option>)}</select></label>
      <label>Vehicle<input name="vehicle" placeholder="Make and model" required minLength={2} maxLength={100} /></label>
    </div>
    {estimate && <div className="enquiry-estimate">
      <p><strong>Estimate attached</strong><br />{estimate.vehicle} · {estimate.finish} · {estimate.coverage}</p>
      <button type="button" className="button outline compact" onClick={() => setEstimate(null)}>Remove</button>
    </div>}
    <details className="service-picker" ref={servicePicker} onKeyDown={event => {
      if (event.key !== "Escape" || !event.currentTarget.open) return;
      event.preventDefault();
      event.currentTarget.open = false;
      event.currentTarget.querySelector("summary")?.focus();
    }}>
      <summary><span>Services of interest</span><span className="picker-count">{selectedServices.length ? `${selectedServices.length} selected` : "Choose services"}</span></summary>
      <fieldset aria-label="Services of interest">
        {services.map(service => <label key={service.id}><input type="checkbox" name="services" value={service.id} checked={selectedServices.includes(service.id)} onChange={event => {
          const checked = event.currentTarget.checked;
          setSelectedServices(current => checked ? [...current, service.id] : current.filter(id => id !== service.id));
          if (!checked && estimate && estimateService(estimate.finish) === service.id) setEstimate(null);
          if (status === "Choose at least one service.") setStatus("");
        }} />{service.name}</label>)}
      </fieldset>
    </details>
    {status && <p role="alert">{status}</p>}
    <button className="button" disabled={busy}>{busy ? "Submitting…" : "Send enquiry"}</button>
  </form>;
}
