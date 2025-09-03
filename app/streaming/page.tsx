import { Suspense } from "react";
import { SlowA, SlowB } from "./_components";

export default async function StreamingPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Streaming Demo</h1>
      <p>هر بخش زیر به‌صورت مستقل stream می‌شود:</p>
      <Suspense fallback={<div className="animate-pulse p-4 rounded-xl bg-gray-100">در حال آماده‌سازی A...</div>}>
        {/* @ts-expect-error Async Server Component */}
        <SlowA />
      </Suspense>
      <Suspense fallback={<div className="animate-pulse p-4 rounded-xl bg-gray-100">در حال آماده‌سازی B...</div>}>
        {/* @ts-expect-error Async Server Component */}
        <SlowB />
      </Suspense>
    </section>
  );
}
