import { afterEach, describe, expect, it } from "vitest"
import { renderToStaticMarkup } from "react-dom/server"
import { Mascot } from "./Mascot"
import { consumeMascotHop, requestMascotHop } from "@/lib/mascot-hop"

describe("header mascot", () => {
  it("renders as decoration that assistive tech skips", () => {
    const html = renderToStaticMarkup(<Mascot />)
    expect(html).toContain('aria-hidden="true"')
    expect(html).toContain('data-testid="mascot"')
    expect(html).not.toMatch(/tabindex|<button|<a /)
  })

  it("starts at rest, without the hop class", () => {
    expect(renderToStaticMarkup(<Mascot hopOnArrival />)).not.toContain("mascot-hop")
  })
})

describe("mascot hop flag", () => {
  const original = globalThis.sessionStorage
  afterEach(() => {
    Object.defineProperty(globalThis, "sessionStorage", { value: original, configurable: true })
  })

  it("is consumed exactly once", () => {
    const store = new Map<string, string>()
    Object.defineProperty(globalThis, "sessionStorage", {
      configurable: true,
      value: {
        getItem: (k: string) => store.get(k) ?? null,
        setItem: (k: string, v: string) => void store.set(k, v),
        removeItem: (k: string) => void store.delete(k),
      },
    })
    expect(consumeMascotHop()).toBe(false)
    requestMascotHop()
    expect(consumeMascotHop()).toBe(true)
    expect(consumeMascotHop()).toBe(false)
  })

  it("never throws when storage is blocked", () => {
    Object.defineProperty(globalThis, "sessionStorage", {
      configurable: true,
      get() {
        throw new Error("blocked")
      },
    })
    expect(() => requestMascotHop()).not.toThrow()
    expect(consumeMascotHop()).toBe(false)
  })
})
