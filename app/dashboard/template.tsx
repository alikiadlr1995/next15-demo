import ResettingCounter from "./resetting-counter";

export default function DashboardTemplate({ children }: { children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <ResettingCounter />
      {children}
    </div>
  );
}
