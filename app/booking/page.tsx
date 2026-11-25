import BookingForm from "../../components/booking-form";

export const metadata = { title: "Book a detail" };

export default async function Booking({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  return <section className="section interior booking-layout">
    <div><p className="eyebrow">Appointments</p><h1>Book a detail.</h1><p className="intro">Choose a service and reserve a time for your vehicle.</p></div>
    <BookingForm service={service} />
  </section>;
}
