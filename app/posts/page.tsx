import Link from "next/link";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function getPage(sp: Record<string, string | string[] | undefined>): number {
  const raw = sp.page;
  const n = Array.isArray(raw) ? parseInt(raw[0] ?? "1", 10) : parseInt(raw ?? "1", 10);
  return Number.isFinite(n) && n > 0 ? n : 1;
}

const PAGE_SIZE = 5;
const ALL = Array.from({ length: 42 }, (_, i) => ({ id: i + 1, title: `مطلب شماره ${i + 1}` }));

export default async function PostsPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const page = getPage(sp);
  const totalPages = Math.ceil(ALL.length / PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE;
  const items = ALL.slice(start, start + PAGE_SIZE);

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Posts (Pagination)</h1>

      <ul className="space-y-2">
        {items.map((it) => (
          <li key={it.id} className="p-3 border rounded-xl">
            <Link href={`/blog/hello-world`} className="font-medium">{it.title}</Link>
          </li>
        ))}
      </ul>

      <nav className="flex items-center gap-2">
        <Link aria-disabled={page <= 1} className={`px-3 py-1 rounded-lg border ${page <= 1 ? "pointer-events-none opacity-40" : ""}`} href={`/posts?page=${Math.max(1, page - 1)}`}>
          قبلی
        </Link>
        <span className="px-2">صفحه {page} از {totalPages}</span>
        <Link aria-disabled={page >= totalPages} className={`px-3 py-1 rounded-lg border ${page >= totalPages ? "pointer-events-none opacity-40" : ""}`} href={`/posts?page=${Math.min(totalPages, page + 1)}`}>
          بعدی
        </Link>
      </nav>
    </section>
  );
}
