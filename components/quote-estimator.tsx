"use client";

import { useState } from "react";
import { estimateCoverage, estimateDays, estimateEvent, estimateFinishes, estimateVehicles, type Estimate } from "../lib/estimates";

export default function QuoteEstimator() {
  const [plan, setPlan] = useState<Estimate>({ vehicle: "Sedan", finish: "Graphene / ceramic", coverage: "Full body" });

  return <section className="detail-tool quote-tool" data-spotlight aria-labelledby="estimate-title">
    <h3 id="estimate-title">Plan your detail</h3>
    <p>Choose a vehicle, finish and coverage to get a rough turnaround estimate.</p>
    <div className="quote-fields">
      <label>Vehicle type<select value={plan.vehicle} onChange={event => {
        const vehicle = estimateVehicles.find(item => item === event.target.value);
        if (vehicle) setPlan(current => ({ ...current, vehicle }));
      }}>{estimateVehicles.map(item => <option key={item}>{item}</option>)}</select></label>
      <label>Finish<select value={plan.finish} onChange={event => {
        const finish = estimateFinishes.find(item => item === event.target.value);
        if (finish) setPlan(current => ({ ...current, finish }));
      }}>{estimateFinishes.map(item => <option key={item}>{item}</option>)}</select></label>
      <label>Coverage<select value={plan.coverage} onChange={event => {
        const coverage = estimateCoverage.find(item => item === event.target.value);
        if (coverage) setPlan(current => ({ ...current, coverage }));
      }}>{estimateCoverage.map(item => <option key={item}>{item}</option>)}</select></label>
    </div>
    <div className="quote-summary" aria-live="polite">
      <strong>{estimateDays(plan)}</strong><span>{plan.vehicle} · {plan.finish} · {plan.coverage}</span>
    </div>
    <p className="quote-note">Illustrative planning range. The studio confirms timing, availability and price after inspecting your vehicle.</p>
    <a className="button" href="#booking" onClick={() => window.dispatchEvent(new CustomEvent(estimateEvent, { detail: plan }))}>Use this estimate in my enquiry</a>
  </section>;
}
