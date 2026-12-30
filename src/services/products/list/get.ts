import { useQuery } from "@tanstack/react-query"
import { apiApp } from "@/api/apiApp"
import { PRODUCTS } from "@/lib/data/products"
import type { ApiResponse } from "@/lib/interfaces/api"
import type { Product } from "@/lib/types"
import { rankProducts } from "@/lib/utils/ranking"
import { queryKeys } from "@/services/query-keys"

const seed: ApiResponse<Product[]> = {
  data: PRODUCTS,
  statusCode: 200,
  responseHeader: { statusCode: 200, error: "", errorCode: "", message: "" },
  _: [],
}

export const useGetProducts = () =>
  useQuery({
    queryKey: [queryKeys.product_list],
    queryFn: () => apiApp.get<never, ApiResponse<Product[]>>("/products"),
    initialData: seed,
    staleTime: 5 * 60 * 1000,
    select: (response) => rankProducts(response.data ?? []),
  })
