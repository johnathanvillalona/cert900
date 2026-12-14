# SY0-801 pilot questions for review

22 original questions written against CompTIA's SY0-801 objectives, each linked to the Professor Messer SY0-801 video for its topic. Options appear in stored order; the site shuffles them for every session.

How they were checked: every question passed the site's content rules (four options, no answer that stands out by length or wording, no near-copy of an SY0-701 question). An independent reviewer then answered all 22 without the answer keys and agreed with every key. Ten were revised after that review, to fix one technical error and remove answers that were too easy to spot.

The set covers objectives 1.1 to 2.3, the only ones with Professor Messer SY0-801 videos so far. The bank is not on cert900.com.

## Domain 1: General Security Concepts

### 1. Objective 1.1: Defense in Depth

A company protects its customer database with a perimeter firewall, network segmentation, host-based firewalls on the database servers, encryption at rest, and role-based access to individual tables. If an attacker gets past the perimeter firewall, the other measures still stand between the attacker and the data. Which security concept does this design apply?

- A. Security through obscurity
- B. Defense in depth **(correct)**
- C. Least privilege
- D. Non-repudiation

**Explanation:** Defense in depth layers several independent controls, so bypassing one of them does not expose the asset. The role-based table access applies least privilege, but that is only one of the layers; the design as a whole stacks controls so no single failure is enough.

Video: [Defense in Depth](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/defense-in-depth-sy0-801/)

### 2. Objective 1.1: Security Controls

A legacy controller on a factory floor cannot be patched because its vendor no longer supports it. Until it is replaced, the security team places it on its own VLAN and allows traffic only from one management workstation. Which control type does this isolation represent?

- A. Compensating **(correct)**
- B. Directive
- C. Corrective
- D. Deterrent

**Explanation:** A compensating control is an alternative measure used when the expected control, here a patch, cannot be applied; isolating the controller reduces the risk the missing patch leaves. Corrective controls restore systems after an incident, and nothing has happened yet in this scenario.

Video: [Security Controls](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/security-controls-sy0-801/)

### 3. Objective 1.1: Authentication, Authorization, and Accounting

After users sign in to the company VPN, the VPN concentrator sends each session's start time, duration, and amount of data transferred to a central logging server. Which part of the AAA framework do these records support?

- A. Authentication
- B. Accounting **(correct)**
- C. Attestation
- D. Authorization

**Explanation:** Accounting records what authenticated users did, such as session times and data volumes, for auditing, reporting, and billing. Authorization decides what a user is allowed to reach after signing in; it grants or denies access but does not record usage.

Video: [Authentication, Authorization, and Accounting](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/authentication-authorization-and-accounting-sy0-801/)

### 4. Objective 1.1: Zero Trust

A company adopts Zero Trust principles. An employee whose laptop is already connected to the office network opens the internal finance application. How should the application handle this request?

- A. Verify the user and the device before granting this request **(correct)**
- B. Allow it, because the request comes from inside the network
- C. Allow it, because the laptop is a company-managed device
- D. Deny it until a firewall rule lists the laptop's IP address

**Explanation:** Zero Trust removes trust based on network location: every request is evaluated on identity, device health, and context, even when it starts inside the office. Trusting a request because it comes from the internal network is the perimeter model that Zero Trust replaces.

Video: [Zero Trust](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/zero-trust-sy0-801/)

### 5. Objective 1.2: Change Management

During an approved maintenance window, a team upgrades a web application. A minor defect appears after deployment, but the previous version cannot be restored because the database schema has already been migrated. The team fixes the defect with a small follow-up release instead. Which change management approach did the team use?

- A. Backout plan
- B. Standard operating procedure
- C. Impact analysis
- D. Fail forward **(correct)**

**Explanation:** Failing forward resolves a problem introduced by a change by moving ahead with a fix rather than returning to the old state. A backout plan restores the previous version, which the schema migration ruled out in this case.

Video: [Change Management](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/change-management-sy0-801/)

### 6. Objective 1.2: Change Management

Before approving a firewall rule change, the change advisory board asks which business units depend on the affected traffic and what would happen to them if the change caused an outage. Which part of the change process answers these questions?

- A. Maintenance window
- B. Version control
- C. Backout planning
- D. Impact analysis **(correct)**

**Explanation:** Impact analysis identifies who and what a change affects and what happens if it fails, and the board uses it to approve or reject the request. Backout planning describes how to undo the change; it does not identify who depends on the affected service.

Video: [Change Management](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/change-management-sy0-801/)

### 7. Objective 1.2: Technical Change Management

An administrator schedules a patch for a directory server. The change record lists three application servers that rely on the directory server for user sign-in and must be tested after the patch is applied. Which technical consideration does this part of the record address?

- A. Allow lists
- B. Legacy applications
- C. Dependencies **(correct)**
- D. Restricted activities

**Explanation:** Dependencies are the services and systems that rely on the one being changed, so they may need restarts or testing of their own. Legacy applications are older software that may not support a change, and nothing here suggests the application servers are unsupported.

Video: [Technical Change Management](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/technical-change-management-sy0-801/)

### 8. Objective 1.3: Public Key Infrastructure

A company requires that copies of the keys needed to decrypt its encrypted business records be held by a trusted third party, so the records can still be recovered if an employee leaves or loses a key. Which practice is this?

- A. Key exchange
- B. Key stretching
- C. Key escrow **(correct)**
- D. Certificate pinning

**Explanation:** Key escrow stores copies of keys with a trusted party so encrypted data can be recovered when the original key holder is unavailable. Key stretching strengthens weak secrets such as passwords by running them through many rounds of hashing; it does not make a key recoverable.

Video: [Public Key Infrastructure](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/public-key-infrastructure-sy0-801/)

### 9. Objective 1.3: Certificates

A browser needs to confirm that a web server's certificate has not been revoked. It wants the status of that one certificate in real time instead of downloading the certificate authority's full list of revoked certificates. Which method does it use?

- A. Online Certificate Status Protocol **(correct)**
- B. Certificate revocation list
- C. Certificate transparency log
- D. Certificate pinning

**Explanation:** OCSP lets a client ask a responder for the status of a single certificate when it needs it. A certificate revocation list is the full list of revoked serial numbers that the client must download and search, which is what the browser wants to avoid here.

Video: [Certificates](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/certificates-sy0-801/)

### 10. Objective 1.3: Certificates

A company runs www.example.com, shop.example.com, and mail.example.com, and it plans to add more subdomains next year. It wants one certificate that covers all of them, including the ones it adds later. Which type of certificate should it request?

- A. Self-signed
- B. Root
- C. Wildcard **(correct)**
- D. Code signing

**Explanation:** A wildcard certificate for *.example.com covers any first-level subdomain, including ones created after it is issued. A self-signed certificate is not issued by a trusted certificate authority, so visitors' browsers would show warnings.

Video: [Certificates](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/certificates-sy0-801/)

### 11. Objective 1.3: Encrypting Data

A hospital wants each patient's row in its patient database encrypted with a separate key, so that a flaw exposing one row does not expose any other patient's data. Which level of encryption meets this requirement?

- A. Full disk
- B. Database
- C. Record **(correct)**
- D. Volume

**Explanation:** Record-level encryption protects individual rows, each with its own key, so exposing one does not expose the others. Database-level encryption protects the whole database with a shared key, so a flaw that reaches the decrypted data can expose every patient at once.

Video: [Encrypting Data](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/encrypting-data-sy0-801/)

### 12. Objective 1.3: Hashing and Digital Signatures

Two users chose the same password. An attacker who steals the password database finds that the stored hashes for the two accounts are different. What most likely explains the difference?

- A. The database used a different hash algorithm for each user
- B. Each password was encrypted with the user's public key
- C. Key escrow assigned each account its own recovery key
- D. A unique salt was added to each password before hashing **(correct)**

**Explanation:** A salt is random data added to each password before it is hashed, so identical passwords produce different hashes and precomputed rainbow tables stop working. Passwords are hashed rather than encrypted with public keys, because the system only needs to compare hashes, never to recover the original password.

Video: [Hashing and Digital Signatures](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/hashing-and-digital-signatures-sy0-801/)

## Domain 2: Threats, Vulnerabilities & Attacks

### 13. Objective 2.1: Threat Intelligence

A security team subscribes to an automated service that delivers lists of known malicious IP addresses, domains, and file hashes, which its firewall and SIEM import several times a day. What is this service?

- A. A vulnerability scan
- B. A threat feed **(correct)**
- C. A penetration test
- D. A CVSS score

**Explanation:** A threat feed is a continuously updated stream of indicators, such as malicious IP addresses, domains, and file hashes, that security tools can ingest automatically. A vulnerability scan looks for weaknesses in your own systems; it does not supply information about outside attackers.

Video: [Threat Intelligence](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/threat-intelligence-sy0-801/)

### 14. Objective 2.1: Analyzing Vulnerabilities

A vulnerability report lists CVE-2026-1234 with a CVSS base score of 9.8. What does the 9.8 tell the security team?

- A. The probability that the flaw is exploited this year
- B. How many of the company's systems are affected by it
- C. The severity of the vulnerability on a 0 to 10 scale **(correct)**
- D. The year in which the flaw was first publicly reported

**Explanation:** The Common Vulnerability Scoring System rates a vulnerability's severity from 0 to 10, based on factors such as how it can be exploited and what it affects; 9.8 is critical. Neither the CVE identifier nor the base score says how many of your own systems are affected; you learn that from your inventory and scans.

Video: [Analyzing Vulnerabilities](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/analyzing-vulnerabilities-sy0-801/)

### 15. Objective 2.1: Analyzing Vulnerabilities

A team has time to fix one of two vulnerabilities this week, and both have the same CVSS base score. One is on an internet-facing web server with a public exploit available. The other is on an isolated lab server with no known exploit. Which should the team fix first?

- A. The lab server, because isolated systems receive fewer routine security checks
- B. The lab server, because a flaw with no known exploit could be an unpatched zero-day
- C. Either one, because the CVSS base score already reflects each system's exposure
- D. The web server, because exposure and a public exploit make an attack more likely **(correct)**

**Explanation:** Prioritization weighs the likelihood of exploitation and the impact, not only the base score, and an exposed system with a working public exploit is far more likely to be attacked. The base score describes the flaw in general; it does not reflect how exposed each of your systems is.

Video: [Analyzing Vulnerabilities](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/analyzing-vulnerabilities-sy0-801/)

### 16. Objective 2.2: Threat Actors

An attacker with little technical knowledge downloads a ready-made exploit kit and runs it against a list of websites, mainly to see what happens. Which threat actor and motivation best fit this attacker?

- A. Unskilled attacker motivated by curiosity **(correct)**
- B. State-sponsored actor motivated by espionage
- C. Organized crime motivated by financial gain
- D. Hacktivist motivated by ideology

**Explanation:** An unskilled attacker relies on tools that others built and has few resources, and general curiosity is one of the motivations CompTIA lists. A hacktivist picks targets to advance a cause, and nothing here points to a cause or a deliberately chosen target.

Video: [Threat Actors](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/threat-actors-sy0-801/)

### 17. Objective 2.2: Threat Actors

Shortly before leaving for a job at a competitor, an employee copies the company's customer list to a personal cloud storage account. Which threat actor carried out this act?

- A. Accidental threat actor
- B. Hacktivist
- C. Competitor
- D. Insider **(correct)**

**Explanation:** An insider is someone with legitimate access who misuses it, as this employee did with data they were trusted to handle. The competitor may benefit from the list, but the employee took it, and the copy was deliberate, so this is not an accidental threat actor.

Video: [Threat Actors](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/threat-actors-sy0-801/)

### 18. Objective 2.3: Advanced Persistent Threats

Investigators find that an attacker has had quiet access to a defense contractor's network for 14 months, moving slowly between systems and copying design documents a few at a time. Which term best describes this threat?

- A. Advanced persistent threat **(correct)**
- B. Unskilled attacker
- C. Watering hole attack
- D. Ransomware outbreak

**Explanation:** An advanced persistent threat is a well-resourced attacker, often state-sponsored, that keeps long-term, hidden access to a target in order to steal information. Ransomware is loud by design, because it needs the victim to notice the attack and pay.

Video: [Advanced Persistent Threats](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/advanced-persistent-threats-sy0-801/)

### 19. Objective 2.3: Message Threat Vectors

Employees receive text messages that appear to come from the IT help desk. Each message asks the employee to confirm their password on a linked page before their account is locked. Which threat vector category does this attack use?

- A. Image-based
- B. Attachment-based
- C. Message-based **(correct)**
- D. Network-based

**Explanation:** Text messages are a message-based vector, and phishing sent this way is often called smishing. The attack relies only on the message text and a link; no image or attached file is involved.

Video: [Message Threat Vectors](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/message-threat-vectors-sy0-801/)

### 20. Objective 2.3: Image Threat Vectors

Someone places stickers with QR codes over the official codes on a city's parking meters. Drivers who scan them reach a convincing payment page that collects their card details. Which threat vector does this attack use?

- A. Image-based **(correct)**
- B. Network-based
- C. Signal-based
- D. Attachment-based

**Explanation:** QR codes are an image-based vector: the malicious link is hidden in an image that people cannot read before they scan it, an attack often called quishing. Signal-based vectors such as NFC and Bluetooth rely on radio communication, and scanning a printed code involves none.

Video: [Image Threat Vectors](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/image-threat-vectors-sy0-801/)

### 21. Objective 2.3: Image Threat Vectors

A user visits a website that shows what looks like a CAPTCHA check. To prove they are human, the page tells them to press Windows+R, paste text it has already copied to the clipboard, and press Enter. What is the most likely purpose of this page?

- A. To capture the password the user types for the site
- B. To confirm that the visitor is not an automated bot
- C. To check that the browser accepts the site's cookies
- D. To get the user to run an attacker's command on their computer **(correct)**

**Explanation:** Fake CAPTCHA pages borrow the look of a familiar check to persuade users to paste and run a command, which then installs malware with the user's own privileges. A real CAPTCHA never asks the user to run anything on their computer.

Video: [Image Threat Vectors](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/image-threat-vectors-sy0-801/)

### 22. Objective 2.3: Attachment Threat Vectors

An accounts payable clerk receives an email with an invoice attached as a Word document. When opened, the document asks the clerk to select Enable Content to display the invoice correctly. What is the most likely risk?

- A. Embedded macros that run code once they are allowed **(correct)**
- B. A tracking image that reports when the file is opened
- C. Hidden text that changes the invoice's bank details
- D. A hidden link that leads to a fake sign-in page

**Explanation:** Enable Content turns on macros, and attackers embed macros in documents so their code runs as soon as the user allows it, often to download malware. Microsoft Office blocks macros in files downloaded from the internet by default for this reason.

Video: [Attachment Threat Vectors](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/attachment-threat-vectors-sy0-801/)
