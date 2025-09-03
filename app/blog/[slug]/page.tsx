import { notFound } from "next/navigation";

type TParams = Promise<{ slug: string }>

export default async function Page({ params }: { params: TParams }) {
  const { slug } = await params

  const posts: Record<string, { title: string; content: string }> = {
    "hello-world": { title: "سلام دنیا", content: "این یک پست نمونه است." },
    "next-15": { title: "Next 15", content: "توضیحات دربارهٔ تغییرات نسخهٔ ۱۵." }
  };

  const post = posts[slug];
  if (!post) return notFound();

  return (
    <article className="space-y-3">
      <h1 className="text-xl font-bold">{post.title}</h1>
      <p>{post.content}</p>
    </article>
  );
}

export async function generateStaticParams() {
  return [{ slug: "hello-world" }, { slug: "next-15" }];
}

export const dynamicParams = false;
