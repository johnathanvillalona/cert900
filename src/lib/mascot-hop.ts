/**
 * One-shot "hop on arrival" flag for the header mascot. Clicking the logo
 * anywhere except the homepage navigates home, so the mascot that was clicked
 * disappears before it can hop. The click sets this flag and the homepage
 * mascot consumes it on mount. Kept free of React so the static guide pages'
 * tiny client script can use it too.
 */
const KEY = "cert900:mascot-hop"

export function requestMascotHop(): void {
  try {
    sessionStorage.setItem(KEY, "1")
  } catch {
    // Storage blocked (private mode, disabled site data): the hop is cosmetic.
  }
}

export function consumeMascotHop(): boolean {
  try {
    if (sessionStorage.getItem(KEY) !== "1") return false
    sessionStorage.removeItem(KEY)
    return true
  } catch {
    return false
  }
}
