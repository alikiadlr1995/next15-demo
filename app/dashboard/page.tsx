import Link from "next/link";

export default async function DashboardHome() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Dashboard (Protected)</h1>
      <p>
        اگر کاربر بدون cookie به این صفحه بیاید، middleware کاربر را به login/
        هدایت می کند.
      </p>
      <Link
        href="/dashboard/subDashboard"
        className="px-3 py-2 rounded-lg border inline-block"
      >
        برو به SubDashboard
      </Link>
    </section>
  );
}
