/** Site-wide config: contact, support, and (future) ad settings in one place. */

export const SITE_NAME = "Cert900"
export const SITE_URL = "https://cert900.com"
export const CONTACT_EMAIL = "johnathanv16@gmail.com"

/**
 * Where "support this project" points.
 *
 * Ko-fi leads when it is set because its free plan takes 0% of tips, while Buy
 * Me a Coffee takes 5%. (Ko-fi's free plan does charge 5% on shop sales and
 * memberships, so that preference only holds for tips.) Create the page at
 * ko-fi.com, paste the URL, and every donate link switches over on deploy.
 */
export const DONATE = {
  kofi: "",
  bmc: "https://buymeacoffee.com/sorannex",
}

/** The donate link to render. Empty string = hidden everywhere. */
export const DONATE_URL = DONATE.kofi || DONATE.bmc

/**
 * Affiliate config. Every field is inert until set, an empty
 * value renders nothing rather than a broken link.
 *
 * Worth knowing before wiring more of these up:
 * - **CompTIA has no affiliate program at all.** Only partner/reseller
 *   relationships with commitments. And its voucher terms say vouchers "may not
 *   be resold" and that resold vouchers may be voided without refunds, so
 *   reselling discounted vouchers is not an option either.
 * - A $30 book at Amazon's ~3% is about $0.90. The practice-test programs below
 *   pay 10-20% of a ~$100-400 product to the same reader, which is why
 *   `practiceOffer` outranks the book when both are configured.
 */
export const AFFILIATE = {
  /**
   * Amazon Associates. Sign up at affiliate-program.amazon.com, then put the
   * tracking tag here (e.g. "cert900-20"). FTC + Amazon both require the
   * disclosure that ships in the footer and beside each link.
   */
  amazonTag: "",
  /**
   * MeasureUp (approved 2026-12-10): practice tests for CompTIA and Microsoft
   * (Microsoft's official ones). In-house program, tiered 10% / 15% / 20% by
   * lifetime volume, $50 payout floor requested between the 1st and 10th with
   * an invoice. Links come from My Affiliate > Referral Url; the `#u276`
   * fragment carries the account, so keep it. Per exam where MeasureUp has a
   * product page; the A+ cores have none yet, so they use the CompTIA page.
   */
  measureUp: {
    "220-1201": "https://www.measureup.com/comptia/comptia-practice-tests.html#u276",
    "220-1202": "https://www.measureup.com/comptia/comptia-practice-tests.html#u276",
    "n10-009": "https://www.measureup.com/comptia-network-n10-009-practice-test.html#u276",
    "sy0-701": "https://www.measureup.com/sy0-701-comptia-security-practice-test.html#u276",
    "az-900": "https://www.measureup.com/microsoft-practice-test-az-900-microsoft-azure-fundamentals.html#u276",
    "az-104": "https://www.measureup.com/microsoft-practice-test-az-104-microsoft-azure-administrator.html#u276",
    "sc-900": "https://www.measureup.com/microsoft-practice-test-sc-900-microsoft-security-compliance-and-identity-fundamentals.html#u276",
  } as Record<string, string>,
  /**
   * Tutorials Dojo (approved 2026-12-10): AWS practice exams, 10%, 7-day
   * cookie, PayPal payouts from $30. Links are the course path plus
   * `/ref/392954` (Billing account > Affiliate > Profile > Referral URL
   * generator).
   */
  tutorialsDojo: {
    "clf-c02": "https://portal.tutorialsdojo.com/courses/aws-certified-cloud-practitioner-practice-exams/ref/392954",
    "aif-c01": "https://portal.tutorialsdojo.com/courses/aws-certified-ai-practitioner-aif-c01-practice-exams/ref/392954",
    "saa-c03": "https://portal.tutorialsdojo.com/courses/aws-certified-solutions-architect-associate-practice-exams/ref/392954",
  } as Record<string, string>,
  /**
   * Pearson Education (InformIT) through Rakuten Advertising (approved
   * 2026-12-10, 8%, 60-day cookie): Cisco Press and Pearson IT Certification
   * Official Cert Guides, as a book recommendation. Deep links come from
   * Rakuten > Links > Deep Links. From 2026-12-10 every InformIT deep link
   * looped at memberservices.informit.com/Partner/; Pearson fixed its gateway
   * and the CCNA link reached the product page again on 2026-12-16. Retest a
   * link here before adding it, since a loop sends readers to an error page.
   */
  pearson: {
    "ccna-200-301": "https://click.linksynergy.com/deeplink?id=/fN2bKtwIAc&mid=24808&murl=https%3A%2F%2Fwww.informit.com%2Fstore%2Fccna-200-301-official-cert-guide-library-9780138221393",
  } as Record<string, string>,
}

/**
 * Grow by Mediavine, on the 16 static guide pages plus a pathname-gated tag
 * on the homepage.
 *
 * Grow serves no ads. It is the prerequisite for Journey by Mediavine (the one
 * ad network reachable at this traffic level -- 1,000 sessions/month): their
 * rule is the Grow script running on the site for 30 days before you may
 * apply. Setting a site id here starts that clock; whether to actually apply
 * is a separate decision (privacy-policy rewrite, public messaging) recorded
 * in the plan and AGENTS.md.
 *
 * tools/prerender.tsx emits both tags: unconditional in the guide pages'
 * static HTML, and a hostname+pathname==="/"-gated copy in dist/index.html
 * (Grow's install verification fetches the domain root, so "/" has to carry
 * it). The gate means a cold load of any other app route never runs Grow;
 * because it survives client-side navigation off the landing, index.css hides
 * its widget under html.spa, so it is never VISIBLE anywhere in the app.
 *
 * Get the id from grow.me: create a site, choose manual install, and the
 * snippet's data-grow-initializer contains it.
 */
export const GROW = {
  // Paused by the owner on 2026-10-21 during AdSense ownership readiness.
  // Keep this empty until any future integration and consent are reviewed.
  // The previous public site ID remains available in Git history.
  siteId: "",
}

/**
 * Mobile-app promo config. While both URLs are empty the AppPromo component
 * renders a "coming soon" line; once the apps clear review, paste the store
 * URLs here and deploy -- the promo flips to real download links with no other
 * change (the same inert-until-set pattern as AFFILIATE above).
 */
export const APP = {
  /** e.g. "https://apps.apple.com/app/id6792990489" once approved. */
  iosUrl: "",
  /** e.g. "https://play.google.com/store/apps/details?id=com.cert900.app" once live. */
  androidUrl: "",
}
