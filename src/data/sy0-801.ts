// SY0-801 Security+ (V8) bank -- hand-maintained (authored via the content pipeline).
// Not registered in src/data/index.ts yet: a pilot set awaiting owner review.
// Video map: Professor Messer SY0-801 course, still being released (21 videos,
// objectives 1.1-2.3, as of 2026-12-14). Objectives: CompTIA SY0-801 exam
// objectives v2.0, used as an authoring blueprint only (never reproduced).
import type { ExamDef } from "./types"

export const exam: ExamDef = {
 "id": "sy0-801",
 "vendor": "comptia",
 "scale": {
  "max": 900,
  "pass": 750
 },
 "cert": "CompTIA",
 "name": "Security+",
 "code": "SY0-801",
 "blurb": "Security concepts, threats and attacks, architecture, operations, and program management, including the AI-related risks added in V8.",
 "domains": {
  "1": "General Security Concepts",
  "2": "Threats, Vulnerabilities & Attacks",
  "3": "Security Architecture",
  "4": "Security Operations",
  "5": "Program Management & Oversight"
 },
 "examSplit": {
  "1": 0.16,
  "2": 0.24,
  "3": 0.19,
  "4": 0.27,
  "5": 0.14
 },
 "examMC": 60,
 "examPBQ": 4,
 "examMinutes": 90,
 "videos": {
  "defense-in-depth": {
   "n": "Defense in Depth",
   "u": "https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/defense-in-depth-sy0-801/",
   "d": 1
  },
  "the-cia-triad": {
   "n": "The CIA Triad",
   "u": "https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/the-cia-triad-sy0-801/",
   "d": 1
  },
  "authentication-authorization-and-accounting": {
   "n": "Authentication, Authorization, and Accounting",
   "u": "https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/authentication-authorization-and-accounting-sy0-801/",
   "d": 1
  },
  "non-repudiation": {
   "n": "Non-repudiation",
   "u": "https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/non-repudiation-sy0-801/",
   "d": 1
  },
  "zero-trust": {
   "n": "Zero Trust",
   "u": "https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/zero-trust-sy0-801/",
   "d": 1
  },
  "security-controls": {
   "n": "Security Controls",
   "u": "https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/security-controls-sy0-801/",
   "d": 1
  },
  "change-management": {
   "n": "Change Management",
   "u": "https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/change-management-sy0-801/",
   "d": 1
  },
  "technical-change-management": {
   "n": "Technical Change Management",
   "u": "https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/technical-change-management-sy0-801/",
   "d": 1
  },
  "public-key-infrastructure": {
   "n": "Public Key Infrastructure",
   "u": "https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/public-key-infrastructure-sy0-801/",
   "d": 1
  },
  "certificates": {
   "n": "Certificates",
   "u": "https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/certificates-sy0-801/",
   "d": 1
  },
  "encrypting-data": {
   "n": "Encrypting Data",
   "u": "https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/encrypting-data-sy0-801/",
   "d": 1
  },
  "key-exchange": {
   "n": "Key Exchange",
   "u": "https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/key-exchange-sy0-801/",
   "d": 1
  },
  "hashing-and-digital-signatures": {
   "n": "Hashing and Digital Signatures",
   "u": "https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/hashing-and-digital-signatures-sy0-801/",
   "d": 1
  },
  "obfuscation": {
   "n": "Obfuscation",
   "u": "https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/obfuscation-sy0-801/",
   "d": 1
  },
  "threat-intelligence": {
   "n": "Threat Intelligence",
   "u": "https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/threat-intelligence-sy0-801/",
   "d": 2
  },
  "analyzing-vulnerabilities": {
   "n": "Analyzing Vulnerabilities",
   "u": "https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/analyzing-vulnerabilities-sy0-801/",
   "d": 2
  },
  "threat-actors": {
   "n": "Threat Actors",
   "u": "https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/threat-actors-sy0-801/",
   "d": 2
  },
  "advanced-persistent-threats": {
   "n": "Advanced Persistent Threats",
   "u": "https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/advanced-persistent-threats-sy0-801/",
   "d": 2
  },
  "message-threat-vectors": {
   "n": "Message Threat Vectors",
   "u": "https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/message-threat-vectors-sy0-801/",
   "d": 2
  },
  "image-threat-vectors": {
   "n": "Image Threat Vectors",
   "u": "https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/image-threat-vectors-sy0-801/",
   "d": 2
  },
  "attachment-threat-vectors": {
   "n": "Attachment Threat Vectors",
   "u": "https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/attachment-threat-vectors-sy0-801/",
   "d": 2
  }
 },
 "questions": [
  {
   "id": 1,
   "t": "defense-in-depth",
   "x": "A company protects its customer database with a perimeter firewall, network segmentation, host-based firewalls on the database servers, encryption at rest, and role-based access to individual tables. If an attacker gets past the perimeter firewall, the other measures still stand between the attacker and the data. Which security concept does this design apply?",
   "o": [
    "Security through obscurity",
    "Defense in depth",
    "Least privilege",
    "Non-repudiation"
   ],
   "a": 1,
   "e": "Defense in depth layers several independent controls, so bypassing one of them does not expose the asset. The role-based table access applies least privilege, but that is only one of the layers; the design as a whole stacks controls so no single failure is enough.",
   "d": 1
  },
  {
   "id": 2,
   "t": "security-controls",
   "x": "A legacy controller on a factory floor cannot be patched because its vendor no longer supports it. Until it is replaced, the security team places it on its own VLAN and allows traffic only from one management workstation. Which control type does this isolation represent?",
   "o": [
    "Compensating",
    "Directive",
    "Corrective",
    "Deterrent"
   ],
   "a": 0,
   "e": "A compensating control is an alternative measure used when the expected control, here a patch, cannot be applied; isolating the controller reduces the risk the missing patch leaves. Corrective controls restore systems after an incident, and nothing has happened yet in this scenario.",
   "d": 1
  },
  {
   "id": 3,
   "t": "authentication-authorization-and-accounting",
   "x": "After users sign in to the company VPN, the VPN concentrator sends each session's start time, duration, and amount of data transferred to a central logging server. Which part of the AAA framework do these records support?",
   "o": [
    "Authentication",
    "Accounting",
    "Attestation",
    "Authorization"
   ],
   "a": 1,
   "e": "Accounting records what authenticated users did, such as session times and data volumes, for auditing, reporting, and billing. Authorization decides what a user is allowed to reach after signing in; it grants or denies access but does not record usage.",
   "d": 1
  },
  {
   "id": 4,
   "t": "zero-trust",
   "x": "A company adopts Zero Trust principles. An employee whose laptop is already connected to the office network opens the internal finance application. How should the application handle this request?",
   "o": [
    "Verify the user and the device before granting this request",
    "Allow it, because the request comes from inside the network",
    "Allow it, because the laptop is a company-managed device",
    "Deny it until a firewall rule lists the laptop's IP address"
   ],
   "a": 0,
   "e": "Zero Trust removes trust based on network location: every request is evaluated on identity, device health, and context, even when it starts inside the office. Trusting a request because it comes from the internal network is the perimeter model that Zero Trust replaces.",
   "d": 1
  },
  {
   "id": 5,
   "t": "change-management",
   "x": "During an approved maintenance window, a team upgrades a web application. A minor defect appears after deployment, but the previous version cannot be restored because the database schema has already been migrated. The team fixes the defect with a small follow-up release instead. Which change management approach did the team use?",
   "o": [
    "Backout plan",
    "Standard operating procedure",
    "Impact analysis",
    "Fail forward"
   ],
   "a": 3,
   "e": "Failing forward resolves a problem introduced by a change by moving ahead with a fix rather than returning to the old state. A backout plan restores the previous version, which the schema migration ruled out in this case.",
   "d": 1
  },
  {
   "id": 6,
   "t": "change-management",
   "x": "Before approving a firewall rule change, the change advisory board asks which business units depend on the affected traffic and what would happen to them if the change caused an outage. Which part of the change process answers these questions?",
   "o": [
    "Maintenance window",
    "Version control",
    "Backout planning",
    "Impact analysis"
   ],
   "a": 3,
   "e": "Impact analysis identifies who and what a change affects and what happens if it fails, and the board uses it to approve or reject the request. Backout planning describes how to undo the change; it does not identify who depends on the affected service.",
   "d": 1
  },
  {
   "id": 7,
   "t": "technical-change-management",
   "x": "An administrator schedules a patch for a directory server. The change record lists three application servers that rely on the directory server for user sign-in and must be tested after the patch is applied. Which technical consideration does this part of the record address?",
   "o": [
    "Allow lists",
    "Legacy applications",
    "Dependencies",
    "Restricted activities"
   ],
   "a": 2,
   "e": "Dependencies are the services and systems that rely on the one being changed, so they may need restarts or testing of their own. Legacy applications are older software that may not support a change, and nothing here suggests the application servers are unsupported.",
   "d": 1
  },
  {
   "id": 8,
   "t": "public-key-infrastructure",
   "x": "A company requires that copies of the keys needed to decrypt its encrypted business records be held by a trusted third party, so the records can still be recovered if an employee leaves or loses a key. Which practice is this?",
   "o": [
    "Key exchange",
    "Key stretching",
    "Key escrow",
    "Certificate pinning"
   ],
   "a": 2,
   "e": "Key escrow stores copies of keys with a trusted party so encrypted data can be recovered when the original key holder is unavailable. Key stretching strengthens weak secrets such as passwords by running them through many rounds of hashing; it does not make a key recoverable.",
   "d": 1
  },
  {
   "id": 9,
   "t": "certificates",
   "x": "A browser needs to confirm that a web server's certificate has not been revoked. It wants the status of that one certificate in real time instead of downloading the certificate authority's full list of revoked certificates. Which method does it use?",
   "o": [
    "Online Certificate Status Protocol",
    "Certificate revocation list",
    "Certificate transparency log",
    "Certificate pinning"
   ],
   "a": 0,
   "e": "OCSP lets a client ask a responder for the status of a single certificate when it needs it. A certificate revocation list is the full list of revoked serial numbers that the client must download and search, which is what the browser wants to avoid here.",
   "d": 1
  },
  {
   "id": 10,
   "t": "certificates",
   "x": "A company runs www.example.com, shop.example.com, and mail.example.com, and it plans to add more subdomains next year. It wants one certificate that covers all of them, including the ones it adds later. Which type of certificate should it request?",
   "o": [
    "Self-signed",
    "Root",
    "Wildcard",
    "Code signing"
   ],
   "a": 2,
   "e": "A wildcard certificate for *.example.com covers any first-level subdomain, including ones created after it is issued. A self-signed certificate is not issued by a trusted certificate authority, so visitors' browsers would show warnings.",
   "d": 1
  },
  {
   "id": 11,
   "t": "encrypting-data",
   "x": "A hospital wants each patient's row in its patient database encrypted with a separate key, so that a flaw exposing one row does not expose any other patient's data. Which level of encryption meets this requirement?",
   "o": [
    "Full disk",
    "Database",
    "Record",
    "Volume"
   ],
   "a": 2,
   "e": "Record-level encryption protects individual rows, each with its own key, so exposing one does not expose the others. Database-level encryption protects the whole database with a shared key, so a flaw that reaches the decrypted data can expose every patient at once.",
   "d": 1
  },
  {
   "id": 12,
   "t": "hashing-and-digital-signatures",
   "x": "Two users chose the same password. An attacker who steals the password database finds that the stored hashes for the two accounts are different. What most likely explains the difference?",
   "o": [
    "The database used a different hash algorithm for each user",
    "Each password was encrypted with the user's public key",
    "Key escrow assigned each account its own recovery key",
    "A unique salt was added to each password before hashing"
   ],
   "a": 3,
   "e": "A salt is random data added to each password before it is hashed, so identical passwords produce different hashes and precomputed rainbow tables stop working. Passwords are hashed rather than encrypted with public keys, because the system only needs to compare hashes, never to recover the original password.",
   "d": 1
  },
  {
   "id": 13,
   "t": "threat-intelligence",
   "x": "A security team subscribes to an automated service that delivers lists of known malicious IP addresses, domains, and file hashes, which its firewall and SIEM import several times a day. What is this service?",
   "o": [
    "A vulnerability scan",
    "A threat feed",
    "A penetration test",
    "A CVSS score"
   ],
   "a": 1,
   "e": "A threat feed is a continuously updated stream of indicators, such as malicious IP addresses, domains, and file hashes, that security tools can ingest automatically. A vulnerability scan looks for weaknesses in your own systems; it does not supply information about outside attackers.",
   "d": 2
  },
  {
   "id": 14,
   "t": "analyzing-vulnerabilities",
   "x": "A vulnerability report lists CVE-2026-1234 with a CVSS base score of 9.8. What does the 9.8 tell the security team?",
   "o": [
    "The probability that the flaw is exploited this year",
    "How many of the company's systems are affected by it",
    "The severity of the vulnerability on a 0 to 10 scale",
    "The year in which the flaw was first publicly reported"
   ],
   "a": 2,
   "e": "The Common Vulnerability Scoring System rates a vulnerability's severity from 0 to 10, based on factors such as how it can be exploited and what it affects; 9.8 is critical. Neither the CVE identifier nor the base score says how many of your own systems are affected; you learn that from your inventory and scans.",
   "d": 2
  },
  {
   "id": 15,
   "t": "analyzing-vulnerabilities",
   "x": "A team has time to fix one of two vulnerabilities this week, and both have the same CVSS base score. One is on an internet-facing web server with a public exploit available. The other is on an isolated lab server with no known exploit. Which should the team fix first?",
   "o": [
    "The lab server, because isolated systems receive fewer routine security checks",
    "The lab server, because a flaw with no known exploit could be an unpatched zero-day",
    "Either one, because the CVSS base score already reflects each system's exposure",
    "The web server, because exposure and a public exploit make an attack more likely"
   ],
   "a": 3,
   "e": "Prioritization weighs the likelihood of exploitation and the impact, not only the base score, and an exposed system with a working public exploit is far more likely to be attacked. The base score describes the flaw in general; it does not reflect how exposed each of your systems is.",
   "d": 2
  },
  {
   "id": 16,
   "t": "threat-actors",
   "x": "An attacker with little technical knowledge downloads a ready-made exploit kit and runs it against a list of websites, mainly to see what happens. Which threat actor and motivation best fit this attacker?",
   "o": [
    "Unskilled attacker motivated by curiosity",
    "State-sponsored actor motivated by espionage",
    "Organized crime motivated by financial gain",
    "Hacktivist motivated by ideology"
   ],
   "a": 0,
   "e": "An unskilled attacker relies on tools that others built and has few resources, and general curiosity is one of the motivations CompTIA lists. A hacktivist picks targets to advance a cause, and nothing here points to a cause or a deliberately chosen target.",
   "d": 2
  },
  {
   "id": 17,
   "t": "threat-actors",
   "x": "Shortly before leaving for a job at a competitor, an employee copies the company's customer list to a personal cloud storage account. Which threat actor carried out this act?",
   "o": [
    "Accidental threat actor",
    "Hacktivist",
    "Competitor",
    "Insider"
   ],
   "a": 3,
   "e": "An insider is someone with legitimate access who misuses it, as this employee did with data they were trusted to handle. The competitor may benefit from the list, but the employee took it, and the copy was deliberate, so this is not an accidental threat actor.",
   "d": 2
  },
  {
   "id": 18,
   "t": "advanced-persistent-threats",
   "x": "Investigators find that an attacker has had quiet access to a defense contractor's network for 14 months, moving slowly between systems and copying design documents a few at a time. Which term best describes this threat?",
   "o": [
    "Advanced persistent threat",
    "Unskilled attacker",
    "Watering hole attack",
    "Ransomware outbreak"
   ],
   "a": 0,
   "e": "An advanced persistent threat is a well-resourced attacker, often state-sponsored, that keeps long-term, hidden access to a target in order to steal information. Ransomware is loud by design, because it needs the victim to notice the attack and pay.",
   "d": 2
  },
  {
   "id": 19,
   "t": "message-threat-vectors",
   "x": "Employees receive text messages that appear to come from the IT help desk. Each message asks the employee to confirm their password on a linked page before their account is locked. Which threat vector category does this attack use?",
   "o": [
    "Image-based",
    "Attachment-based",
    "Message-based",
    "Network-based"
   ],
   "a": 2,
   "e": "Text messages are a message-based vector, and phishing sent this way is often called smishing. The attack relies only on the message text and a link; no image or attached file is involved.",
   "d": 2
  },
  {
   "id": 20,
   "t": "image-threat-vectors",
   "x": "Someone places stickers with QR codes over the official codes on a city's parking meters. Drivers who scan them reach a convincing payment page that collects their card details. Which threat vector does this attack use?",
   "o": [
    "Image-based",
    "Network-based",
    "Signal-based",
    "Attachment-based"
   ],
   "a": 0,
   "e": "QR codes are an image-based vector: the malicious link is hidden in an image that people cannot read before they scan it, an attack often called quishing. Signal-based vectors such as NFC and Bluetooth rely on radio communication, and scanning a printed code involves none.",
   "d": 2
  },
  {
   "id": 21,
   "t": "image-threat-vectors",
   "x": "A user visits a website that shows what looks like a CAPTCHA check. To prove they are human, the page tells them to press Windows+R, paste text it has already copied to the clipboard, and press Enter. What is the most likely purpose of this page?",
   "o": [
    "To capture the password the user types for the site",
    "To confirm that the visitor is not an automated bot",
    "To check that the browser accepts the site's cookies",
    "To get the user to run an attacker's command on their computer"
   ],
   "a": 3,
   "e": "Fake CAPTCHA pages borrow the look of a familiar check to persuade users to paste and run a command, which then installs malware with the user's own privileges. A real CAPTCHA never asks the user to run anything on their computer.",
   "d": 2
  },
  {
   "id": 22,
   "t": "attachment-threat-vectors",
   "x": "An accounts payable clerk receives an email with an invoice attached as a Word document. When opened, the document asks the clerk to select Enable Content to display the invoice correctly. What is the most likely risk?",
   "o": [
    "Embedded macros that run code once they are allowed",
    "A tracking image that reports when the file is opened",
    "Hidden text that changes the invoice's bank details",
    "A hidden link that leads to a fake sign-in page"
   ],
   "a": 0,
   "e": "Enable Content turns on macros, and attackers embed macros in documents so their code runs as soon as the user allows it, often to download malware. Microsoft Office blocks macros in files downloaded from the internet by default for this reason.",
   "d": 2
  }
 ],
 "pbqs": []
}
