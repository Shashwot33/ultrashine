"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { acceptPassword, accessCookie, accessDuration, issueAccess, requiresSiteAccess, siteDestination } from "../../lib/site-access";

export async function signIn(form: FormData) {
  const next = siteDestination(form.get("next"));
  if (!requiresSiteAccess()) redirect(next);
  if (!acceptPassword(form.get("password"))) {
    redirect("/login?" + new URLSearchParams({ next, error: "1" }).toString());
  }
  (await cookies()).set(accessCookie, issueAccess(), {
    path: "/", httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", maxAge: accessDuration,
  });
  redirect(next);
}

export async function signOut() {
  (await cookies()).delete(accessCookie);
  redirect("/login");
}
