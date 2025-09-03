type P = Promise<{ slug: string[] }>

export default async function Page({ params }: { params: P }) {
  const { slug } = await params
  const full = "/" + slug.join("/")

  return (
    <section className="space-y-3">
      <h1 className="text-2xl font-bold">Docs (Catch-all)</h1>
      <p>segments: <code className="px-2 rounded bg-gray-100">{JSON.stringify(slug)}</code></p>
      <p>full path: <code className="px-2 rounded bg-gray-100">{full}</code></p>
   
    </section>
  )
}
