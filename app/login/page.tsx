import Image from "next/image";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { accessConfigured, accessCookie, hasAccess, requiresSiteAccess, siteDestination } from "../../lib/site-access";
import { signIn } from "./actions";
import "./login.css";

export const metadata = { title: "Sign in", robots: { index: false, follow: false } };

export default async function Login({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const params = await searchParams;
  const next = siteDestination(params.next);
  if (!requiresSiteAccess()) redirect(next);
  if (hasAccess((await cookies()).get(accessCookie)?.value)) redirect(next);
  const configured = accessConfigured();

  return <section className="ultra-login" aria-labelledby="login-title">
    <div className="ultra-login-brand">
      <Image src="/images/editorial/ultrashine-mark.webp" alt="UltraShine Auto Detailing" width={934} height={350} sizes="(max-width: 780px) 62vw, 40vw" preload />
    </div>
    <div className="ultra-login-panel">
      <p className="eyebrow">UltraShine Nepal</p>
      <h1 id="login-title">Enter the studio.</h1>
      <p>Sign in with your studio access code.</p>
      {configured ? <form action={signIn}>
        <input type="hidden" name="next" value={next} />
        <label htmlFor="password">Studio access code</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required maxLength={256} aria-invalid={params.error === "1"} />
        {params.error === "1" && <p role="alert" className="ultra-login-error">That access code is incorrect. Please try again.</p>}
        <button type="submit">Sign in <span aria-hidden="true">↗</span></button>
      </form> : <p role="status" className="ultra-login-error">Studio access is awaiting configuration.</p>}
    </div>
  </section>;
}
