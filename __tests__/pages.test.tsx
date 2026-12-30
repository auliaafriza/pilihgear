import { fireEvent, screen } from "@testing-library/react"

import { ComparePage } from "@/features/compare/pages/ComparePage"
import { ArticlePage } from "@/features/guide/pages/ArticlePage"
import { GuidePage } from "@/features/guide/pages/GuidePage"
import { ProductPage } from "@/features/product/pages/ProductPage"
import { CategoryPage } from "@/features/sports/pages/CategoryPage"
import { WishlistPage } from "@/features/wishlist/pages/WishlistPage"

import { renderWithApp } from "./utils"

jest.mock("@/api/apiApp", () => ({ apiApp: { get: jest.fn(() => new Promise(() => undefined)) } }))

beforeEach(() => window.localStorage.clear())

describe("ComparePage", () => {
  it("shows three default rackets and locks the product step", () => {
    renderWithApp(<ComparePage />)
    expect(screen.getAllByRole("button", { name: /^Remove / })).toHaveLength(3)
    expect(screen.getByRole("combobox", { name: /Product name/ })).toBeDisabled()
  })

  it("shows the empty state after removing everything", () => {
    renderWithApp(<ComparePage />)
    screen.getAllByRole("button", { name: /^Remove / }).forEach((button) => fireEvent.click(button))
    expect(screen.getByText("Pick a product to start comparing.")).toBeInTheDocument()
  })

  it("picks sport, then gear type, then product", () => {
    window.localStorage.setItem("pg-compare", "[]")
    renderWithApp(<ComparePage />)
    const sport = screen.getByRole("combobox", { name: /Sport/ })
    const gear = screen.getByRole("combobox", { name: /Gear type/ })
    const product = screen.getByRole("combobox", { name: /Product name/ })
    expect(gear).toBeDisabled()
    expect(product).toBeDisabled()
    fireEvent.change(sport, { target: { value: "badminton" } })
    fireEvent.change(gear, { target: { value: "protector" } })
    fireEvent.change(product, { target: { value: "badminton-knee-guard" } })
    expect(screen.getByRole("heading", { name: "Arena Badminton Knee Guard" })).toBeInTheDocument()
  })

  it("clears the comparison when the sport changes", () => {
    renderWithApp(<ComparePage />)
    fireEvent.change(screen.getByRole("combobox", { name: /Sport/ }), { target: { value: "tennis" } })
    expect(screen.queryByRole("table")).not.toBeInTheDocument()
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
    expect(screen.getByRole("status")).toHaveTextContent("14 products")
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

describe("ArticlePage", () => {
  it("links to its sources", () => {
    renderWithApp(<ArticlePage slug="badminton-rules" />)
    expect(screen.getByRole("link", { name: "Olympics.com: Badminton guide" })).toHaveAttribute("rel", "noopener noreferrer")
  })
})
