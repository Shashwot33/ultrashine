import type { Metadata } from "next";
import "@fontsource-variable/syne";
import "@fontsource/jetbrains-mono/latin-400.css";
import ApexExperience from "../../components/apex/experience";
import "./apex.css";

export const metadata: Metadata = {
  title: { absolute: "APEX ATELIER — Automotive Detailing and Paint Protection" },
  description: "Explore the APEX ATELIER detailing studio, its three-stage inspection process, and six paint protection and detailing services.",
};

export default function ApexPage() {
  return <ApexExperience />;
}
