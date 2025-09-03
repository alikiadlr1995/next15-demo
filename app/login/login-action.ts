'use server'
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function loginAction() {
  const c = await cookies();
  c.set("auth", "1", { path: "/", httpOnly: false });
  redirect("/dashboard");
}
