"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { signOut } from "../app/login/actions";

export default function HomeNavigation({ showSignOut }: { showSignOut: boolean }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    };
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, [open]);
  return <header className="ref-header slide-header" ref={header} data-open={open}>
    <Link className="slide-brand" href="/" aria-label="UltraShine home"><Image src="/images/editorial/ultrashine-mark.webp" alt="" width={150} height={56} priority /></Link>
    <button className="slide-toggle" type="button" ref={toggle} aria-expanded={open} aria-controls="home-navigation" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(value => !value)}><span /><span /></button>
    <nav id="home-navigation" aria-label="Main navigation" inert={!open} onClick={event => {
      if (event.target instanceof Element && event.target.closest("a")) { setOpen(false); toggle.current?.focus({ preventScroll: true }); }
    }}>
      <a href="#home">Home</a><a href="#approach">About us</a><a href="#services">Services</a>
      <Link href="/gallery">Our work</Link><a href="#studios">Studios</a><Link className="ref-button" href="/booking">Book Now</Link>
      {showSignOut && <form action={signOut}><button type="submit" className="slide-signout">Sign out</button></form>}
    </nav>
  </header>;
}
