export default async function Page() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Next.js 15 (Demo)</h1>
      <ul className="list-disc pr-6 leading-8">
        <li>TypeScript + Tailwind</li>
        <li>layout + template</li>
        <li>Dynamic routes: blog + shop (multi) + docs (catch-all) + guide (optional)</li>
        <li>Streaming با Suspense</li>
        <li>Pagination</li>
        <li>Middleware: حفاظت از Dashboard + rewrite /old-blog → /blog</li>
      </ul>
    </section>
  );
}
