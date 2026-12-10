// Progressive enhancement only: guides remain complete without React or JavaScript.
import { analytics } from "./lib/analytics"
import { initConsent } from "./lib/consent"
import { requestMascotHop } from "./lib/mascot-hop"
import { mountAssistant } from "./assistant/launcher"

initConsent(analytics.setConsent)
analytics.pageView(location.pathname)

// The logo navigates home; the homepage mascot hops when it arrives.
document.querySelector('[data-testid="brand"]')?.addEventListener("click", requestMascotHop)

// Floating study assistant; the chat panel loads on the first click.
mountAssistant()
