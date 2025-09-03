import Link from "next/link";

export default function SubDashboardPage() {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold">SubDashboard</h2>
      <Link href="/dashboard" className="px-3 py-2 rounded-lg border inline-block">
        برگشت به Dashboard
      </Link>
    </section>
  );
}