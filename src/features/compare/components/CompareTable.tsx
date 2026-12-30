"use client"

import { useMemo } from "react"
import { useTranslation } from "react-i18next"
import { createColumnHelper, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table"
import type { RankedProduct } from "@/lib/types"

interface SpecRow {
  key: string
  values: Record<string, string>
}

const columnHelper = createColumnHelper<SpecRow>()

export function CompareTable({ products }: Readonly<{ products: RankedProduct[] }>) {
  const { t } = useTranslation()

  const rows = useMemo<SpecRow[]>(() => {
    const keys = [...new Set(products.flatMap((p) => Object.keys(p.specs)))]
    const specRows = keys.map((key) => ({
      key,
      values: Object.fromEntries(products.map((p) => [p.id, p.specs[key] ?? "–"])),
    }))
    return [
      ...specRows,
      { key: "level", values: Object.fromEntries(products.map((p) => [p.id, t(`level.${p.level}`)])) },
    ]
  }, [products, t])

  const columns = useMemo(
    () => [
      columnHelper.accessor("key", {
        header: () => t("spec.specification"),
        cell: (info) => t(`spec.${info.getValue()}`),
      }),
      ...products.map((product) =>
        columnHelper.accessor((row) => row.values[product.id], {
          id: product.id,
          header: () => `${product.brand} ${product.model}`,
        }),
      ),
    ],
    [products, t],
  )

  const table = useReactTable({ data: rows, columns, getCoreRowModel: getCoreRowModel() })

  return (
    <table className="w-full table-fixed border-collapse break-words text-[11px] sm:text-sm">
      <thead>
        {table.getHeaderGroups().map((group) => (
          <tr key={group.id} className="border-b border-line bg-brand-soft">
            {group.headers.map((header) => (
              <th key={header.id} scope="col" className="p-1.5 text-left align-top font-bold sm:p-3">
                {flexRender(header.column.columnDef.header, header.getContext())}
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody>
        {table.getRowModel().rows.map((row) => (
          <tr key={row.id} className="border-b border-line">
            {row.getVisibleCells().map((cell, index) =>
              index === 0 ? (
                <th key={cell.id} scope="row" className="p-1.5 text-left font-semibold text-muted sm:p-3">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </th>
              ) : (
                <td key={cell.id} className="p-1.5 sm:p-3">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
