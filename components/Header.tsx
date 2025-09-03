import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b bg-white/80 backdrop-blur sticky top-0 z-50">
      <div className="container-rtl flex items-center justify-between h-14">
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/">Home</Link>
          <Link href="/posts">Posts (Pagination)</Link>
          <Link href="/streaming">Streaming</Link>
          <Link href="/dashboard">Dashboard (Protected)</Link>
          <Link href="/blog/hello-world">Blog (Dynamic)</Link>
          <Link href="/shop/books/123">Shop (Multi)</Link>
          <Link href="/docs/a/b">Docs (Catch-all)</Link>
          <Link href="/guide">Guide (Optional)</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/" className="font-bold">
            Next 15 Demo
          </Link>
        </div>
      </div>
    </header>
  );
}
