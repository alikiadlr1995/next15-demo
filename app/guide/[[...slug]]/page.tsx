type P = Promise<{ slug?: string[] }>

export default async function Page({ params }: { params: P }) {
  const { slug } = await params

  if (!slug || slug.length === 0) {
    return (
      <section className="space-y-3">
        <h1 className="text-2xl font-bold">Guide (Optional catch-all)</h1>
        <p>این صفحه اصلی راهنماست. می‌توانید به زیرمسیرها هم بروید.</p>
        <ul className="list-disc pr-6">
          <li>/guide/getting-started</li>
          <li>/guide/getting-started/install</li>
        </ul>
      </section>
    )
  }

  const full = "/" + slug.join("/")
  return (
    <section className="space-y-3">
      <h1 className="text-2xl font-bold">Guide</h1>
      <p>segments: <code className="px-2 rounded bg-gray-100">{JSON.stringify(slug)}</code></p>
      <p>full path: <code className="px-2 rounded bg-gray-100">{full}</code></p>
    </section>
  )
}
