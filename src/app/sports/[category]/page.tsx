import { notFound } from "next/navigation"
import { CategoryPage } from "@/features/sports/pages/CategoryPage"
import { CATEGORIES } from "@/lib/constants"

export const dynamicParams = false
export const generateStaticParams = () => CATEGORIES.map(({ slug }) => ({ category: slug }))

export default async function Page({ params }: Readonly<{ params: Promise<{ category: string }> }>) {
  const { category } = await params
  const found = CATEGORIES.find((item) => item.slug === category)
  if (!found) notFound()
  return <CategoryPage key={found.slug} slug={found.slug} />
}
