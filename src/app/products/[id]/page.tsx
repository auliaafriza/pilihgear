import { notFound } from "next/navigation"
import { ProductPage } from "@/features/product/pages/ProductPage"
import { PRODUCTS } from "@/lib/data/products"

export const dynamicParams = false
export const generateStaticParams = () => PRODUCTS.map(({ id }) => ({ id }))

export default async function Page({ params }: Readonly<{ params: Promise<{ id: string }> }>) {
  const { id } = await params
  if (!PRODUCTS.some((product) => product.id === id)) notFound()
  return <ProductPage key={id} id={id} />
}
