export const estimateVehicles = ["Sedan", "SUV", "Supercar", "Bike"] as const;
export const estimateFinishes = ["Gloss correction", "Stealth / matte PPF", "Graphene / ceramic"] as const;
export const estimateCoverage = ["Front end", "Full body"] as const;
export const estimateEvent = "ultrashine:use-estimate";

export function parseEstimate(input: unknown) {
  if (!input || typeof input !== "object") return null;
  const plan = input as Record<string, unknown>;
  const vehicle = estimateVehicles.find(item => item === plan.vehicle);
  const finish = estimateFinishes.find(item => item === plan.finish);
  const coverage = estimateCoverage.find(item => item === plan.coverage);
  return vehicle && finish && coverage ? { vehicle, finish, coverage } : null;
}

export type Estimate = NonNullable<ReturnType<typeof parseEstimate>>;

export function estimateService(finish: Estimate["finish"]) {
  if (finish === "Stealth / matte PPF") return "paint-protection-film";
  if (finish === "Graphene / ceramic") return "ceramic-coating";
  return "paint-correction";
}

export function estimateDays(plan: Estimate) {
  if (plan.finish === "Stealth / matte PPF") {
    if (plan.coverage === "Front end") return "1–3 days";
    return plan.vehicle === "Bike" ? "2–4 days" : "3–6 days";
  }
  if (plan.coverage === "Front end" || plan.vehicle === "Bike") return "1–2 days";
  if (plan.finish === "Gloss correction" && plan.vehicle === "Sedan") return "1–2 days";
  return "2–4 days";
}
