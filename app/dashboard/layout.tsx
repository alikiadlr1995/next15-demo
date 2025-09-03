import PersistedCounter from "./persisted-counter";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <section className="grid grid-cols-[220px_1fr] gap-4">
      <aside className="p-3 border rounded-xl space-y-3">
        <p className="text-sm text-gray-500">Sidebar (پایدار)</p>
        <PersistedCounter />
      </aside>
      <div>{children}</div>
    </section>
  );
}
