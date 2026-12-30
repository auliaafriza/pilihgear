import { fireEvent, screen } from "@testing-library/react"

import { ComparePage } from "@/features/compare/pages/ComparePage"
import { GuidePage } from "@/features/guide/pages/GuidePage"
import { ProductPage } from "@/features/product/pages/ProductPage"
import { CategoryPage } from "@/features/sports/pages/CategoryPage"
import { WishlistPage } from "@/features/wishlist/pages/WishlistPage"

import { renderWithApp } from "./utils"

jest.mock("@/api/apiApp", () => ({ apiApp: { get: jest.fn(() => new Promise(() => undefined)) } }))

beforeEach(() => window.localStorage.clear())

describe("ComparePage", () => {
  it("shows three default rackets and hides the add control", () => {
    renderWithApp(<ComparePage />)
    expect(screen.getAllByRole("button", { name: /^Remove / })).toHaveLength(3)
    expect(screen.queryByRole("combobox")).not.toBeInTheDocument()
  })

  it("shows the empty state after removing everything", () => {
    renderWithApp(<ComparePage />)
    screen.getAllByRole("button", { name: /^Remove / }).forEach((button) => fireEvent.click(button))
    expect(screen.getByText("Pick a product to start comparing.")).toBeInTheDocument()
  })

  it("ignores corrupted storage", () => {
    window.localStorage.setItem("pg-compare", "{oops")
    renderWithApp(<ComparePage />)
    expect(screen.getByRole("table")).toBeInTheDocument()
  })
})

describe("CategoryPage", () => {
  it("filters by gear type", () => {
    renderWithApp(<CategoryPage slug="padel" />)
    expect(screen.getByRole("status")).toHaveTextContent("9 products")
    fireEvent.click(screen.getByRole("button", { name: "Balls" }))
    expect(screen.getByRole("status")).toHaveTextContent("1 product")
  })

  it("shows an empty message when the price filter excludes all", () => {
    renderWithApp(<CategoryPage slug="padel" />)
    fireEvent.change(screen.getByRole("slider"), { target: { value: "0" } })
    expect(screen.getByText("No products match these filters.")).toBeInTheDocument()
  })

  it("shows coming soon for a category without data", () => {
    renderWithApp(<CategoryPage slug="gym" />)
    expect(screen.getByText("Coming soon")).toBeInTheDocument()
  })
})

describe("ProductPage", () => {
  it("renders the product with non-affiliate marketplace searches", () => {
    renderWithApp(<ProductPage id="voltra-x24" />)
    expect(screen.getByRole("heading", { name: "Voltra X24 Power" })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: /Search on Blibli/ })).not.toHaveAttribute(
      "rel",
      expect.stringContaining("sponsored"),
    )
  })

  it("handles an unknown product", () => {
    renderWithApp(<ProductPage id="nope" />)
    expect(screen.getByText("Product not found")).toBeInTheDocument()
  })
})

describe("WishlistPage", () => {
  it("is empty by default", () => {
    renderWithApp(<WishlistPage />)
    expect(screen.getByText("Nothing saved yet.")).toBeInTheDocument()
  })

  it("lists saved products", () => {
    window.localStorage.setItem("pg-wishlist", JSON.stringify(["laju-daily"]))
    renderWithApp(<WishlistPage />)
    expect(screen.getByRole("heading", { name: "Laju Daily 3" })).toBeInTheDocument()
  })
})

describe("GuidePage", () => {
  it("searches articles and shows the empty state", () => {
    renderWithApp(<GuidePage />)
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "tension" } })
    expect(screen.getByText("String Tension: Power or Control")).toBeInTheDocument()
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "zzz" } })
    expect(screen.getByText("No articles found.")).toBeInTheDocument()
  })
})
