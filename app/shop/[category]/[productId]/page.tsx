import Link from "next/link";

type P = Promise<{ category: string; productId: string }>

export default async function Page({ params }: { params: P }) {
  const { category, productId } = await params

  const db: Record<string, { name: string; price: number }> = {
    "books-123": { name: "کتاب نمونه", price: 120_000 },
    "electronics-456": { name: "هدفون نمونه", price: 2_150_000 },
  }
  const key = `${category}-${productId}`
  const item = db[key]

  return (
    <section className="space-y-3">
      <h1 className="text-2xl font-bold">Shop</h1>
      <p>category: <b>{category}</b> — productId: <b>{productId}</b></p>
      {item ? (
        <div className="p-4 rounded-xl border">
          <div className="font-medium">{item.name}</div>
          <div className="text-sm text-gray-600">{item.price.toLocaleString("fa-IR")} تومان</div>
        </div>
      ) : (
        <p className="text-red-600">محصولی با این مشخصات پیدا نشد؛ از نمونه‌های زیر استفاده کنید.</p>
      )}

      <div className="flex gap-2 text-sm">
        <Link className="px-3 py-1 rounded-lg border" href="/shop/books/123">books / 123</Link>
        <Link className="px-3 py-1 rounded-lg border" href="/shop/electronics/456">electronics / 456</Link>
      </div>
    </section>
  )
}

export async function generateStaticParams() {
  return [
    { category: "books",       productId: "123" },
    { category: "electronics", productId: "456" },
  ]
}

export const dynamicParams = false
