import { notFound } from "next/navigation"
import { ArticlePage } from "@/features/guide/pages/ArticlePage"
import { ARTICLES } from "@/lib/data/articles"

export const dynamicParams = false
export const generateStaticParams = () => ARTICLES.map(({ slug }) => ({ slug }))

export default async function Page({ params }: Readonly<{ params: Promise<{ slug: string }> }>) {
  const { slug } = await params
  if (!ARTICLES.some((article) => article.slug === slug)) notFound()
  return <ArticlePage slug={slug} />
}
