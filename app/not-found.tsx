import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-rtl text-center py-16">
      <h1 className="text-3xl font-bold mb-4">یافت نشد</h1>
      <p className="mb-6">مورد درخواستی پیدا نشد.</p>
      <Link href="/" className="inline-block px-4 py-2 rounded-xl bg-gray-900 text-white">
        بازگشت به خانه
      </Link>
    </div>
  );
}
