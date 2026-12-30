import { NextResponse } from "next/server"
import { PRODUCTS } from "@/lib/data/products"
import type { ApiResponse } from "@/lib/interfaces/api"
import type { Product } from "@/lib/types"

export const dynamic = "force-static"

export function GET() {
  const body: ApiResponse<Product[]> = {
    data: PRODUCTS,
    statusCode: 200,
    responseHeader: { statusCode: 200, error: "", errorCode: "", message: "OK" },
    _: [],
  }
  return NextResponse.json(body)
}
