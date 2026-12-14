// sy0-801 batch 2 (authored, rule-checked by tools/prep-batch.mjs).
export default {
  examId: "sy0-801",
  questions: [
  {
    "obj": "1.1",
    "t": "security-controls",
    "x": "A company's data handling standard requires employees to save customer files only to an encrypted department share. Nothing on the workstations stops them from saving the files somewhere else. Which control type does this requirement represent?",
    "o": [
      "Directive",
      "Preventive",
      "Deterrent",
      "Compensating"
    ],
    "a": 0,
    "e": "A directive control tells people what they must do and depends on them following it, as this standard does. Preventive would fit only if a technical setting stopped employees from saving the files anywhere else, and nothing on these workstations does that."
  },
  {
    "obj": "1.1",
    "t": "security-controls",
    "x": "Before the sign-in prompt appears, every company server displays a screen warning that all activity is monitored and that unauthorized users will be prosecuted. The screen itself blocks nothing and records nothing. Which control category and type best describe this screen?",
    "o": [
      "Technical, deterrent",
      "Managerial, directive",
      "Physical, preventive",
      "Operational, detective"
    ],
    "a": 0,
    "e": "The screen is a deterrent because it discourages intruders by making the consequences clear, and it is technical because the systems themselves display it. Managerial, directive would describe a written policy that tells employees what they must do, not a warning the servers show to discourage intruders."
  },
  {
    "obj": "1.1",
    "t": "security-controls",
    "x": "A data center installs a clean-agent fire suppression system. When its sensors detect a fire, it releases the agent into the room to put the fire out and limit damage to the equipment. Which control category and type best describe the suppression system?",
    "o": [
      "Physical, corrective",
      "Technical, detective",
      "Operational, preventive",
      "Managerial, compensating"
    ],
    "a": 0,
    "e": "Fire suppression is a physical and environmental control, and it is corrective because it acts after a fire starts to stop it and limit the damage. The sensors do detect the fire, but the system exists to respond to it, and it is not a technical control, so Technical, detective does not describe it."
  },
  {
    "obj": "1.1",
    "t": "security-controls",
    "x": "A network sensor has been configured to alert analysts whenever it sees traffic that matches known attack signatures. The team now reconfigures it to drop that traffic before it reaches the servers. How does this change the sensor's control type?",
    "o": [
      "From detective to preventive",
      "From preventive to corrective",
      "From deterrent to detective",
      "From directive to preventive"
    ],
    "a": 0,
    "e": "Raising an alert about an attack that is already under way is detective, and blocking the traffic so the attack never reaches its target is preventive. From preventive to corrective is wrong on both counts: the sensor was not blocking anything before the change, and corrective controls restore systems after an incident."
  },
  {
    "obj": "1.1",
    "t": "the-cia-triad",
    "x": "A city water utility posts its daily water quality test results on a public website for anyone to read. Its security plan focuses on making sure no one can change the published values without authorization. Which security goal does this plan mainly address?",
    "o": [
      "Integrity",
      "Confidentiality",
      "Availability",
      "Non-repudiation"
    ],
    "a": 0,
    "e": "Integrity means data stays accurate and only authorized people can change it, which is what the utility needs for its published results. Confidentiality is not the goal here, because the results are public and anyone is meant to read them."
  },
  {
    "obj": "1.1",
    "t": "authentication-authorization-and-accounting",
    "x": "An engineer's account exists and already has permission to use the build server. Her sign-in fails because the one-time code she enters from her authenticator app has expired. Which part of the AAA framework rejected her request?",
    "o": [
      "Authentication",
      "Authorization",
      "Accounting",
      "Attestation"
    ],
    "a": 0,
    "e": "Authentication proves that a user is who they claim to be, and the expired code means she did not complete that proof. Authorization decides what a user may reach only after authentication succeeds, and her permission to the build server was never the problem."
  },
  {
    "obj": "1.1",
    "t": "non-repudiation",
    "x": "A software publisher lists a SHA-256 hash next to each download so customers can confirm the file arrived intact. An analyst points out that an attacker who replaced a file on the site could replace its hash as well. What should the publisher add to prove that each file came from the publisher?",
    "o": [
      "A digital signature made with the publisher's private key",
      "A SHA-512 hash in place of the SHA-256 hash",
      "A salt added to each file before it is hashed",
      "Encryption of each file with the publisher's public key"
    ],
    "a": 0,
    "e": "A digital signature is made with a private key that only the publisher holds, so a valid signature proves where the file came from as well as its integrity, which a hash alone cannot do. A SHA-512 hash in place of the SHA-256 hash is longer, but an attacker who controls the site can replace it as easily as the original."
  },
  {
    "obj": "1.1",
    "t": "zero-trust",
    "x": "Help desk technicians sign in with domain administrator accounts for all of their work, including email and web browsing. If a technician opens a malicious attachment, the malware runs with full domain rights. Which change best addresses this risk?",
    "o": [
      "Give each technician a standard account for daily work and an admin account for admin tasks",
      "Require technicians to change their admin passwords every 30 days",
      "Add multifactor authentication to the domain administrator accounts",
      "Send all actions taken by domain administrators to a central log"
    ],
    "a": 0,
    "e": "Least privilege means working with the minimum rights a task needs, so email and browsing belong in a standard account and the admin account is used only for administrative work. Adding multifactor authentication to the domain administrator accounts makes them harder to steal, but malware opened by a signed-in technician still runs with full domain rights."
  },
  {
    "obj": "1.2",
    "t": "change-management",
    "x": "A change request will move the company's VPN to a new provider. Before the change advisory board meets, the change manager asks the heads of sales, support, and finance, whose staff use the VPN every day, to review the timing and raise any concerns. Which part of the change process is the manager handling?",
    "o": [
      "Involving stakeholders",
      "Assigning ownership",
      "Reviewing test results",
      "Planning the backout"
    ],
    "a": 0,
    "e": "Stakeholders are the people and groups a change affects, and they should have a say before approval because the change may disrupt their work. Assigning ownership makes one person accountable for the change itself; it does not give the departments that depend on the VPN a voice in it."
  },
  {
    "obj": "1.2",
    "t": "change-management",
    "x": "A change advisory board reviews a request to apply a vendor patch to the company's ERP system. The request names an owner and includes an impact analysis and a backout plan, but the patch has only been installed on the vendor's demonstration system. What should the board ask for before approving the change?",
    "o": [
      "Results from testing the patch in an environment that mirrors production",
      "A shorter maintenance window so users are affected for less time",
      "Written approval from every user of the ERP system",
      "A plan to fail forward instead of the backout plan"
    ],
    "a": 0,
    "e": "The board approves changes based on evidence that they will work, and test results from a sandbox that matches production show how the patch behaves on the company's own configuration. Written approval from every user of the ERP system is not part of the process; affected groups take part as stakeholders, and the board makes the decision."
  },
  {
    "obj": "1.2",
    "t": "change-management",
    "x": "During an overnight maintenance window, a load balancer upgrade fails and the device stops passing traffic. The change plan says to reinstall the previous version and reload the saved configuration, but no one saved a copy of the configuration before the work began. Which part of the change was incomplete?",
    "o": [
      "The backout plan",
      "The impact analysis",
      "The stakeholder review",
      "The maintenance window"
    ],
    "a": 0,
    "e": "A backout plan has to include everything needed to return to the previous state, and a configuration backup taken before the change is part of that. The impact analysis estimates what the change could affect, and even a thorough one would not have produced a copy of the old configuration to reload."
  },
  {
    "obj": "1.2",
    "t": "technical-change-management",
    "x": "A retailer's point-of-sale terminals run only executables whose file hashes appear on an application allow list. A change will update the payment application to a new version next week. What must the change plan include for the updated application to run?",
    "o": [
      "Add the new version's file hash to the allow list",
      "Remove the old version's file hash from the deny list",
      "Restart each terminal before installing the update",
      "Turn off the allow list for the maintenance window"
    ],
    "a": 0,
    "e": "An allow list permits only the applications on it, and a new version has a different file hash, so the terminals block it until the change adds that hash. Turning off the allow list for the maintenance window lowers security without solving anything, because the new version is blocked again as soon as the list is back on."
  },
  {
    "obj": "1.2",
    "t": "technical-change-management",
    "x": "A technician is approved to replace a failed power supply in a core switch during tonight's maintenance window. On site, she sees that the switch firmware is two versions behind and wants to upgrade it too, since the switch will already be down. What should she do?",
    "o": [
      "Replace only the power supply and submit a separate request for the upgrade",
      "Upgrade the firmware, because it is a security improvement on the same switch",
      "Upgrade the firmware and add a note about it to the change record afterward",
      "Ask the network manager by phone and upgrade the firmware if the manager agrees"
    ],
    "a": 0,
    "e": "An approved change covers only the work it describes, and anything outside that scope is a restricted activity until it goes through its own review and approval. Upgrading the firmware and adding a note to the change record afterward still skips the impact analysis, testing, and backout planning that approval requires."
  },
  {
    "obj": "1.2",
    "t": "technical-change-management",
    "x": "A billing application from a vendor that went out of business still runs on an old server. After every patch, its three services must be restarted in a specific order or billing fails, and only one senior administrator knows that order. What should the team do before the next change?",
    "o": [
      "Document the restart order in the server's operating procedures",
      "Make that administrator the owner of every change to the server",
      "Restart the whole server in place of the individual services",
      "Remove the server from the patch schedule until it is replaced"
    ],
    "a": 0,
    "e": "Legacy applications often depend on knowledge that few people hold, so the change process should record how they behave and keep the procedures up to date. Making that administrator the owner of every change to the server leaves the knowledge with one person, and the restart still fails whenever that person is unavailable."
  },
  {
    "obj": "1.2",
    "t": "technical-change-management",
    "x": "For years, administrators have edited a web server's configuration files by hand. When a recent edit breaks the site, no one can tell which lines changed, who changed them, or what the earlier values were. Which practice would let the team compare earlier copies and restore the last working configuration?",
    "o": [
      "Version control",
      "Updating network diagrams",
      "Impact analysis",
      "A maintenance window"
    ],
    "a": 0,
    "e": "Version control keeps every revision of a file along with who made it and when, so the team can compare copies and roll back to a known good one. Updating network diagrams keeps documentation accurate after a change, but diagrams do not record the contents of configuration files."
  },
  {
    "obj": "1.3",
    "t": "public-key-infrastructure",
    "x": "A company must encrypt about 40 TB of backup data every night before it is copied to an offsite facility, and the job has to finish within a few hours. Which approach best fits this requirement?",
    "o": [
      "Symmetric encryption with AES",
      "Asymmetric encryption with RSA",
      "Asymmetric encryption with ECC",
      "Diffie-Hellman key exchange"
    ],
    "a": 0,
    "e": "Symmetric algorithms such as AES are fast and suit bulk data, which is why they are used to encrypt large volumes such as nightly backups. Asymmetric encryption with RSA or ECC is far slower and is used for small items such as key exchange and digital signatures, not for terabytes of data."
  },
  {
    "obj": "1.3",
    "t": "certificates",
    "x": "A company's customer portal uses a certificate issued by the company's internal certificate authority. Employees' managed laptops open the portal without warnings, but customers' browsers show a certificate error. What should the company do so customers can connect without warnings?",
    "o": [
      "Get the portal's certificate from a third-party certificate authority",
      "Replace the certificate with a self-signed certificate for the portal",
      "Issue a wildcard certificate for the portal from the internal authority",
      "Publish the internal authority's revocation list on the internet"
    ],
    "a": 0,
    "e": "Browsers and operating systems ship with the root certificates of public third-party CAs, so a certificate from one of them chains to a root of trust that customers' devices already have. The managed laptops trust the internal CA only because the company installed its root certificate on them, and a self-signed certificate would fail on customers' devices for the same reason."
  },
  {
    "obj": "1.3",
    "t": "certificates",
    "x": "An administrator is requesting a TLS certificate for a new web server from a public certificate authority. She generates a key pair on the server and then creates a certificate signing request. What does the request send to the certificate authority?",
    "o": [
      "The public key and the server's identifying details",
      "The private key and the server's identifying details",
      "Both keys, encrypted with the CA's public key",
      "The private key, signed with the server's public key"
    ],
    "a": 0,
    "e": "A CSR carries the public key and identifying details such as the domain name, and the CA signs them to create the certificate. The private key never leaves the server, because anyone who held it could impersonate the site, so sending both keys to the CA, even encrypted, defeats the purpose of the key pair."
  },
  {
    "obj": "1.3",
    "t": "certificates",
    "x": "A CA revokes a web server's certificate after the server's private key is stolen. A custom client application keeps connecting to the server without any warning, because it checks only that the certificate is within its validity dates and carries a valid CA signature. What is the client failing to do?",
    "o": [
      "Check the certificate's status through a CRL or OCSP",
      "Confirm that the certificate chains to a trusted root",
      "Compare the certificate's hash with the server's private key",
      "Verify that the certificate's key length meets policy"
    ],
    "a": 0,
    "e": "Revocation cancels a certificate before it expires, and a client learns about it only by checking a certificate revocation list or asking an OCSP responder. A revoked certificate still carries a valid CA signature and still chains to a trusted root, so confirming the chain does not catch the revocation."
  },
  {
    "obj": "1.3",
    "t": "encrypting-data",
    "x": "Several lab technicians share one workstation that already uses full disk encryption. A researcher wants her research documents to stay unreadable to the other technicians while they are signed in to the same running system. Which type of encryption meets this need?",
    "o": [
      "File-level encryption",
      "Volume encryption",
      "Partition encryption",
      "Transport encryption"
    ],
    "a": 0,
    "e": "File-level encryption protects individual files with a key tied to the user, so they stay encrypted while the system is running and other people are signed in. Volume encryption, like full disk encryption, protects data when the device is off or stolen, but once the system starts and unlocks the volume, its contents are readable to anyone with file permissions."
  },
  {
    "obj": "1.3",
    "t": "encrypting-data",
    "x": "A company's customer database uses database-level encryption, and its servers use full disk encryption. During a test, an analyst captures packets between the web application and the database server and reads customer names in the captured queries. What should the company add?",
    "o": [
      "Encryption of the connection between the two servers",
      "A longer key for the database-level encryption",
      "Full disk encryption on the web application server",
      "Hashing of customer names before they are stored"
    ],
    "a": 0,
    "e": "Database and full disk encryption protect data at rest, but these queries cross the network in cleartext, so the connection needs transport encryption such as TLS. A longer key for the database-level encryption makes stored data harder to attack, but it does nothing for queries that travel between the servers unencrypted."
  },
  {
    "obj": "1.3",
    "t": "encrypting-data",
    "x": "An audit of a site-to-site VPN finds that it encrypts traffic with AES using 256-bit keys and authenticates the two peers with RSA using 1024-bit keys. Which setting should the auditor flag as weak?",
    "o": [
      "The 1024-bit RSA keys",
      "The 256-bit AES keys",
      "Both, since each key should use 4096 bits",
      "Neither, since both keys exceed 128 bits"
    ],
    "a": 0,
    "e": "Asymmetric algorithms such as RSA need much longer keys than symmetric ones for similar strength, and 1024-bit RSA is now too short, with 2048 bits the usual minimum. The 256-bit AES keys are strong; comparing them with the RSA key by bit count alone is misleading, because the two algorithms work in different ways."
  },
  {
    "obj": "1.3",
    "t": "key-exchange",
    "x": "An administrator emails a partner an encrypted ZIP archive of contract drafts. The partner needs the password that decrypts the archive. How should the administrator deliver that password?",
    "o": [
      "By phone or another channel separate from the email",
      "In a second email sent right after the first one",
      "In the subject line of the email that carries the file",
      "Encrypted with the administrator's own private key"
    ],
    "a": 0,
    "e": "Sending the key through a separate channel is an out-of-band key exchange, so someone who intercepts the email does not also get the password. A second email sent right after the first one travels the same path, so anyone reading the first message can read the password too."
  },
  {
    "obj": "1.3",
    "t": "hashing-and-digital-signatures",
    "x": "A purchasing clerk receives a digitally signed email asking her to change a supplier's bank details. Her email client reports that the signature is not valid. What does this result indicate?",
    "o": [
      "The message was changed or not signed with the sender's private key",
      "The message was read by someone else while it was in transit",
      "The clerk's private key has expired and must be renewed",
      "The message was encrypted with the wrong recipient's public key"
    ],
    "a": 0,
    "e": "Verification uses the sender's public key to check a hash that the sender's private key signed, so a failure means the content changed after signing or the claimed sender did not sign it. A signature provides integrity and proof of origin, not confidentiality, so it cannot reveal whether someone else read the message in transit."
  },
  {
    "obj": "1.3",
    "t": "hashing-and-digital-signatures",
    "x": "A developer stores each user's random salt in the same database row as that user's password hash. A reviewer worries that an attacker who steals the table will also get every salt. How should the team respond to this concern?",
    "o": [
      "Salts need to be unique, not secret, so storing them with the hashes is normal",
      "Use one shared salt for all users so only a single value needs protecting",
      "Salted hashes cannot be cracked, so where the salts are stored does not matter",
      "Hash each salt with SHA-256 before storing it, so attackers cannot read it"
    ],
    "a": 0,
    "e": "A salt only has to be unique for each password: it makes identical passwords hash differently and makes precomputed tables useless, even when the attacker can read it. The claim that salted hashes cannot be cracked is wrong, because an attacker can still guess passwords one account at a time, which is why strong passwords still matter."
  },
  {
    "obj": "1.3",
    "t": "obfuscation",
    "x": "An online store wants its order database to hold no card numbers at all, so a breach of that database exposes nothing an attacker could charge. The payment processor must still be able to charge returning customers' cards. Which technique meets both goals?",
    "o": [
      "Tokenization",
      "Data masking",
      "Hashing",
      "Symmetric encryption"
    ],
    "a": 0,
    "e": "Tokenization replaces each card number with a token that is useless outside the processor's system, and only the processor can map the token back to the real card for later charges. Hashing also keeps card numbers out of the database, but a hash cannot be turned back into a card number, so returning customers' cards could not be charged."
  },
  {
    "obj": "2.1",
    "t": "threat-intelligence",
    "x": "A threat intelligence team finishes evaluating a new phishing campaign aimed at its industry. It then sends machine-readable indicators to the SOC's SIEM and a one-page summary of the business risk to executives. Which stage of the threat intelligence life cycle is the team performing?",
    "o": [
      "Dissemination",
      "Collection",
      "Processing",
      "Analysis"
    ],
    "a": 0,
    "e": "Dissemination delivers finished intelligence to the people and tools that need it, in a format each audience can use, such as indicators for the SIEM and a short risk summary for leaders. Analysis is the evaluation the team had already finished; it turns processed data into conclusions but does not deliver them."
  },
  {
    "obj": "2.1",
    "t": "threat-intelligence",
    "x": "An analyst profiles a ransomware group by reading its posts on public social media, news coverage of its attacks, and reports that security vendors publish on their blogs. Anyone can read all of these sources for free. Which type of intelligence source is the analyst using?",
    "o": [
      "Open-source intelligence",
      "Dark web intelligence",
      "Proprietary threat intelligence",
      "Information-sharing organization"
    ],
    "a": 0,
    "e": "Open-source intelligence comes from publicly available material such as news, social media, and published research that anyone can read. Dark web intelligence comes from criminal forums and leak sites reached through anonymizing networks such as Tor, and this analyst used only public sources."
  },
  {
    "obj": "2.1",
    "t": "threat-intelligence",
    "x": "Threat intelligence warns that a ransomware group is targeting hospitals in the region. A hospital's risk team notes that the attack would halt surgeries for days if it hit the scheduling system, but would cause only minor delays if it hit the cafeteria ordering system. Which factor is the team comparing between the two systems?",
    "o": [
      "Impact",
      "Likelihood",
      "Exploitability",
      "Threat actor capability"
    ],
    "a": 0,
    "e": "Impact is the harm a successful attack would cause, and the same ransomware would do far more damage to the scheduling system than to the cafeteria system. Likelihood is the chance that the attack happens at all, and the intelligence describes one threat facing both systems equally."
  },
  {
    "obj": "2.1",
    "t": "analyzing-vulnerabilities",
    "x": "A scan finds two flaws in one application: a local privilege escalation that requires signing in at the server's console, and a remote code execution flaw that anyone can exploit across the network without an account. Why does the remote code execution flaw receive the higher CVSS base score?",
    "o": [
      "Its network attack vector and lack of required privileges make it easier to exploit",
      "Threat feeds report that attackers exploit it more often than the other flaw",
      "Fixing it requires a longer outage than fixing the other flaw would",
      "More of the company's servers run the version of the application that has it"
    ],
    "a": 0,
    "e": "The CVSS base score rates the flaw itself, and a flaw that can be reached over the network with no account is far easier to exploit than one that needs console access and a sign-in. Reports that attackers exploit it more often do not change the base score; CVSS tracks exploit activity in separate threat or temporal metrics, and teams weigh it during prioritization."
  },
  {
    "obj": "2.1",
    "t": "analyzing-vulnerabilities",
    "x": "An advisory about a flaw in a VPN appliance gives one CVE identifier. The national vulnerability database entry for that identifier lists two base scores for the flaw, 7.5 and 8.7, with differently formatted vector strings. What is the most likely reason?",
    "o": [
      "The flaw was scored under two different versions of CVSS",
      "Two different flaws in the appliance share one CVE identifier",
      "The vendor partly fixed the flaw between the two assessments",
      "The higher score adds the environmental metrics of one customer"
    ],
    "a": 0,
    "e": "A CVE identifier names one specific vulnerability, and that flaw can be scored under more than one CVSS version, such as 3.1 and 4.0, each with its own metrics and vector string format. Two different flaws would not share one identifier, because each distinct vulnerability receives its own CVE entry."
  },
  {
    "obj": "2.2",
    "t": "threat-actors",
    "x": "A ransomware operation recruits affiliates who break into victims' networks and split each ransom payment with the core team. The core team maintains the malware, runs a payment portal, and employs negotiators who bargain with victims. Which threat actor best fits this operation?",
    "o": [
      "Organized crime",
      "State-sponsored",
      "Hacktivist",
      "Competitor"
    ],
    "a": 0,
    "e": "Organized crime groups run attacks as a business, with specialized roles, shared profits, and a steady focus on financial gain, as this ransomware operation does. State-sponsored groups are also well resourced, but they serve a government's goals, such as espionage, rather than splitting ransom revenue with affiliates."
  },
  {
    "obj": "2.2",
    "t": "threat-actors",
    "x": "An online retailer's website is knocked offline by a denial-of-service attack during the first hours of its biggest annual sale. No ransom demand or protest message follows, and investigators trace the payments for the attack to a company that sells the same products. Which threat actor is behind the attack?",
    "o": [
      "Competitor",
      "Organized crime",
      "Hacktivist",
      "Unskilled attacker"
    ],
    "a": 0,
    "e": "A competitor attacks to gain a business advantage, and taking a rival offline during its biggest sale pushes shoppers to other stores. Organized crime often uses denial of service for extortion, but that comes with a payment demand, and none was made here."
  },
  {
    "obj": "2.2",
    "t": "threat-actors",
    "x": "While moving files to a new cloud storage service, a database administrator sets a folder of customer records to public access by mistake. An outside researcher finds the exposed folder and reports it. How should the security team classify the threat actor in this incident?",
    "o": [
      "Internal and unintentional",
      "External and unintentional",
      "Internal and malicious",
      "External and malicious"
    ],
    "a": 0,
    "e": "The administrator works for the company and exposed the data by accident, which makes them an internal, accidental threat actor. The researcher is outside the company, but finding and reporting the exposure did the company no harm, so the researcher is not the threat actor in this incident."
  },
  {
    "obj": "2.2",
    "t": "threat-actors",
    "x": "Intruders in a trade ministry's network used exploits for two previously unknown vulnerabilities and custom malware that no security vendor had seen before. They ignored payment systems and copied only documents about upcoming trade negotiations. Which threat actor best fits this evidence?",
    "o": [
      "State-sponsored",
      "Organized crime",
      "Hacktivist",
      "Unskilled attacker"
    ],
    "a": 0,
    "e": "Unknown vulnerabilities and custom malware point to the large budget and high capability typical of state-sponsored actors, and taking only negotiation documents shows an espionage motive. Organized crime can also be well funded, but it seeks financial gain and would not pass over the payment systems."
  },
  {
    "obj": "2.2",
    "t": "threat-actors",
    "x": "Over one weekend, an attacker defaces dozens of small business websites with the same banner showing the attacker's online handle, then posts screenshots of each defacement on a hacking forum. No demands, political messages, or stolen data are involved. Which motivation best explains these attacks?",
    "o": [
      "Notoriety",
      "Ideological",
      "Extortion",
      "Espionage"
    ],
    "a": 0,
    "e": "Signing every defacement with a handle and posting proof on a forum shows that the attacker wants recognition, which is the notoriety motivation. An ideological attacker, such as a hacktivist, uses a defacement to promote a cause, and these pages carry no message beyond the handle."
  },
  {
    "obj": "2.2",
    "t": "threat-actors",
    "x": "A group known for violent attacks on government buildings breaks into a city's water treatment network and changes the chemical dosing settings. It then publishes a statement threatening more attacks on public utilities. Which threat actor best fits this group?",
    "o": [
      "Terrorist",
      "Hacktivist",
      "Competitor",
      "Organized crime"
    ],
    "a": 0,
    "e": "Terrorist actors use attacks that endanger the public to spread fear and chaos, and tampering with water treatment while threatening more attacks fits that pattern. A hacktivist promotes a cause through actions such as defacements, leaks, or denial of service, and usually avoids putting people in physical danger."
  },
  {
    "obj": "2.3",
    "t": "advanced-persistent-threats",
    "x": "After an intrusion, a company resets every user password and reimages the laptop where the attack began. Two weeks later, the same attacker is back, signing in through a service account that no one remembers creating. What does this show about the attacker?",
    "o": [
      "They set up more than one way back in to keep long-term access",
      "They exploited the same unpatched flaw on the reimaged laptop",
      "They are an unskilled attacker repeating a public attack",
      "They guessed the new password of a regular user account"
    ],
    "a": 0,
    "e": "Advanced persistent threats expect to be discovered, so they create extra footholds such as hidden accounts and backdoors, and cleaning up the first entry point does not end their access. The attacker returned through an account created during the breach, not through the original flaw on the reimaged laptop."
  },
  {
    "obj": "2.3",
    "t": "message-threat-vectors",
    "x": "A company's mobile carrier blocks SMS messages that contain known phishing links. Employees still receive phishing chats with a company logo and a link, delivered as RCS messages in their phones' default messaging app. Why does the carrier's filter miss them?",
    "o": [
      "RCS messages travel over data, often encrypted, outside SMS filtering",
      "RCS links are shortened automatically, so the filter cannot read them",
      "RCS messages arrive through Bluetooth from phones that are nearby",
      "RCS sends links inside images, so the filter cannot see the text"
    ],
    "a": 0,
    "e": "RCS is the richer successor to SMS, and its messages travel over the phone's data connection, often with end-to-end encryption, so filters built for the SMS channel never inspect them. RCS messages are not sent through Bluetooth from phones that are nearby; they arrive through the messaging service, so the attacker can be anywhere."
  },
  {
    "obj": "2.3",
    "t": "message-threat-vectors",
    "x": "An employee receives a message in the company's collaboration platform from an outside account named IT Help Desk. The sender asks the employee to start a screen-sharing session so it can fix a mail problem. Which change would best reduce this risk?",
    "o": [
      "Limit external chat to an approved list of partner organizations",
      "Require multifactor authentication for every employee sign-in",
      "Tag email from outside senders with an external warning banner",
      "Require remote employees to connect through the company VPN"
    ],
    "a": 0,
    "e": "Many collaboration platforms accept messages from other organizations by default, and attackers use that to pose as internal support; allowing external chat only with approved partners removes this path. Requiring multifactor authentication for every employee sign-in protects employee accounts, but the attacker is using its own outside account and needs none of their credentials."
  },
  {
    "obj": "2.3",
    "t": "message-threat-vectors",
    "x": "A phishing email shows the sender as Payroll Department, but the message came from a free webmail account. Employees who read it on their phones fall for it more often than those who read it on desktops. What most likely explains the difference?",
    "o": [
      "Many mobile mail apps show the display name and hide the sending address",
      "Mobile mail apps cannot scan attachments for malicious macros",
      "Email that reaches phones over cellular data skips the spam filter",
      "Phones download messages before the email gateway scans them"
    ],
    "a": 0,
    "e": "Mobile mail apps often show only the display name, which an attacker can set to anything, so the webmail address behind it stays hidden unless the user taps to see it. Spam filtering happens at the mail server or gateway before delivery, so email that reaches phones over cellular data does not skip it."
  },
  {
    "obj": "2.3",
    "t": "image-threat-vectors",
    "x": "An email gateway lets image attachments through without inspecting their contents. An attacker sends an SVG file that opens in the user's browser and redirects to a fake sign-in page. Why can an SVG file do this when a JPEG cannot?",
    "o": [
      "SVG is XML text that can carry scripts a browser runs when it opens the file",
      "SVG files are compressed in a format that hides an executable inside",
      "SVG files are signed by the sender, so browsers trust their content",
      "SVG images are always fetched from a remote server when displayed"
    ],
    "a": 0,
    "e": "SVG images are written in XML and can include JavaScript and links, so a browser that opens one treats it much like a small web page and runs its script. A JPEG holds pixel data with no built-in way to run script, and SVG files carry no sender signature, so browsers give them no special trust."
  },
  {
    "obj": "2.3",
    "t": "image-threat-vectors",
    "x": "Instead of a link, a phishing email contains a QR code and the text Scan to keep your mailbox active. The company's email gateway rewrites and checks every link in incoming mail. Why does the attacker use a QR code?",
    "o": [
      "The gateway may not decode it, and the user scans it on an unmanaged phone",
      "QR codes can install apps on a phone without the user's approval",
      "QR codes hide the sender's real address from the email gateway",
      "The QR code runs a script on the workstation when the email opens"
    ],
    "a": 0,
    "e": "A QR code is an image, so link scanning that works on text may not see the URL inside it, and scanning it moves the user to a phone that often lacks the company's security controls. QR codes do not install apps without the user's approval; a QR code only encodes data such as a link, which the user must choose to open."
  },
  {
    "obj": "2.3",
    "t": "attachment-threat-vectors",
    "x": "A company's policy blocks macros in all Office files. A user opens an RTF attachment from an unknown sender, and malware starts running even though no prompt to enable content appears. What most likely happened?",
    "o": [
      "An embedded object exploited a flaw in the program that opened the file",
      "The RTF file held a macro that ran without asking the user first",
      "The RTF file turned the macro policy back on when it was opened",
      "The RTF file used its built-in scripting language to run a command"
    ],
    "a": 0,
    "e": "RTF documents can embed objects, and attackers craft those objects to exploit flaws in the software that renders them, so code runs with no macro prompt. RTF cannot store macros, so the RTF file held no macro that ran without asking, and a macro-blocking policy does not stop this attack; patching the office software does."
  },
  {
    "obj": "2.3",
    "t": "attachment-threat-vectors",
    "x": "A user opens a PDF invoice from an unknown sender. Without any further clicks, the PDF reader crashes and malware begins running on the workstation. Which PDF feature did the attacker most likely abuse?",
    "o": [
      "JavaScript embedded in the PDF that runs when it opens",
      "A macro that the reader runs after the user enables it",
      "A link in the PDF that leads to a fake sign-in page",
      "A digital signature that tells the reader to trust it"
    ],
    "a": 0,
    "e": "PDFs can carry JavaScript that runs as the document opens, and attackers use it to exploit flaws in the reader, which is why many organizations turn off JavaScript in their PDF software. A link in the PDF that leads to a fake sign-in page needs the user to click and type credentials, and this user clicked nothing."
  },
  {
    "obj": "2.3",
    "t": "attachment-threat-vectors",
    "x": "An email carries an HTML attachment, and the email gateway scans it and finds no malicious file. When the user opens it, script in the page builds a malicious ZIP file inside the browser and prompts the user to save it. Why did this attack get past the gateway?",
    "o": [
      "The payload was assembled on the endpoint, so the gateway never saw the file",
      "HTML attachments are encrypted end to end, so gateways cannot read them",
      "The gateway trusts HTML files because they are signed by the sender",
      "The ZIP file was too small to trigger the gateway's size-based scanning"
    ],
    "a": 0,
    "e": "This technique, called HTML smuggling, sends only script and encoded data, then builds the malicious file inside the browser on the user's computer, so the gateway never sees the finished payload. HTML attachments are not encrypted end to end; the gateway can read the page, but the page contains no file until the browser runs its script."
  },
  {
    "obj": "2.4",
    "t": "hardware-vulnerabilities",
    "x": "The HVAC controllers in a company's headquarters still work well, but their manufacturer stopped releasing firmware fixes for that model last year. A researcher has now published a remote code execution flaw that affects the model. Which vulnerability type best describes the controllers?",
    "o": [
      "Unsupported product",
      "Zero-day vulnerability",
      "Misconfiguration",
      "Rogue device"
    ],
    "a": 0,
    "e": "The manufacturer no longer releases fixes for this model, so the controllers are an unsupported product and the published flaw will stay open until they are replaced or isolated. A zero-day vulnerability is one that attackers exploit before the vendor knows about it or can release a fix; here the vendor has stopped fixing the model altogether."
  },
  {
    "obj": "2.4",
    "t": "operating-system-vulnerabilities",
    "x": "An operating system vendor publishes its monthly update, which corrects a remote code execution flaw in the file-sharing service. A company postpones the update on its file servers for six weeks, and working exploit code appears online eight days after the release. Why did postponing the update raise the company's risk?",
    "o": [
      "Attackers can study a released fix to target servers still missing it",
      "The flaw became a zero-day vulnerability once the fix was released",
      "The vendor's advisory included working exploit code for the flaw",
      "Releasing the fix exposed the vendor's source code to attackers"
    ],
    "a": 0,
    "e": "When a fix is published, attackers compare the old and new code to locate the flaw and write an exploit, so every week an update waits leaves a known, exploitable hole. A zero-day is a flaw with no fix available, so a published fix ends that status rather than creating it."
  },
  {
    "obj": "2.4",
    "t": "misconfiguration-vulnerabilities",
    "x": "A port scan of a public web server that is meant to serve only HTTPS shows TCP ports 21, 23 and 443 open. The FTP and Telnet services were enabled by default when the server was built, and nobody uses them. Which action best reduces the server's attack surface?",
    "o": [
      "Disable the FTP and Telnet services",
      "Move FTP and Telnet to nonstandard ports",
      "Require stronger passwords for FTP and Telnet",
      "Log every FTP and Telnet connection attempt"
    ],
    "a": 0,
    "e": "Every listening service is a possible way in, so turning off the services the server does not need closes their ports and puts their flaws out of reach. Moving them to nonstandard ports only hides them from casual scans; a full port scan still finds them, and any weakness in them is still exposed."
  },
  {
    "obj": "2.4",
    "t": "misconfiguration-vulnerabilities",
    "x": "A security researcher tells a company that he downloaded thousands of customer invoices from one of its cloud storage buckets without signing in. The bucket was created for a short project and never reviewed afterward. Which weakness allowed this access?",
    "o": [
      "Bucket permissions that allow anonymous public reads",
      "A stolen access key for the company's cloud account",
      "A zero-day flaw in the provider's sign-in service",
      "A missing patch on the servers that host the bucket"
    ],
    "a": 0,
    "e": "Object storage set to allow anonymous public reads gives its contents to anyone who finds the address, and attackers routinely scan for such buckets. A stolen access key would let someone act as the company, but the researcher never signed in; the bucket's own permissions let anyone read it."
  },
  {
    "obj": "2.4",
    "t": "race-conditions",
    "x": "A gift card service checks a card's balance and then deducts the purchase amount in a separate step. Testers send two $80 purchases against a card holding $100 at the same instant, and both purchases are approved. Which vulnerability have the testers found?",
    "o": [
      "A race condition between the balance check and the deduction",
      "A buffer overflow in the deduction routine",
      "Replay of a previously captured purchase request",
      "An injection flaw in the balance check query"
    ],
    "a": 0,
    "e": "Both requests passed the balance check before either deduction was written, which is a time-of-check to time-of-use (TOCTOU) race condition. A replay attack resends traffic that an attacker captured earlier, but these were two new requests, and the flaw is the gap between checking the balance and using it."
  },
  {
    "obj": "2.4",
    "t": "malicious-updates",
    "x": "Attackers break into a software vendor's build servers and insert a backdoor into the product before it is compiled. The vendor then signs the update and ships it through its normal channel, and customers' systems install it automatically. Why did the customers' signature checks fail to stop the attack?",
    "o": [
      "The malicious code was added before the vendor signed it",
      "The attackers signed the update with the vendor's public key",
      "Automatic updates skip signature validation by default",
      "The update was signed with an expired certificate"
    ],
    "a": 0,
    "e": "A digital signature proves that an update came from the vendor and has not changed since it was signed, so code inserted inside the vendor's build process gets signed as genuine. Signing requires the vendor's private key; a public key is published for anyone to use and can only verify signatures."
  },
  {
    "obj": "2.4",
    "t": "cryptographic-attacks",
    "x": "A device's firmware updater accepts any file whose MD5 hash matches the value published on the vendor's site. A researcher shows that she can build two different firmware files, one harmless and one malicious, that produce the same MD5 hash. Which weakness does this demonstrate?",
    "o": [
      "The hash algorithm is vulnerable to collisions",
      "The firmware is encrypted with a short key",
      "The stored hashes were created without a salt",
      "The update connection can be downgraded to HTTP"
    ],
    "a": 0,
    "e": "A collision is two different inputs that produce the same hash, and MD5 collisions can be produced on ordinary computers, so a matching MD5 value no longer proves that a file is genuine. Salting protects stored password hashes against precomputed tables; it does nothing to stop someone from crafting two files with the same hash."
  },
  {
    "obj": "2.4",
    "t": "identity-and-access-management-d2",
    "x": "Investigators find that an attacker signed in to the company VPN with the account of a contractor whose engagement ended five months earlier. The account was never disabled, and its password had not changed in two years. Which vulnerability did the attacker exploit?",
    "o": [
      "Stale credentials left active after offboarding",
      "A rogue device on the internal network",
      "A zero-day flaw in the VPN software",
      "Shadow IT run by the contractor's team"
    ],
    "a": 0,
    "e": "Accounts that outlive the person's need for them are stale credentials, and attackers value them because no one notices when they are used; deprovisioning accounts at offboarding closes the gap. Nothing points to a software flaw such as a zero-day, because the attacker signed in with a valid account that should no longer have existed."
  },
  {
    "obj": "2.4",
    "t": "identity-and-access-management-d2",
    "x": "A company uses single sign-on, and its identity provider issues the signed tokens that 40 cloud applications accept for sign-in. Why does the security team rank the identity provider among its most critical attack surfaces?",
    "o": [
      "Control of it can grant access to every application that trusts it",
      "Each connected application keeps a copy of every user's password",
      "Its tokens let users skip each application's authorization checks",
      "It holds the private keys of every connected application"
    ],
    "a": 0,
    "e": "With single sign-on and federation, each application accepts whatever the identity provider asserts, so an attacker who controls the provider or its signing key can sign in anywhere it is trusted. The applications never receive users' passwords; they rely on the provider's signed tokens, which is why the provider itself becomes the high-value target."
  },
  {
    "obj": "2.4",
    "t": "common-threat-vectors",
    "x": "A routine wireless scan at a branch office finds an access point broadcasting an open network called Guest-Fast. IT did not install it, and a trace shows it is plugged into a network jack in a conference room. What is the main risk this device creates?",
    "o": [
      "Anyone in range can reach the internal network without credentials",
      "It interferes with the signal of the authorized access points",
      "Nearby devices can decrypt traffic on the authorized network",
      "It reveals the authorized network's passphrase to anyone in range"
    ],
    "a": 0,
    "e": "A rogue access point is an unauthorized device attached to the internal network, and an open one lets anyone nearby connect behind the firewall without signing in. It may add some radio interference, but the serious problem is the unauthenticated path it opens to internal systems."
  },
  {
    "obj": "2.4",
    "t": "securing-wireless-and-mobile-d2",
    "x": "Infusion pumps on a hospital ward send readings to nurses' tablets over Bluetooth Low Energy. An assessment finds that the pumps accept pairing requests from any nearby device without a PIN or confirmation. Which statement best describes the risk?",
    "o": [
      "Anyone within radio range could pair with a pump and access it",
      "Attackers anywhere on the internet could pair with the pumps",
      "The short range of the link prevents unauthorized access",
      "Pairing requests could expose the hospital's Wi-Fi passphrase"
    ],
    "a": 0,
    "e": "Low-power wireless links have a short range, but anyone close enough, such as a visitor in a waiting room, can still connect when devices accept pairing without confirmation, so pairing should require a PIN or other approval. Short range limits who can attempt an attack; it does not stop an attacker who is nearby."
  },
  {
    "obj": "2.4",
    "t": "threat-actors",
    "x": "A marketing team signs up for an online file-sharing service using a manager's corporate credit card and uploads customer lists so an outside agency can reach them. IT learns of the service months later during an expense audit. Which attack surface does this create?",
    "o": [
      "Shadow IT",
      "Rogue device",
      "Unsupported product",
      "Stale credentials"
    ],
    "a": 0,
    "e": "Shadow IT is technology that a team adopts without IT's knowledge or approval, so it skips security review, change control and monitoring, and here it holds customer data that no one is protecting. A rogue device is unauthorized hardware attached to the network; nothing physical was added here, only an unapproved cloud service."
  },
  {
    "obj": "2.5",
    "t": "viruses-and-worms",
    "x": "After a user clicks a link in an email, EDR shows the browser starting PowerShell, which downloads a script and runs it entirely in memory. A new registry autostart entry repeats the same PowerShell command at each boot, and a full antivirus scan of the drive finds no malicious files. What does this activity indicate?",
    "o": [
      "Fileless malware",
      "Rootkit",
      "Logic bomb",
      "Worm"
    ],
    "a": 0,
    "e": "Fileless malware runs in memory through built-in tools such as PowerShell and writes no program file to disk, so file-based scans find nothing, and a registry autostart entry lets it start again after a reboot. A rootkit hides by modifying the operating system, often the kernel, which is a different technique from avoiding the file system."
  },
  {
    "obj": "2.5",
    "t": "other-malware-types",
    "x": "Two weeks after a database administrator is dismissed, the payroll tables are deleted overnight. Investigators find a scheduled job the administrator created that checked each night whether his account still existed and ran a delete command once the account was removed. What did the administrator plant?",
    "o": [
      "Logic bomb",
      "Trojan",
      "Rootkit",
      "Worm"
    ],
    "a": 0,
    "e": "A logic bomb lies dormant until a trigger condition occurs, here the removal of its author's account, and then runs its payload. A Trojan is malware disguised as legitimate software that a user chooses to install, while this was code an insider placed directly on the system to wait for a condition."
  },
  {
    "obj": "2.5",
    "t": "an-overview-of-malware",
    "x": "An employee installs a free PDF editor from a download site, and the editor works as advertised. Days later, EDR reports that the installer also added a remote access tool that contacts an external host every few minutes. No other computers show the tool. Which malware type does this describe?",
    "o": [
      "Trojan",
      "Worm",
      "Virus",
      "Logic bomb"
    ],
    "a": 0,
    "e": "A Trojan poses as legitimate software that the user chooses to install, while it carries a hidden payload such as a remote access tool. A worm spreads across the network on its own, but this software stayed on the one computer where the employee installed it."
  },
  {
    "obj": "2.5",
    "t": "physical-attacks",
    "x": "On Monday morning, staff at a branch office find pry marks on a rear fire exit door and a drilled-out lock on the server closet. The badge system shows no one badging in between Friday evening and Monday morning. Which physical attack do these indicators point to?",
    "o": [
      "Forced entry",
      "Tailgating",
      "Shoulder surfing",
      "Skimming"
    ],
    "a": 0,
    "e": "Forced entry means breaking through physical barriers such as doors, windows or locks, and pry marks and a drilled lock are its direct evidence. Tailgating is following an authorized person through a controlled door, which would have needed someone to badge in, and the logs show that no one did."
  },
  {
    "obj": "2.5",
    "t": "on-path-attacks",
    "x": "Users on one office subnet start seeing certificate warnings when they browse. A packet capture shows a single workstation sending a stream of unsolicited ARP replies that pair the default gateway's IP address with that workstation's MAC address. Which attack is under way?",
    "o": [
      "On-path attack by spoofing the gateway",
      "DNS cache poisoning on the local resolver",
      "Distributed denial-of-service attack",
      "Replay of captured gateway traffic"
    ],
    "a": 0,
    "e": "Forged ARP replies make other hosts send gateway traffic to the attacker's MAC address, which places the attacker on the path between users and the network, and the certificate warnings appear when it tries to intercept HTTPS sessions. DNS cache poisoning changes the IP address returned for a name, but these forged messages change the MAC address mapped to an IP address on the local subnet."
  },
  {
    "obj": "2.5",
    "t": "cryptographic-attacks",
    "x": "On a coffee shop's Wi-Fi network, a user types a credit union's web address without https. The page loads over plain HTTP with no warning, while a nearby laptop relays the user's traffic and keeps its own HTTPS session with the credit union. Which attack is this?",
    "o": [
      "Protocol downgrade",
      "DNS cache poisoning",
      "Session replay",
      "Password spraying"
    ],
    "a": 0,
    "e": "Stripping HTTPS so the victim talks plain HTTP while the attacker holds the encrypted session with the real site is a protocol downgrade, and it exposes everything the user sends, including credentials. DNS cache poisoning would send the user to a different server's address; here the user reaches the real site through a relay that removed the encryption."
  },
  {
    "obj": "2.5",
    "t": "dns-attacks",
    "x": "Customers in several countries report that a company's website now shows a fake sign-in page. The company's web servers are unchanged, public lookups of its domain return an IP address the company does not own, and the account used to manage the domain shows a recent sign-in from an unfamiliar location. What is the most likely cause?",
    "o": [
      "An attacker took over the domain registration and changed its DNS records",
      "Malware changed the hosts file entry for the domain on each customer's computer",
      "An attacker poisoned the ARP caches on the web server subnet",
      "A botnet overloaded the web servers with a denial-of-service attack"
    ],
    "a": 0,
    "e": "Changing a domain's DNS records at the registrar redirects every visitor at once while the company's own servers stay untouched, and the unfamiliar sign-in points to a stolen registrar account. A modified hosts file affects only the one computer it is on, so it cannot explain customers in many countries seeing the same fake page."
  },
  {
    "obj": "2.5",
    "t": "phishing",
    "x": "An accounts payable clerk receives a call that caller ID shows as coming from the company's bank. The caller says a large outgoing transfer looks fraudulent and asks the clerk to confirm the company's online banking username and password so it can be stopped. Which attack is this?",
    "o": [
      "Vishing",
      "Smishing",
      "Whaling",
      "Quishing"
    ],
    "a": 0,
    "e": "Vishing is phishing by voice call, often with a spoofed caller ID that makes the call appear to come from a trusted organization such as a bank. Whaling targets senior executives, and the target here is an accounts payable clerk; smishing would arrive as a text message rather than a call."
  },
  {
    "obj": "2.5",
    "t": "impersonation-d2",
    "x": "A man in a copier service uniform tells a receptionist that the office manager reported a paper jam and asks to be shown to the print room, which is next to the server closet. No service ticket exists, and the office manager is on vacation this week. Which social engineering technique is he using?",
    "o": [
      "Impersonation",
      "Tailgating",
      "Shoulder surfing",
      "Whaling"
    ],
    "a": 0,
    "e": "Impersonation means posing as someone the target has reason to trust, here a service technician with a plausible job to do inside. Tailgating is following an authorized person through a secured door without permission, while this man openly asks to be let in under a false identity."
  },
  {
    "obj": "2.5",
    "t": "indicators-of-compromise",
    "x": "The identity platform records a successful sign-in to a sales manager's account from Chicago at 09:02 and another from Singapore at 09:40, each with the correct password on a different device. The manager is at her desk in Chicago. Which indicator of compromise does this show?",
    "o": [
      "Impossible travel",
      "Account lockout",
      "Log manipulation",
      "Excessive resource consumption"
    ],
    "a": 0,
    "e": "No one can travel from Chicago to Singapore in 38 minutes, so successful sign-ins from both places in that time show that someone else holds the manager's password. Account lockout comes from repeated failed sign-ins, and both of these sign-ins succeeded."
  },
  {
    "obj": "2.5",
    "t": "indicators-of-compromise",
    "x": "While examining a compromised server, an analyst sees that its security log has no entries between 01:10 and 03:45 on the night of the intrusion. The server ran normally all night and logs security events every few seconds at other times. What does this gap most likely indicate?",
    "o": [
      "An attacker removed records to hide activity",
      "The server restarted for scheduled updates",
      "The log rotated and was archived on schedule",
      "The server's clock drifted during the night"
    ],
    "a": 0,
    "e": "A hole in a log covering a period when the system was running is a classic sign of log manipulation, because attackers delete the entries that record what they did. Scheduled log rotation moves entries into an archive file; it does not leave a gap in the record while the system keeps working."
  },
  {
    "obj": "2.5",
    "t": "indicators-of-compromise",
    "x": "A file server that normally sends about 2 GB a day to the internet sends 180 GB between 02:00 and 04:00 to a single address in a cloud hosting range. No backups, updates or replication jobs run at that hour. What does this most likely indicate?",
    "o": [
      "Data is being exfiltrated from the server",
      "The server is the target of a DDoS attack",
      "The server is downloading a large update",
      "A worm on the server is scanning internal hosts"
    ],
    "a": 0,
    "e": "A large, unexplained outbound transfer at an unusual hour to an outside host is excessive resource consumption that points to data exfiltration. A DDoS attack floods its target with inbound traffic, but this server is sending data out, not receiving it."
  },
  {
    "obj": "2.5",
    "t": "application-attacks",
    "x": "A web server's access log shows dozens of requests such as /download?file=../../../../etc/shadow from one external address, and several of them returned HTTP 200 responses. Which attack do these entries indicate?",
    "o": [
      "Directory traversal",
      "Buffer overflow",
      "Injection",
      "Request forgery"
    ],
    "a": 0,
    "e": "Sequences of ../ move up out of the web application's folder toward system files, which is directory traversal, and the 200 responses suggest that some requests succeeded. Injection inserts commands or query syntax that the application then runs, while these requests only change a file path."
  },
  {
    "obj": "2.5",
    "t": "application-attacks",
    "x": "A customer stays signed in to an online store while reading a forum in another tab. A forum post contains a hidden image whose address is the store's change-email link with an attacker's address in it, and the email on the customer's store account changes without any action on their part. Which attack is this?",
    "o": [
      "Cross-site request forgery",
      "Session replay",
      "Directory traversal",
      "Privilege escalation"
    ],
    "a": 0,
    "e": "The forum page made the customer's own browser send a request to the store, and the browser attached the store's session cookie, so the store accepted it as genuine; this is cross-site request forgery. A session replay reuses session data that an attacker captured, but the attacker here never saw the customer's session."
  },
  {
    "obj": "2.5",
    "t": "application-attacks",
    "x": "A company directory search page inserts whatever the user types into the name field directly into an LDAP filter. A tester enters a name made of closing parentheses and filter operators, and the page returns every account in the directory, including service accounts the search normally hides. Which attack has the tester demonstrated?",
    "o": [
      "Injection",
      "Buffer overflow",
      "Directory traversal",
      "Replay"
    ],
    "a": 0,
    "e": "The input changed the structure of the LDAP query itself instead of being treated as data, which is injection, and validating and escaping input prevents it. Directory traversal uses sequences such as ../ to reach files outside a web server's folders and has nothing to do with queries against a directory service."
  },
  {
    "obj": "2.5",
    "t": "password-attacks",
    "x": "Over three hours, the sign-in logs show one attempt against each of 600 user accounts, all from a small range of IP addresses and spaced to stay under the lockout threshold. Most attempts fail, but a handful succeed. Which attack is this?",
    "o": [
      "Password spraying",
      "Brute force attack",
      "Replay attack",
      "Offline password cracking"
    ],
    "a": 0,
    "e": "Password spraying tries one or two common passwords against many accounts, so no single account collects enough failures to lock. A brute force attack against one account makes many guesses in a row and would trip the lockout threshold quickly."
  },
  {
    "obj": "3.1",
    "t": "cloud-infrastructures",
    "x": "A company moves its order-processing servers from its own data center to virtual machines rented from an infrastructure as a service provider. An audit later finds that the guest operating systems are six months behind on security patches. Under the cloud responsibility matrix, who is responsible for patching them?",
    "o": [
      "The company, because the customer manages the OS in this model",
      "The provider, because it owns and maintains the physical hosts",
      "The provider, because it runs the hypervisor beneath each VM",
      "The company and the provider equally, because every layer is shared"
    ],
    "a": 0,
    "e": "In infrastructure as a service, the provider secures the facilities, physical hosts and hypervisor, while the customer installs, patches and hardens the operating systems and everything above them. Owning the physical hosts makes the provider responsible for that layer only; the operating system becomes the provider's job in PaaS and SaaS, not in IaaS."
  },
  {
    "obj": "3.1",
    "t": "cloud-infrastructures",
    "x": "An incident review finds that a company's production and staging cloud environments drifted apart because engineers changed firewall settings by hand in the provider's console. The company wants every environment built from the same reviewed definitions kept under version control. Which approach should it adopt?",
    "o": [
      "Infrastructure as code",
      "Serverless architecture",
      "Microservices",
      "Multicloud deployment"
    ],
    "a": 0,
    "e": "Infrastructure as code describes servers, networks and firewall rules in files that are reviewed, versioned and deployed the same way every time, which removes the drift that manual console changes create. Microservices split an application into independent services, but they do not control how the underlying infrastructure is configured."
  },
  {
    "obj": "3.1",
    "t": "cloud-infrastructures",
    "x": "A retailer rewrites its photo-resizing feature as small functions that its cloud provider runs only when a customer uploads an image. The security team asks how this serverless design changes its own responsibilities. Which statement is most accurate?",
    "o": [
      "The provider runs the servers; the team secures the code and its permissions",
      "The team must now patch the operating system under each function",
      "The team must install endpoint protection inside each function instance",
      "The provider becomes responsible for logic flaws in the function code"
    ],
    "a": 0,
    "e": "In a serverless model the provider runs and patches the servers and operating systems, so the customer's security work shifts to the function code, its configuration and the permissions it is granted. The provider does not take on flaws in the customer's own code, so an injection bug in a function remains the retailer's to find and fix."
  },
  {
    "obj": "3.1",
    "t": "cloud-infrastructures",
    "x": "A bank splits its monolithic online banking application into separate services for sign-in, payments and statements, each running in its own cloud instance behind an API gateway. A serious flaw is later found in the statements service. Which security benefit does this architecture provide here?",
    "o": [
      "The flawed service can be isolated and patched without redeploying the others",
      "The API gateway removes the need for authentication between the services",
      "All services share one set of security controls, so one fix covers them all",
      "The API gateway hides the flawed service from attackers until it is fixed"
    ],
    "a": 0,
    "e": "Microservices are deployed independently, so a vulnerable service can be isolated, patched and redeployed while the rest of the application keeps running, and each service can carry its own security controls. An API gateway does not hide a flaw from attackers who send requests through it, and one shared set of controls describes the monolithic design the bank moved away from."
  },
  {
    "obj": "3.1",
    "t": "network-infrastructure-concepts",
    "x": "A hosting provider separates its customers with VLANs on shared switches. A new government customer requires that no network device carrying its traffic be shared with any other customer, so that a configuration mistake on a shared switch cannot expose it. Which approach meets this requirement?",
    "o": [
      "Physical segmentation with dedicated switches",
      "Logical segmentation with a dedicated VLAN",
      "Host-based firewalls on each of its servers",
      "An access control list on the shared switches"
    ],
    "a": 0,
    "e": "Physical segmentation gives the customer its own switches, so its traffic never shares hardware with other customers and a mistake on another switch cannot reach it. A dedicated VLAN is logical segmentation on the same shared hardware, which is the arrangement the customer has ruled out."
  },
  {
    "obj": "3.1",
    "t": "network-infrastructure-concepts",
    "x": "A power company's operational technology network controls its generating turbines, and a compromise could cause physical damage and long outages. The network has no business need to exchange data with any other network. Which design gives it the strongest protection from network-based attacks?",
    "o": [
      "An air gap",
      "A VLAN with an access list",
      "A screened subnet",
      "A site-to-site VPN"
    ],
    "a": 0,
    "e": "An air gap physically separates the OT network from every other network, so there is no network path for an attacker to use, which suits systems that never need to exchange data. A dedicated VLAN with an access list is logical segmentation on shared hardware, so a misconfiguration or a compromised switch could still open a path."
  },
  {
    "obj": "3.1",
    "t": "other-infrastructure-concepts",
    "x": "A defense contractor wants to inspect every server, decide exactly when each change is made and keep all hardware inside its own buildings, so it plans to keep a new system on-premises rather than use a cloud provider. Which trade-off comes with this choice?",
    "o": [
      "Full responsibility for the staff, hardware and facilities that secure it",
      "Physical security of the servers handled by the hardware vendor",
      "Lower upfront cost than a comparable cloud service",
      "Faster scaling than a cloud service when demand suddenly grows"
    ],
    "a": 0,
    "e": "On-premises infrastructure gives an organization full control over its systems and changes, but it must supply the people, equipment and data center space to secure them. It usually costs more up front and scales more slowly than a cloud service, because new capacity has to be bought and installed."
  },
  {
    "obj": "3.1",
    "t": "other-infrastructure-concepts",
    "x": "A company consolidates twelve physical servers, each with its own operating system, onto one hypervisor host as twelve virtual machines. Which security task still applies to each of the twelve systems after the move?",
    "o": [
      "Patching and hardening each guest operating system",
      "Patching only the hypervisor, which updates every guest",
      "Relying on the hypervisor in place of host-based firewalls",
      "Replacing endpoint protection with hypervisor snapshots"
    ],
    "a": 0,
    "e": "Each virtual machine runs its own guest operating system, so every guest still needs its own patches, hardening and endpoint controls in addition to a secured hypervisor. Patching only the hypervisor protects the virtualization layer but leaves the vulnerabilities in each guest operating system untouched."
  },
  {
    "obj": "3.1",
    "t": "other-infrastructure-concepts",
    "x": "A hotel installs internet-connected thermostats, door sensors and smart lighting in every guest room. The vendor releases firmware updates rarely, and the devices accept only a short PIN for administration. Which design choice best limits the risk these devices pose to the hotel's business systems?",
    "o": [
      "Place the devices on an isolated network segment",
      "Require a longer PIN on every device",
      "Install endpoint protection agents on the devices",
      "Scan the devices weekly for vulnerabilities"
    ],
    "a": 0,
    "e": "IoT devices often come from manufacturers with limited security expertise and receive few updates, so placing them on their own segment keeps an exploited device from reaching business systems. A longer PIN makes the administration page harder to guess, but it does nothing about firmware flaws the vendor never patches, and one exploited device could still reach the business network."
  },
  {
    "obj": "3.1",
    "t": "other-infrastructure-concepts",
    "x": "A small company's single firewall is a single point of failure. A consultant proposes a second firewall that takes over automatically, which would double hardware and support costs. The company's only internet-facing service is a brochure website that could be offline for a day without serious harm. Which decision is most reasonable?",
    "o": [
      "Accept the downtime risk, since the added cost outweighs the impact",
      "Add the second firewall, since perimeter devices need high availability",
      "Keep a spare firewall on a shelf, which gives the same uptime for less",
      "Load balance the website, which removes the need for a firewall pair"
    ],
    "a": 0,
    "e": "High availability adds cost for extra hardware, licensing and support, so an organization weighs that cost against the impact of downtime and can accept the risk for a low-impact service such as this one. A spare firewall kept on a shelf is redundancy rather than high availability, because someone must install and configure it before traffic flows again."
  },
  {
    "obj": "3.1",
    "t": "states-of-data",
    "x": "A company based in one country plans to move its customer records to a cloud region in another country because storage there costs less. Its legal team raises a concern about the move. What is the most likely concern?",
    "o": [
      "The records become subject to the laws of the country where they are stored",
      "The records can no longer be encrypted at rest by the cloud provider",
      "The provider takes legal ownership of records stored in that country",
      "The provider's responsibility matrix no longer covers the records"
    ],
    "a": 0,
    "e": "Data sovereignty means data is subject to the laws of the country where it is stored, so that country's regulations and court orders can reach the records, and some laws restrict where certain data may be kept. Hosting data with a provider does not transfer ownership; the company remains the data owner wherever the records are stored."
  },
  {
    "obj": "3.1",
    "t": "infrastructure-considerations",
    "x": "A ticketing site grows from four web servers to forty during a major concert sale, then shrinks back afterward. A review finds that the added servers never sent logs to the SIEM and were missing the endpoint agent. What does this show about scalability as an architecture consideration?",
    "o": [
      "Security controls must extend to every resource that is added",
      "Scaling out weakens security, so capacity should stay fixed",
      "Added servers inherit their controls from the load balancer",
      "Short-lived servers do not need monitoring or endpoint agents"
    ],
    "a": 0,
    "e": "Scalability lets an application grow to meet demand, but security tools such as log forwarding and endpoint protection must be extended to each new resource, ideally as part of the same automated build. Servers do not inherit endpoint agents or log settings from the load balancer in front of them; each instance needs its own configuration."
  },
  {
    "obj": "3.2",
    "t": "secure-infrastructures",
    "x": "A company's public web servers sit in a screened subnet. A new application needs a database of customer orders, which the web servers will query. Where should the database server be placed?",
    "o": [
      "In an internal zone that accepts queries from the web servers",
      "In the screened subnet beside the web servers",
      "On the internet side of the perimeter firewall",
      "In the zone that holds the employee workstations"
    ],
    "a": 0,
    "e": "Security zones group systems by trust, and a database of customer orders belongs in an internal zone where firewall rules let only the web servers reach it. Placing it in the screened subnet would expose it to the same internet-facing risk as the web servers, leaving the data one compromised server or misconfigured rule away from outsiders."
  },
  {
    "obj": "3.2",
    "t": "secure-infrastructures",
    "x": "A company wants partners to send it large files. One design opens a new inbound port on the perimeter firewall to an internal file server. The other has partners upload through an existing HTTPS portal that already faces the internet and is hardened and monitored. Why does the security team prefer the portal design?",
    "o": [
      "It adds no new entry point to the attack surface",
      "It places the file server in the partners' security zone",
      "It removes the need to authenticate partner uploads",
      "It encrypts the files at rest on the internal file server"
    ],
    "a": 0,
    "e": "The attack surface is the sum of the ways an attacker can reach a system, and reusing a portal that is already hardened and monitored avoids opening another inbound path that must be secured and watched. HTTPS protects files while they travel, not after they are stored, so it does not provide encryption at rest on the server."
  },
  {
    "obj": "3.2",
    "t": "secure-infrastructures",
    "x": "A company leases two floors of a shared office building, and the network cable between its floors runs through a riser closet that other tenants' contractors can open. The company cannot control access to the closet. Which measure protects the confidentiality of data on that link if someone taps the cable?",
    "o": [
      "Encrypt the traffic sent across the link",
      "Assign the link to a dedicated VLAN",
      "Enable MAC filtering on the switch ports",
      "Run a second cable as a redundant path"
    ],
    "a": 0,
    "e": "A tap copies traffic straight off the cable, so encrypting the data, for example with an IPsec tunnel between the floors or application-level encryption, keeps captured traffic unreadable. A dedicated VLAN separates traffic logically on the switches, but frames read from a tapped cable are still in plain text."
  },
  {
    "obj": "3.2",
    "t": "firewall-types-d3",
    "x": "An online store must meet a payment card requirement to protect its checkout application from SQL injection and cross-site scripting. Its perimeter firewall already filters traffic by port. What should the company add, and where?",
    "o": [
      "A web application firewall in front of the checkout servers",
      "A second port-based firewall in front of the checkout servers",
      "A web application firewall in front of employee workstations",
      "An access control list on the core switch near the database"
    ],
    "a": 0,
    "e": "A web application firewall inspects HTTP and HTTPS input and blocks malicious requests such as SQL injection before they reach the application, so it belongs directly in front of the checkout servers, and PCI DSS can require one for payment applications. A second port-based firewall would see the same permitted HTTPS port as the first and would not inspect what the requests contain."
  },
  {
    "obj": "3.2",
    "t": "network-appliances",
    "x": "A company's load balancer terminates TLS for its web farm and forwards decrypted requests to the web servers. The security team wants a network sensor that can read the content of client requests without decrypting anything itself. Where should the sensor collect traffic?",
    "o": [
      "Between the load balancer and the web servers",
      "Between the internet router and the load balancer",
      "On the internet side of the perimeter firewall",
      "On the management network for the load balancer"
    ],
    "a": 0,
    "e": "Because the load balancer offloads TLS decryption, requests travel in plain text only on the segment between it and the web servers, so a sensor placed there can inspect their content. A sensor between the internet router and the load balancer sees only encrypted TLS traffic, which it cannot read without the keys."
  },
  {
    "obj": "3.2",
    "t": "intrusion-prevention",
    "x": "A hospital places an intrusion prevention system inline between its internet firewall and its patient portal. Leadership rules that keeping the portal available to patients comes first, even during an IPS failure. How should the IPS be configured to behave when it fails?",
    "o": [
      "Pass traffic through without inspection until it recovers",
      "Block all traffic on the link until it recovers",
      "Block only new connections to the portal until it recovers",
      "Send traffic to an IDS that blocks attacks until it recovers"
    ],
    "a": 0,
    "e": "An inline device that fails open keeps passing traffic without inspection when it crashes, which preserves availability at the cost of security during the outage, matching leadership's decision. Blocking all traffic until recovery is the fail-closed behavior, which favors security and would cut patients off from the portal."
  },
  {
    "obj": "4.1",
    "t": "port-security",
    "x": "Visitors in a company's lobby and conference rooms can plug laptops into wall jacks and get full network access. The company wants each jack to pass traffic only after the user or device authenticates against the corporate directory. What should it configure on the switches?",
    "o": [
      "802.1X port-based network access control",
      "Static IP addresses for authorized laptops",
      "A separate VLAN for every wall jack",
      "DHCP disabled on ports serving those jacks"
    ],
    "a": 0,
    "e": "802.1X keeps a switch port from passing user traffic until the connected user or device authenticates, with the switch relaying credentials to an authentication server tied to the directory. Static IP addresses do not authenticate anything, because a visitor can type the same address into a laptop by hand."
  },
  {
    "obj": "3.2",
    "t": "secure-communication",
    "x": "A company opens a branch office and wants every device there to reach servers at headquarters over the internet without installing software on the devices. All traffic between the two sites must be encrypted. Which solution fits?",
    "o": [
      "A site-to-site IPsec tunnel between the two firewalls",
      "A remote access VPN client on each branch device",
      "An always-on VPN profile on each branch laptop",
      "HTTPS on every web application at headquarters"
    ],
    "a": 0,
    "e": "A site-to-site VPN uses the firewalls or routers at each location as tunnel endpoints, so all traffic between the offices is encapsulated and encrypted with no software on the branch devices. A remote access VPN client also encrypts traffic, but it must be installed and run on every device, which the company wants to avoid."
  },
  {
    "obj": "3.2",
    "t": "secure-communication",
    "x": "Field engineers often work from customer sites whose firewalls block all outbound traffic except HTTPS, and their IPsec VPN connections fail there. Which change lets them keep reaching the corporate network securely?",
    "o": [
      "An SSL/TLS VPN that runs over TCP port 443",
      "IPsec in transport mode instead of tunnel mode",
      "Remote desktop exposed directly to the internet",
      "A site-to-site VPN from each customer's firewall"
    ],
    "a": 0,
    "e": "An SSL/TLS VPN uses the same TCP port 443 as HTTPS, so it passes through firewalls that allow web traffic while still encrypting the session. IPsec in transport mode changes which parts of each packet are protected, but it is still IPsec traffic, which the customer firewalls block."
  },
  {
    "obj": "3.2",
    "t": "secure-protocols",
    "x": "A payroll company receives employee files from its clients through an FTP server, and a packet capture shows client passwords and file contents in clear text. The company wants clients to keep a familiar file transfer workflow. Which change addresses the problem?",
    "o": [
      "Move transfers to SFTP, which runs inside an encrypted SSH session",
      "Keep FTP and require longer passwords that change every 30 days",
      "Move transfers to TFTP, which uses UDP and needs no client login",
      "Accept uploads through an HTTP form on the company website"
    ],
    "a": 0,
    "e": "SFTP carries logins and file contents inside an SSH connection, so both are encrypted in transit while clients keep a familiar transfer process. Longer FTP passwords are still sent in clear text, so anyone capturing the traffic can read them."
  },
  {
    "obj": "3.2",
    "t": "access-controls-d3",
    "x": "A backup application runs under a service account that belongs to the domain administrators group because that was easiest during installation. The software only needs to read files on three file servers and write to one backup share. What should the administrator do?",
    "o": [
      "Grant only those read and write rights and remove the admin membership",
      "Keep the admin membership but give the account a longer password",
      "Convert the service account into an interactive user account",
      "Rename the account so attackers cannot recognize its purpose"
    ],
    "a": 0,
    "e": "Least privilege gives an account only the permissions its job requires, so the service account should hold read rights on the three file servers and write rights on the backup share and nothing more. A longer password makes the account harder to guess, but anyone who compromises the backup application would still inherit full domain administrator rights."
  },
  {
    "obj": "3.2",
    "t": "access-controls-d3",
    "x": "A systems administrator reads email and browses the web while signed in with an account that has full administrative rights on every server. The security team asks the administrator to use a standard account for daily work and a separate account only for administration. What is the main benefit?",
    "o": [
      "Malware from a phishing email runs with standard rights, not admin rights",
      "Phishing emails can no longer reach the administrator's inbox",
      "The admin account can skip MFA, since it is used less often",
      "It satisfies separation of duties for the administrator"
    ],
    "a": 0,
    "e": "Least privilege applies to administrators too, so doing daily work under a standard account means malware launched from an email or website runs with limited rights instead of control over every server. Separation of duties splits a task between different people, so one person holding two accounts does not provide it."
  },
  {
    "obj": "3.3",
    "t": "data-types-and-classifications",
    "x": "A hospital classifies its medication-dispensing schedule so that systems holding it get redundant servers and around-the-clock monitoring, because nurses cannot do their work if it is unavailable. The schedule is not secret and contains no patient names. Which classification best fits this data?",
    "o": [
      "Critical",
      "Confidential",
      "Restricted",
      "Sensitive"
    ],
    "a": 0,
    "e": "Critical data must always be available, so its classification drives uptime controls such as redundancy and monitoring rather than secrecy. Confidential data needs added access controls to keep it private, which is not the concern for a schedule that is not secret."
  },
  {
    "obj": "3.3",
    "t": "data-types-and-classifications",
    "x": "A retailer that sells only within the United States begins storing customers' card numbers so they can check out faster on return visits. Which standard sets the security requirements the retailer must now meet for that data?",
    "o": [
      "PCI DSS",
      "HIPAA",
      "GDPR",
      "NIST CSF"
    ],
    "a": 0,
    "e": "The Payment Card Industry Data Security Standard governs how merchants store, process and transmit cardholder data, so it applies once the retailer keeps card numbers. HIPAA protects health information held by health care organizations and their business associates, not payment card data."
  },
  {
    "obj": "3.3",
    "t": "states-of-data",
    "x": "Malware on a pharmacy's checkout terminals reads card numbers from memory while the payment application processes them. The pharmacy already encrypts card data on disk and across its network. Why did that encryption fail to stop the attack?",
    "o": [
      "Data must be readable in memory while it is being processed",
      "Disk encryption keys are held in memory by the application",
      "Network encryption ends at the store's perimeter firewall",
      "Card data on disk was hashed rather than encrypted"
    ],
    "a": 0,
    "e": "Data in use sits in memory and the processor in readable form while an application works on it, so encryption at rest and in transit does not protect it at that moment, and memory-scraping malware targets exactly that state. Where network encryption ends affects data in transit, but these attackers read the card numbers from the terminals' memory, not from the network."
  },
  {
    "obj": "3.3",
    "t": "protecting-data",
    "x": "A ride-hailing app lets riders pay without the real card number ever being stored in the app or sent to drivers' phones. For each ride, a payment service issues a single-use substitute value that only it can map back to the card. Which technique is this?",
    "o": [
      "Tokenization",
      "Data masking",
      "Hashing",
      "Obfuscation"
    ],
    "a": 0,
    "e": "Tokenization replaces sensitive data with a token that has no value on its own, and only the token service can map it back to the real card number, so a captured token cannot be reused elsewhere. Hashing also produces a substitute value, but it is one-way, so the payment service could not recover the card number to charge it."
  },
  {
    "obj": "3.3",
    "t": "obfuscation-d3",
    "x": "Help desk agents at an insurer verify callers using the last four digits of their Social Security number, but agents should never see the full number. The claims system still stores and uses the complete value. Which technique should the help desk screen apply?",
    "o": [
      "Data masking",
      "Tokenization",
      "Hashing",
      "Encryption at rest"
    ],
    "a": 0,
    "e": "Data masking hides part of a value when it is displayed, such as all but the last four digits, while the complete value stays available to the systems that need it. Tokenization swaps the stored value itself for a substitute, but the requirement here is only to limit what agents see on screen."
  },
  {
    "obj": "3.3",
    "t": "protecting-data",
    "x": "A defense supplier wants engineers to open design files on company laptops only while the laptops are inside its two facilities. When a laptop's reported location is anywhere else, access to those files should be blocked. Which control fits?",
    "o": [
      "Geofencing",
      "Time-of-day restrictions",
      "Data masking",
      "Tokenization"
    ],
    "a": 0,
    "e": "Geofencing uses location data such as GPS, IP subnet or nearby Wi-Fi networks to allow or deny access based on where a device is, which matches blocking design files outside the facilities. Time-of-day restrictions limit when access is allowed, not where the device is."
  },
  {
    "obj": "3.3",
    "t": "protecting-data",
    "x": "Developers embed an API key in their web application's client-side script and run the script through an obfuscation tool before release. They tell the security team the key is now protected. Why does the security team disagree?",
    "o": [
      "Obfuscated code still runs, so its key can be recovered by analysis",
      "Obfuscation encrypts the key, but the decryption key is public",
      "Obfuscation hashes the key, so the API can no longer verify it",
      "Obfuscation applies only to stored data, not to running code"
    ],
    "a": 0,
    "e": "Obfuscation makes code or data hard for a person to read while it keeps working the same way, so anyone willing to analyze the script can still pull out the embedded key; it slows an attacker down but does not keep a secret safe. Obfuscation does not encrypt anything, so there is no decryption key involved."
  },
  {
    "obj": "3.3",
    "t": "hashing-and-digital-signatures-d3",
    "x": "A lab sends nightly result files to a partner hospital. The hospital wants a quick way to confirm that each file it receives is identical to the file the lab sent, without access to the lab's systems. Which method supports this?",
    "o": [
      "Comparing hashes made before and after the transfer",
      "Masking the sensitive fields in each file",
      "Tokenizing the patient identifiers in each file",
      "Geofencing the server that receives the files"
    ],
    "a": 0,
    "e": "A hash is a fixed-length digest that changes completely if any part of the input changes, so matching hashes computed by the lab and by the hospital show the file arrived unaltered. Tokenizing patient identifiers protects their confidentiality, but it says nothing about whether the rest of the file changed."
  },
  {
    "obj": "3.3",
    "t": "data-roles-and-responsibilities",
    "x": "After a breach of the HR system, auditors ask who was accountable for the employee records it held. The HR director set the records' classification and approved every access request, while IT staff ran the servers and backups. Which role made the HR director accountable?",
    "o": [
      "Data owner",
      "Data custodian",
      "Data processor",
      "Data subject"
    ],
    "a": 0,
    "e": "The data owner is the senior person accountable for a category of data, including its classification and who may use it, which describes the HR director. IT staff running the servers and backups act as data custodians, carrying out the protections the owner requires without holding that accountability."
  },
  {
    "obj": "3.3",
    "t": "data-roles-and-responsibilities",
    "x": "A hospital hires a transcription company to turn doctors' recorded notes into text. The hospital decides what is recorded and why, and the transcription company handles the recordings only as the hospital instructs. Which role does the hospital hold?",
    "o": [
      "Data controller",
      "Data processor",
      "Data custodian",
      "Data subject"
    ],
    "a": 0,
    "e": "The data controller decides why and how personal data is processed, which is the hospital's role, while the transcription company acts as the data processor on its instructions. A data custodian protects data day to day, for example by managing storage and access, but does not decide the purpose of processing."
  },
  {
    "obj": "3.3",
    "t": "data-roles-and-responsibilities",
    "x": "A school district's registrar decides which staff may view student records. The district's storage team keeps those records on encrypted volumes, runs the nightly backups and grants access exactly as the registrar approves. Which role does the storage team fill?",
    "o": [
      "Data custodian",
      "Data owner",
      "Data controller",
      "Data subject"
    ],
    "a": 0,
    "e": "A data custodian handles the day-to-day protection of data, such as storage, encryption, backups and enforcing access decisions, on behalf of the owner. The registrar, who decides who may view the records, is the data owner; the storage team carries out those decisions."
  },
  {
    "obj": "3.4",
    "t": "resiliency",
    "x": "A company runs its order database on three servers that share one storage array, are aware of each other and appear to applications as a single server. Its web tier uses a separate device that spreads requests across five web servers that do not know about each other. Which terms describe these two designs?",
    "o": [
      "Clustering for the database and load balancing for the web tier",
      "Load balancing for the database and clustering for the web tier",
      "Clustering for both the database and the web tier",
      "Load balancing for both the database and the web tier"
    ],
    "a": 0,
    "e": "Clustered servers are aware of each other, usually share storage and appear to clients as one system, which describes the database servers. A load balancer is a central device that distributes requests to servers that do not need to know about each other, so the web tier is load balanced rather than clustered."
  },
  {
    "obj": "3.4",
    "t": "resiliency",
    "x": "A regional insurer needs a recovery site it can bring online within a few days of a disaster. A fully mirrored facility is too expensive, and an empty building would take weeks to equip. Which option fits?",
    "o": [
      "A warm site",
      "A hot site",
      "A cold site",
      "A second rack in the primary data center"
    ],
    "a": 0,
    "e": "A warm site has some hardware and possibly some data in place, so it costs less than a hot site and can be ready in days rather than the weeks a cold site needs. A hot site mirrors the primary data center and is ready almost immediately, but that is the expensive option the insurer has ruled out."
  },
  {
    "obj": "3.4",
    "t": "resiliency",
    "x": "A coastal company's primary data center and its hot site are 15 miles apart. A hurricane floods the area and takes both sites offline for a week. Which change best addresses the weakness this event exposed?",
    "o": [
      "Relocate the hot site to a region far from the primary site",
      "Upgrade the hot site's UPS units to run for several hours",
      "Add a second internet provider at the primary data center",
      "Replicate data to the hot site more often during the day"
    ],
    "a": 0,
    "e": "Geographic dispersion places recovery sites far enough apart that one regional event, such as a hurricane or flood, is unlikely to affect both, which is an environmental consideration when choosing a site. More frequent replication keeps the hot site's data current, but it does not help when the same storm takes the hot site offline."
  },
  {
    "obj": "3.4",
    "t": "resiliency",
    "x": "A streaming service runs entirely with one cloud provider. When that provider suffers a widespread outage, the service is down for hours, and the board asks for a design in which no single provider's outage stops the service. Which strategy meets this goal?",
    "o": [
      "A multicloud architecture",
      "Additional availability zones",
      "Operating system platform diversity",
      "Deployment across multiple regions"
    ],
    "a": 0,
    "e": "A multicloud design spreads the service across more than one provider, so an outage or security problem at one provider does not take everything down. Additional availability zones or regions protect against a failure in one data center or area, but the service still depends on that single provider."
  },
  {
    "obj": "3.4",
    "t": "infrastructure-considerations",
    "x": "An online tax-filing service sees ten times its normal traffic in the week before the filing deadline and light traffic the rest of the year. It wants cloud instances added automatically when CPU load climbs and removed when demand falls, so it pays only for what it uses. Which capability provides this?",
    "o": [
      "Autoscaling",
      "Load balancing",
      "Clustering",
      "Failover"
    ],
    "a": 0,
    "e": "Autoscaling adds instances when a metric such as CPU load crosses a threshold and removes them when demand drops, which keeps the service responsive during peaks without paying for idle capacity. A load balancer spreads requests across the instances that already exist, but it does not create or remove them."
  },
  {
    "obj": "3.4",
    "t": "backups",
    "x": "During a quarterly test, an administrator restores the customer database from last night's backup to an isolated server, and the files restore without errors. The test plan requires one more check before the test can be marked successful. What should that check confirm?",
    "o": [
      "The application can open and use the restored data",
      "The backup job log for that night shows no warnings",
      "The backup media is labeled with the correct date",
      "The restored files have the same names as the originals"
    ],
    "a": 0,
    "e": "Restoration testing proves that backups can be turned back into working systems, so the test is complete only when the application can open and use the restored data, not when files copy back without errors. A backup job log with no warnings shows that the backup ran, but it does not prove that the data can be restored and used."
  },
  {
    "obj": "3.4",
    "t": "recovery-testing",
    "x": "A retailer connects its headquarters to two internet providers through separate routers. It wants to prove that if the primary link goes down, traffic moves to the secondary link on its own and store systems keep working. Which test should it schedule?",
    "o": [
      "Failover test",
      "Tabletop exercise",
      "Backup restoration test",
      "Phishing simulation"
    ],
    "a": 0,
    "e": "A failover test confirms that redundant components take over when a primary component fails, ideally automatically and without users noticing, which is what taking down the primary link would show. A tabletop exercise walks through the plan in discussion only, so it would not prove that the routers move traffic on their own."
  },
  {
    "obj": "3.4",
    "t": "power-resiliency",
    "x": "A small data center installs a diesel generator as its only backup power source. During a test, the utility feed is cut, and every server reboots even though the generator is carrying the load about a minute later. What would have prevented the reboots?",
    "o": [
      "A UPS to carry the load until the generator takes over",
      "A larger generator with more fuel capacity",
      "A surge protector on each server's power cord",
      "A second generator on the same transfer switch"
    ],
    "a": 0,
    "e": "A generator needs time to start and stabilize, so a UPS supplies battery power during that gap and the servers never lose power; the generator then runs the load for as long as it has fuel. A larger generator would run longer, but it would start no faster, so the servers would still lose power during the gap."
  },
  {
    "obj": "3.4",
    "t": "business-impact-analysis-d3",
    "x": "After an outage review, a clinic's leaders decide its scheduling system must be running again within four hours of a failure and must never lose more than 15 minutes of appointment changes. Which statement about the 15-minute limit is correct?",
    "o": [
      "It is the RPO, and it sets how often data must be backed up",
      "It is the RTO, and it sets how often data must be backed up",
      "It is the RPO, and it sets how fast the system must be restored",
      "It is the MTTR, and it sets how often data must be backed up"
    ],
    "a": 0,
    "e": "The recovery point objective is the maximum acceptable data loss measured in time, so a 15-minute RPO means backups or replication must capture changes at least every 15 minutes. The recovery time objective is the four-hour limit on downtime, a separate requirement from how much data can be lost."
  },
  {
    "obj": "3.4",
    "t": "business-impact-analysis-d3",
    "x": "A company is choosing between two switch models. Model A fails on average once every 50,000 hours of operation, and Model B once every 80,000 hours. The company also plans a support contract that delivers replacement parts within two hours. Which statement is correct?",
    "o": [
      "Model B has the higher MTBF, and the contract lowers MTTR",
      "Model A has the higher MTBF, and the contract lowers MTTR",
      "Model B has the higher MTBF, and the contract raises MTBF",
      "Model B has the higher MTTR, and the contract lowers MTBF"
    ],
    "a": 0,
    "e": "Mean time between failures is the average operating time before a failure, so Model B's 80,000 hours is the higher MTBF and means fewer outages. Mean time to repair is the average time to restore a failed component, and faster parts delivery shortens it without changing how often the switch fails."
  },
  {
    "obj": "3.4",
    "t": "capacity-planning",
    "x": "A company will move 2,000 office employees to remote work next month. Its VPN concentrator is licensed for 600 simultaneous sessions, and three technicians staff its help desk. Which activity should come before the move?",
    "o": [
      "Capacity planning for the expected demand",
      "Failover testing of the VPN concentrator",
      "A tabletop exercise for a VPN outage",
      "A business impact analysis of remote work"
    ],
    "a": 0,
    "e": "Capacity planning matches resources to expected demand, and both the concentrator's session limit and the help desk's staffing fall well short of 2,000 remote users. Failover testing shows whether a backup concentrator takes over when the primary fails, but it adds no capacity for the new demand."
  },
  {
    "obj": "4.1",
    "t": "hardening-techniques",
    "x": "A sales manager's laptop, which holds customer contracts, is stolen from a car while powered off. The thief removes the drive and connects it to another computer. Which hardening measure, applied in advance, would keep the contracts unreadable?",
    "o": [
      "Full disk encryption",
      "A host-based firewall",
      "Current operating system patches",
      "Removal of unneeded applications"
    ],
    "a": 0,
    "e": "Full disk encryption protects every file on the drive at rest, so a drive moved to another computer cannot be read without the key. A host-based firewall filters network traffic to a running system; it does nothing for a drive that has been removed and read offline."
  },
  {
    "obj": "4.1",
    "t": "hardening-techniques",
    "x": "A security team wants software on each database server that watches for buffer overflow attempts and unexpected changes to system settings, and stops the offending process before the change completes. Which control fits this requirement?",
    "o": [
      "Host-based intrusion prevention system",
      "Host-based firewall",
      "Network-based intrusion detection system",
      "Full disk encryption"
    ],
    "a": 0,
    "e": "A host-based intrusion prevention system runs on the server itself, where it can see process behavior such as buffer overflow attempts and changes to system settings, and it can block them. A network-based intrusion detection system sees only traffic on the wire and alerts without blocking, so it cannot stop a local change on the server."
  },
  {
    "obj": "4.1",
    "t": "mitigation-techniques",
    "x": "When an employee's laptop connects to the office network, a posture check finds that its antivirus signatures are six weeks old and two security patches are missing. What should the network access control system do with the laptop?",
    "o": [
      "Place it on a quarantine VLAN with access only to update servers",
      "Grant full access and send the employee a reminder email",
      "Disable the employee's directory account until IT reviews it",
      "Erase the laptop remotely and reimage it from the baseline"
    ],
    "a": 0,
    "e": "Isolating a noncompliant device on a quarantine or remediation VLAN lets it reach only the servers it needs to update, and NAC checks it again once it is fixed. Granting full access defeats the purpose of the posture check, because the out-of-date laptop would sit on the same network as everything else."
  },
  {
    "obj": "4.1",
    "t": "segmentation-and-access-control",
    "x": "A retailer runs its point-of-sale terminals, office PCs, and guest Wi-Fi on one flat network. Its PCI DSS assessor says every system on that network is in scope for the card data requirements. Which change would most reduce the number of systems in scope?",
    "o": [
      "Segmenting the card systems from the rest of the network",
      "Antivirus on every point-of-sale terminal",
      "Multifactor authentication for every network sign-in",
      "Full disk encryption on every office PC"
    ],
    "a": 0,
    "e": "Segmentation isolates the systems that store, process, or transmit card data, so systems on other segments can fall outside the assessment when traffic between them is controlled. Encrypting office PCs or adding MFA improves security, but those systems stay on the same flat network and remain in scope."
  },
  {
    "obj": "4.1",
    "t": "segmentation-and-access-control",
    "x": "A company lets employees install most software they need, but attackers have recently used a specific free remote-access tool to control compromised workstations. The security team wants to stop that one tool from running while everything else keeps working. Which control should it use?",
    "o": [
      "An application block list",
      "An application allow list",
      "A sandbox for new software",
      "Code signing for internal tools"
    ],
    "a": 0,
    "e": "A block list names specific applications that may not run and allows everything else, which matches a policy that targets one known tool. An application allow list would stop the remote-access tool too, but it would also block every program not on the approved list, which this company does not want."
  },
  {
    "obj": "4.1",
    "t": "deception-and-disruption",
    "x": "A company adds a dozen fictitious customers, each with a unique email address that no real person uses, to its customer database. Months later, one of those addresses starts receiving phishing messages. What did the fictitious records serve as?",
    "o": [
      "Honeytokens",
      "Honeyfiles",
      "Honeypots",
      "Honeynets"
    ],
    "a": 0,
    "e": "Honeytokens are traceable fake data, such as made-up database records or email addresses, that reveal when data has leaked and often where it came from. A honeyfile is a decoy file that raises an alert when someone opens it; these decoys are records inside a live database, and the leak showed up when someone outside the company used them."
  },
  {
    "obj": "4.1",
    "t": "endpoint-security",
    "x": "A company already runs EDR on its laptops. Analysts now want one platform that correlates endpoint activity with email, network, and cloud telemetry, so a phishing message, a malicious login, and an infected laptop appear as a single incident. Which solution fits?",
    "o": [
      "Extended detection and response",
      "Endpoint detection and response",
      "Host-based intrusion prevention",
      "Signature-based antivirus"
    ],
    "a": 0,
    "e": "Extended detection and response builds on EDR by correlating data from endpoints, email, network, and cloud sources, which reduces false alarms and speeds up investigations. Endpoint detection and response is what the company already has; it watches individual hosts closely but does not join their activity with the other sources."
  },
  {
    "obj": "4.1",
    "t": "wireless-security-settings",
    "x": "A company enables 802.1X on its wired network. When a laptop connects, the switch blocks all of its traffic except sign-in messages, forwards its credentials to an AAA server, and opens the port only after that server approves. Which 802.1X role does the switch play?",
    "o": [
      "Authenticator",
      "Supplicant",
      "Authentication server",
      "Identity provider"
    ],
    "a": 0,
    "e": "In 802.1X, the switch or wireless access point is the authenticator: it controls the port and relays credentials between the device and the AAA server. The supplicant is the software on the laptop that requests access, and the authentication server is the AAA server that makes the decision."
  },
  {
    "obj": "4.1",
    "t": "monitoring-data",
    "x": "A clinic wants to stop staff from copying files that contain patient record numbers to USB drives, while still letting them copy other files. Which solution meets this requirement?",
    "o": [
      "Endpoint DLP on each workstation",
      "Network DLP at the internet gateway",
      "Full disk encryption on each workstation",
      "Blocking all USB storage devices"
    ],
    "a": 0,
    "e": "Endpoint DLP runs on the device, where it can inspect files as they are written to removable media and block only those that match sensitive patterns. Network DLP at the internet gateway sees data that crosses the network, so it never inspects a file copied straight to a USB drive."
  },
  {
    "obj": "4.1",
    "t": "web-filtering",
    "x": "Most of a company's employees work remotely and connect to the office VPN only when they need an internal application. The company must apply its web content rules to their laptops wherever they browse. Which approach fits best?",
    "o": [
      "Agent-based filtering on every device",
      "A forward proxy at the head office",
      "URL categories on the office firewall",
      "A web application firewall for the website"
    ],
    "a": 0,
    "e": "A content filtering agent applies policy on the device itself and is managed from a central console, so the rules follow the laptop to home and hotel networks. A forward proxy at the head office filters only traffic that passes through it, which misses most of these users' browsing."
  },
  {
    "obj": "4.1",
    "t": "email-security",
    "x": "A bank publishes SPF and DKIM records, yet customers still receive messages that fake its domain, because receiving servers handle failed checks in different ways. The bank wants receivers to reject failing messages and send it reports about them. What should it publish?",
    "o": [
      "A DMARC record",
      "A stricter SPF record",
      "A new DKIM signing key",
      "An S/MIME certificate"
    ],
    "a": 0,
    "e": "DMARC tells receiving servers what to do with messages that fail SPF or DKIM checks, such as quarantine or reject them, and where to send reports about them. A stricter SPF record still leaves the handling of failures up to each receiver and does not produce any reports for the bank."
  },
  {
    "obj": "4.1",
    "t": "firewall-types-d4",
    "x": "A company's firewall allows outbound TCP port 443 for web browsing. Employees have started using an unapproved file-sharing tool that sends its traffic over the same port. How can the firewall block the tool without blocking web browsing?",
    "o": [
      "Filter at Layer 7 to identify the application",
      "Add a Layer 4 rule that denies TCP port 443",
      "Block the source IP addresses of the employees",
      "Enable stateless filtering on the outbound rules"
    ],
    "a": 0,
    "e": "Layer 7 filtering examines the application data inside the traffic, so the firewall can tell the file-sharing tool apart from web browsing on the same port. A Layer 4 rule sees only addresses and ports, so denying TCP port 443 would block all web browsing along with the tool."
  },
  {
    "obj": "4.2",
    "t": "asset-management-d4",
    "x": "A marketing team buys a cloud file-sharing service with a company credit card and uploads customer lists to it. The security team learns of the service only when a customer complains about a data exposure. Which asset management practice would most likely have prevented this?",
    "o": [
      "Requiring purchases to go through the procurement process",
      "Scanning the internal network for unknown devices",
      "Assigning each laptop to a named employee",
      "Tagging hardware assets with tracking labels"
    ],
    "a": 0,
    "e": "A formal procurement process routes purchases, including software and cloud services, through approved channels where security can review the vendor before any data is shared. Scanning the internal network finds unknown devices on company infrastructure, but a cloud service bought with a credit card runs outside that network and would not appear."
  },
  {
    "obj": "4.2",
    "t": "asset-management-d4",
    "x": "When employees leave a company, IT often cannot tell which laptops, phones, and hardware tokens each person was given, so some devices are never returned. Which practice would close this gap?",
    "o": [
      "Recording each asset's assignment to a named user",
      "Enumerating the components inside each device",
      "Sanitizing devices before they are reissued",
      "Classifying assets by hardware type"
    ],
    "a": 0,
    "e": "Assignment records which person holds each asset, so offboarding can produce an exact list of devices to collect and accountability is clear. Enumeration lists the parts inside a device, such as its CPU, memory, and drives; it does not record who the device was given to."
  },
  {
    "obj": "4.2",
    "t": "asset-management-d4",
    "x": "A storage vendor warns that one model of solid-state drive can fail and corrupt data, and it asks customers to replace it. The IT team must find every laptop and server in its fleet that contains that model. Which asset tracking capability makes this quick?",
    "o": [
      "Enumeration of each device's components",
      "Asset tags on the outside of each device",
      "Assignment of each device to an owner",
      "A classification of devices by type"
    ],
    "a": 0,
    "e": "Enumeration breaks each asset down into its individual components, such as the CPU, memory, and storage drives, so the team can search the inventory for one drive model. Classifying devices by type shows which assets are laptops or servers, but not which drive each one contains."
  },
  {
    "obj": "4.2",
    "t": "asset-management-d4",
    "x": "A school district plans to donate its old laptops, with their hard drives, to a local charity. The drives must stay usable, but none of the district's data can be recoverable from them. Which disposal method should the district use?",
    "o": [
      "Sanitize the drives with a secure overwrite",
      "Degauss the drives before donating them",
      "Shred the drives and obtain a certificate",
      "Perform a quick format of each drive"
    ],
    "a": 0,
    "e": "Sanitization, such as a secure overwrite or secure erase, removes the data while leaving the drive working, so the laptops can be reused. Degaussing erases a hard drive's magnetic data but also leaves the drive unable to function, which defeats the purpose of donating it."
  },
  {
    "obj": "4.2",
    "t": "asset-management-d4",
    "x": "An IT team is decommissioning a file server and plans to wipe its drives the next day. A records manager points out that the server holds invoices the company must keep for seven years under tax law. What should the team do before wiping the drives?",
    "o": [
      "Move the invoices to storage that meets the retention period",
      "Shred the drives and obtain a certificate of destruction",
      "Encrypt the drives so the invoices cannot be read",
      "Delete the invoices and note the date in the asset record"
    ],
    "a": 0,
    "e": "Data retention requirements still apply when hardware is retired, so records that must be kept are moved to retained storage before the old media is sanitized or destroyed. A certificate of destruction proves the drives were destroyed, which here would document the loss of records the company was required to keep."
  },
  {
    "obj": "4.3",
    "t": "vulnerability-scanning",
    "x": "Before a new feature is compiled, a developer runs a tool that reads the source code and flags a call to an unsafe string function that could lead to a buffer overflow. Which identification method is this?",
    "o": [
      "Static code analysis",
      "Fuzzing of the compiled code",
      "A vulnerability scan of the build server",
      "A penetration test"
    ],
    "a": 0,
    "e": "Static code analysis, also called SAST, reviews source code without running it and finds flaws such as unsafe functions, injection points, and buffer overflows early in development. Fuzzing is dynamic analysis: it sends random or malformed input to a running application, which cannot happen before the code is compiled."
  },
  {
    "obj": "4.3",
    "t": "vulnerability-scanning",
    "x": "A hospital wants a weekly check of its servers for missing patches, open ports, and known vulnerabilities. The servers run patient systems, so nothing may attempt to exploit a flaw during the check. Which identification method fits?",
    "o": [
      "Vulnerability scanning",
      "Penetration testing",
      "A bounty program",
      "Dynamic analysis with fuzzing"
    ],
    "a": 0,
    "e": "A vulnerability scan looks for signs that a system may be vulnerable, such as missing patches and open ports, without attacking it, so it is safe to run on a regular schedule. A penetration test goes further and uses exploits to prove a flaw is real, which the hospital has ruled out for these servers."
  },
  {
    "obj": "4.3",
    "t": "analyzing-vulnerabilities-d4",
    "x": "A scan reports two high-severity findings. One can be exploited only by someone with physical access to a server in a locked, badge-controlled data center. The other can be exploited remotely on the company's internet-facing VPN gateway. How should the team prioritize them?",
    "o": [
      "Fix the VPN gateway first, because remote attackers can reach it",
      "Fix the data center server first, because physical attacks cause more damage",
      "Fix both at the same time, because their severity ratings match",
      "Fix neither yet, because high-severity findings are often inaccurate"
    ],
    "a": 0,
    "e": "Severity assessment considers how exposed each vulnerable system is, and a flaw that anyone on the internet can reach is far more likely to be exploited than one behind physical access controls. Matching severity ratings describe the flaws in general; they do not account for the badge-controlled data center that already limits who can reach the server."
  },
  {
    "obj": "4.3",
    "t": "penetration-testing-d4",
    "x": "A penetration test report shows that testers combined a medium-severity web server misconfiguration with a reused service account password to gain domain administrator access. The scanner had rated each finding separately as medium. How should the team treat these findings?",
    "o": [
      "Raise their priority, because the results proved they lead to full compromise",
      "Keep them at medium, because the scanner's ratings are the official severity",
      "Lower their priority, because testers used techniques real attackers avoid",
      "Close them, because the testers already reported them to the vendor"
    ],
    "a": 0,
    "e": "A penetration test report shows what an attacker can do in practice, and findings that chain together into domain administrator access deserve a higher priority than their individual ratings suggest. Keeping them at medium ignores the test's evidence that the combination is a direct path to full compromise."
  },
  {
    "obj": "4.3",
    "t": "penetration-testing-d4",
    "x": "A software company wants independent security researchers around the world to keep testing its public web application, and it will pay a reward for each valid, previously unknown vulnerability they report. What should the company set up?",
    "o": [
      "A bounty program",
      "A responsible disclosure policy",
      "A penetration test engagement",
      "A vulnerability scanning schedule"
    ],
    "a": 0,
    "e": "A bounty program pays researchers for valid vulnerability reports, which keeps many independent testers looking at the application over time. A responsible disclosure policy tells researchers how to report a flaw and how long to wait before publishing, but on its own it offers no payment."
  },
  {
    "obj": "4.3",
    "t": "penetration-testing-d4",
    "x": "A router manufacturer posts a page that explains how outside researchers should report security flaws, promises not to take legal action over good-faith reports, and asks researchers to wait 90 days before publishing details. The page states that reports are not paid. What has the manufacturer published?",
    "o": [
      "A responsible disclosure policy",
      "A bounty program",
      "Rules of engagement",
      "An acceptable use policy"
    ],
    "a": 0,
    "e": "A responsible disclosure policy gives outside researchers a safe, agreed way to report vulnerabilities and gives the vendor time to fix them before the details become public. A bounty program also accepts outside reports, but its defining feature is a reward for valid findings, which this manufacturer does not offer."
  },
  {
    "obj": "4.3",
    "t": "vulnerability-remediation",
    "x": "A scan finds a critical vulnerability in the remote management service of a file server. The vendor says a patch will be ready in six weeks, and administrators rarely use the service. What should the team do in the meantime?",
    "o": [
      "Turn off that service until the patch is released",
      "Keep the service running and wait for the patch",
      "Change the server's IP address to hide it from scanners",
      "Mark the finding as low severity until a fix exists"
    ],
    "a": 0,
    "e": "When a patch is not yet available, a compensating control such as disabling the vulnerable service removes the exposure until the fix can be applied, and here the service is rarely needed anyway. Waiting for the patch leaves a critical, reachable flaw in place for six weeks with nothing reducing the risk."
  },
  {
    "obj": "4.3",
    "t": "vulnerability-remediation",
    "x": "An administrator deploys a patch to 40 web servers, and the patch management console reports success on all of them. A follow-up vulnerability scan still detects the flaw on six servers. What should the team conclude about those six?",
    "o": [
      "They are not remediated until a scan confirms the fix",
      "They are remediated, because the console reported success",
      "They need no action, because 34 of 40 is an acceptable rate",
      "They should be removed from future vulnerability scans"
    ],
    "a": 0,
    "e": "Verification confirms that remediation worked, and a follow-up scan that still finds the flaw shows the fix did not take effect on those servers, perhaps because a service was not restarted. A success message from the patch console shows only that the installation ran; it does not prove the vulnerability is gone."
  },
  {
    "obj": "4.3",
    "t": "vulnerability-remediation",
    "x": "The security team prepares a monthly vulnerability report for senior leadership, who want to know whether the remediation program is keeping up. Which content best serves this audience?",
    "o": [
      "Open findings by severity and how long each has been open",
      "The full raw output of every scan run during the month",
      "Proof-of-concept exploit code for each open vulnerability",
      "The configuration files of every server that was scanned"
    ],
    "a": 0,
    "e": "Internal reporting for leadership summarizes the state of the program, and open findings grouped by severity and age show whether fixes keep pace with new discoveries. The full raw output of every scan is too detailed for leaders to act on; it suits the analysts and administrators who carry out the remediation."
  },
  {
    "obj": "4.4",
    "t": "security-monitoring",
    "x": "After a breach, investigators find that the attacker deleted the security logs on each compromised server before leaving. The company wants future evidence to survive this kind of cleanup. What should it implement?",
    "o": [
      "Forward logs as they are written to a central SIEM",
      "Increase the size of each server's local log files",
      "Run a weekly vulnerability scan on every server",
      "Enable full disk encryption on each server"
    ],
    "a": 0,
    "e": "Log aggregation sends events to a central SIEM as they happen, so an attacker who wipes a server's local logs cannot remove the copies already collected. Larger local log files keep more history on the server, but the attacker can still delete them along with everything else stored there."
  },
  {
    "obj": "4.4",
    "t": "security-monitoring",
    "x": "A SIEM rule alerts when an account has more than 100 failed logins in one minute. A review shows that an attacker tried about 20 passwords a minute against several accounts for hours, and no alert fired. Which change would let the SIEM detect similar attacks in the future?",
    "o": [
      "Tune the threshold and time window to catch slower attempts",
      "Archive the authentication logs for a longer period",
      "Add the attacker's IP address to the firewall block list",
      "Send all existing alerts to the help desk instead of the SOC"
    ],
    "a": 0,
    "e": "Alert tuning adjusts thresholds and conditions so rules match real attack patterns, and lowering the count or lengthening the time window would catch this slower attack. Blocking the attacker's IP address stops this one source, but the rule would stay silent when the next attacker uses the same slow pace."
  },
  {
    "obj": "4.4",
    "t": "security-monitoring",
    "x": "The SIEM alerts that a workstation in the accounting department is contacting a known command-and-control server every few minutes. An analyst confirms the traffic is real. What is the most appropriate immediate response?",
    "o": [
      "Quarantine the computer from the network",
      "Open a ticket to reimage the computer next week",
      "Run a full antivirus scan while the computer stays online",
      "Reset the passwords of everyone in accounting"
    ],
    "a": 0,
    "e": "Quarantining the workstation cuts off its connection to the attacker and stops the infection from spreading while the team investigates. Resetting passwords, scanning the machine while it stays online, or waiting for a scheduled reimage all leave the infected computer in contact with the command-and-control server."
  },
  {
    "obj": "4.4",
    "t": "security-monitoring",
    "x": "Ransomware encrypted a file server at 2 a.m., and the security team learned of it at 9 a.m. from the SIEM's daily summary report. The SIEM had logged the suspicious activity as it happened. What change would most shorten the response time?",
    "o": [
      "Configure real-time alerts that notify the on-call analyst",
      "Generate the summary report twice a day instead of once",
      "Extend how long the SIEM archives raw log data",
      "Add a dashboard to the security team's office display"
    ],
    "a": 0,
    "e": "Alerting notifies people as soon as a rule matches, by text message, email, or an alarm in the SOC, so the on-call analyst could have acted within minutes. A dashboard shows the current state only to someone looking at it, and nobody was watching the office display at 2 a.m."
  },
  {
    "obj": "4.4",
    "t": "security-tools",
    "x": "A company uses scanning and patching tools from three vendors, and each describes the same vulnerabilities and configuration checks in its own format, so results cannot be compared or acted on automatically. Which standard gives these tools a common language?",
    "o": [
      "SCAP",
      "SNMP",
      "Syslog",
      "NetFlow"
    ],
    "a": 0,
    "e": "SCAP is a NIST-maintained set of standards that lets security tools describe vulnerabilities and configuration checks the same way, so findings can be shared and remediated automatically across products. SNMP is a standard protocol as well, but it collects status information from network devices and does not describe vulnerabilities or configuration checks."
  },
  {
    "obj": "4.4",
    "t": "security-tools",
    "x": "A lab runs instrument controllers that are supported by their vendor only if no third-party software is installed on them. The security team still needs to check their configurations and patch levels. Which approach fits?",
    "o": [
      "Agentless checks that leave nothing on the controllers",
      "A persistent agent installed on each controller",
      "Endpoint DLP with a local inspection agent",
      "Antivirus with daily signature updates"
    ],
    "a": 0,
    "e": "Agentless monitoring checks a system without leaving permanent software on it, which keeps the controllers within the vendor's support terms while still gathering configuration and patch data. A persistent agent would collect the same data continuously, but installing it is exactly what the vendor prohibits."
  },
  {
    "obj": "4.4",
    "t": "security-tools",
    "x": "A network management system polls each switch every five minutes, so a failed power supply can go unnoticed for several minutes. The team wants immediate notice without increasing polling traffic. What should it configure?",
    "o": [
      "SNMP traps sent from the switches to the manager",
      "A shorter SNMP polling interval of ten seconds",
      "NetFlow export from each switch to a collector",
      "Port mirroring of switch traffic to a sensor"
    ],
    "a": 0,
    "e": "An SNMP trap is a message the device sends on its own, over UDP port 162, as soon as a threshold or fault occurs, so the manager learns of the failure right away. A shorter polling interval would detect the problem sooner, but only by adding the extra polling traffic the team wants to avoid."
  },
  {
    "obj": "4.4",
    "t": "security-tools",
    "x": "A network team wants daily figures showing which hosts and applications use the most bandwidth on the company's internet link, so it can spot sudden changes from the usual pattern. The data must come from the edge routers without capturing packet contents. Which protocol fits?",
    "o": [
      "NetFlow",
      "SNMP",
      "Syslog",
      "SCAP"
    ],
    "a": 0,
    "e": "NetFlow summarizes each traffic flow, including its source, destination, ports, and byte counts, which shows who and what is using the link without storing packet contents. SNMP can report how busy each router interface is, but not which hosts or applications produced the traffic."
  },
  {
    "obj": "4.4",
    "t": "log-data",
    "x": "A NetFlow record shows that a workstation sent a 2 MB HTTP request to an unfamiliar server, and a network sensor saved a full capture of that session. The analyst needs to see exactly what data the request contained. Which tool should the analyst use?",
    "o": [
      "A packet analyzer",
      "A NetFlow collector",
      "An SNMP manager",
      "A vulnerability scanner"
    ],
    "a": 0,
    "e": "A packet analyzer such as Wireshark decodes a captured session layer by layer, so the analyst can read the HTTP request and the data it carried. A NetFlow collector stores only flow summaries, such as addresses, ports, and byte counts, so it shows that the transfer happened but not what was sent."
  },
  {
    "obj": "4.5",
    "t": "identity-and-access-management-d4",
    "x": "A contractor's engagement with a company ended on Friday. On the following Tuesday, file server logs show the contractor's account downloading project files from a home IP address. Which identity and access management process failed?",
    "o": [
      "Deprovisioning",
      "Provisioning",
      "Identity proofing",
      "Federation"
    ],
    "a": 0,
    "e": "Deprovisioning disables or removes an account and its access when the person no longer needs it, which should have happened when the engagement ended. Provisioning is the opposite step, creating the account and granting access when someone starts work, so it does not take access away at the end."
  },
  {
    "obj": "4.5",
    "t": "identity-and-access-management-d4",
    "x": "A company hires developers in other countries whom it never meets in person. Before the onboarding system creates each new hire's account, an HR specialist holds a video call in which the new hire shows a government-issued photo ID that must match the HR record. Which IAM practice is the specialist performing?",
    "o": [
      "Identity proofing",
      "Account provisioning",
      "Federation",
      "Permission assignment"
    ],
    "a": 0,
    "e": "Identity proofing confirms that people are who they claim to be, for example by checking a government ID against known records, before an account is issued to them. Account provisioning creates the account and grants access, and it follows the proofing step rather than replacing it."
  },
  {
    "obj": "4.5",
    "t": "identity-and-access-management-d4",
    "x": "Hospital staff sign in once to the hospital's identity provider and then open a cloud-based scheduling service without signing in again. Behind the scenes, the identity provider sends the service a digitally signed XML assertion that names the user. Which standard is in use?",
    "o": [
      "SAML",
      "OAuth",
      "LDAP",
      "Kerberos"
    ],
    "a": 0,
    "e": "SAML lets an identity provider vouch for a user to a separate service provider with signed XML assertions, a common way to deliver single sign-on to cloud applications. OAuth is built for authorization, letting an application reach resources on a user's behalf with access tokens, and it does not identify the user with XML assertions."
  },
  {
    "obj": "4.5",
    "t": "identity-and-access-management-d4",
    "x": "A project management tool asks permission to read employees' calendars in the company's cloud email service. When an employee clicks Allow, the email service gives the tool a token limited to reading calendars, and the tool never sees the employee's password. Which framework provides this?",
    "o": [
      "OAuth",
      "SAML",
      "LDAP",
      "Kerberos"
    ],
    "a": 0,
    "e": "OAuth is an authorization framework: the user approves a limited scope, and the service issues an access token so a third-party application can act on the user's behalf without the user's password. SAML exchanges signed assertions to authenticate a user for single sign-on, and it does not grant an application scoped access to the user's data."
  },
  {
    "obj": "4.5",
    "t": "access-controls-d4",
    "x": "At a defense agency, every file carries a classification label such as Secret or Top Secret, and every employee has a clearance level set by the security office. An employee who owns a Secret file cannot let a coworker without Secret clearance open it. Which access control model is in use?",
    "o": [
      "Mandatory access control",
      "Discretionary access control",
      "Role-based access control",
      "Rule-based access control"
    ],
    "a": 0,
    "e": "Mandatory access control compares the label on each resource with the clearance of each user, and only the administrator or security office can change them, so owners cannot share files at their own discretion. Discretionary access control is the model in which the owner decides who gets access, which is exactly what this agency prevents."
  },
  {
    "obj": "4.5",
    "t": "access-controls-d4",
    "x": "An administrator configures the company's expense application so that its submission form accepts entries only from the company's managed browser. The setting applies to every user, whatever their role or department. Which access control model does this setting use?",
    "o": [
      "Rule-based access control",
      "Role-based access control",
      "Discretionary access control",
      "Mandatory access control"
    ],
    "a": 0,
    "e": "Rule-based access control applies conditions that an administrator sets on a resource, such as which browser may use a form, to everyone who tries to reach it. Role-based access control grants permissions according to job function, and this setting ignores the user's role entirely."
  },
  {
    "obj": "4.5",
    "t": "access-controls-d4",
    "x": "A school district lets teachers open the online grade book only between 6 a.m. and 8 p.m. on school days. A teacher who tries to sign in at 11 p.m. is denied, although the same credentials work the next morning. Which access control model is the district using?",
    "o": [
      "Time-based access control",
      "Role-based access control",
      "Mandatory access control",
      "Discretionary access control"
    ],
    "a": 0,
    "e": "Time-based access control allows or denies access according to the time of day, and organizations in several regions must account for each user's time zone. Role-based access control explains why teachers can open the grade book at all, but not why a teacher with valid credentials is refused at night."
  },
  {
    "obj": "4.5",
    "t": "multifactor-authentication",
    "x": "Engineers who work in a secure lab may not bring phones inside, and the lab has no cellular coverage. The company wants them to enter a one-time password as a second factor when they sign in to lab workstations. Which MFA method fits these limits?",
    "o": [
      "A hard token issued to each engineer",
      "A soft token app on each engineer's phone",
      "One-time passwords sent by text message",
      "A fingerprint reader on each workstation"
    ],
    "a": 0,
    "e": "A hard token is a small device that generates one-time passwords on its own, so it works without a phone or a network connection. A soft token generates the same kind of code, but it runs as an app on a phone, which engineers cannot bring into the lab."
  },
  {
    "obj": "4.5",
    "t": "multifactor-authentication",
    "x": "Audit logs show that warehouse supervisors lend their hardware tokens to coworkers who forget their own, so sign-ins cannot be tied to the person who made them. Management wants a second factor that cannot be handed to someone else. Which factor should the company adopt?",
    "o": [
      "Biometrics, such as a fingerprint scan",
      "A soft token app on a company phone",
      "One-time passwords sent by text message",
      "A longer PIN entered with the token"
    ],
    "a": 0,
    "e": "Biometrics measure a physical characteristic of the user, so the factor cannot be lent the way a token, a phone, or a code can. A soft token app on a company phone has the same weakness as the hardware tokens, because a supervisor can hand over the phone or read the code to a coworker."
  },
  {
    "obj": "4.5",
    "t": "password-security",
    "x": "Attackers stole a password list from an online shopping site and then signed in to an employee's corporate webmail with the same email address and password. The employee uses that one password everywhere because many passwords are hard to remember. Which practice would have prevented this sign-in?",
    "o": [
      "A unique password for each site, kept in a password manager",
      "Mandatory password expiration every 90 days",
      "Complexity rules requiring symbols and numbers",
      "A minimum password length of 12 characters"
    ],
    "a": 0,
    "e": "Using a different password for every account means a password stolen from one site does not work anywhere else, and a password manager makes that practical by generating and storing long, random passwords. Expiration and complexity rules do not stop reuse, because the employee can set the same new password on both sites."
  },
  {
    "obj": "4.5",
    "t": "password-security",
    "x": "Every IT administrator at a company holds domain administrator rights at all times, so a phished administrator password gives an attacker full control. The security team wants to remove standing privileges without blocking legitimate maintenance. Which approach meets this goal?",
    "o": [
      "Grant administrator rights on approved request and remove them when the task ends",
      "Give each administrator a second account that keeps permanent domain rights",
      "Shorten the administrator password expiration from 90 days to 30 days",
      "Move all administrators to one shared account with a long, complex password"
    ],
    "a": 0,
    "e": "Granting elevated rights only when an approved task needs them, and removing them automatically afterward, is the JIT permissions practice of privileged access management, so a stolen password has no administrator rights attached most of the time. A second account with permanent domain rights separates daily work from administration, but its password still unlocks full control whenever it is stolen."
  },
  {
    "obj": "4.6",
    "t": "scripting-and-automation",
    "x": "When HR marks a new hire as active, a script creates the person's directory account, adds it to the department's groups, and sets up a mailbox and home folder before the first day. Which automation use case does this script represent?",
    "o": [
      "User provisioning",
      "Resource provisioning",
      "Ticket management",
      "Continuous deployment"
    ],
    "a": 0,
    "e": "User provisioning automates creating accounts and assigning group memberships and resources for a person, so every new hire gets the same correct access on time. Resource provisioning creates infrastructure such as servers, storage, and network controls, not access for an individual user."
  },
  {
    "obj": "4.6",
    "t": "scripting-and-automation",
    "x": "A company's cloud application adds web servers automatically during busy periods. The same automation applies the standard firewall rules and installs the monitoring agent on each new server before it receives traffic. Which automation use case is this?",
    "o": [
      "Resource provisioning",
      "User provisioning",
      "Ticket management",
      "Anomaly detection"
    ],
    "a": 0,
    "e": "Resource provisioning uses automation to create and configure infrastructure, and building the security controls into that step lets the environment scale without leaving new servers unprotected. User provisioning sets up accounts and access for people, not servers and their firewall rules."
  },
  {
    "obj": "4.6",
    "t": "scripting-and-automation",
    "x": "A cleanup script deletes old log files from file servers each night. Before it deletes anything, it confirms that the target path is inside the approved log folder, and it stops with an alert if a run would remove more than 500 files. Which automation consideration do these checks address?",
    "o": [
      "Guardrails",
      "Complexity",
      "Financial",
      "Deployment"
    ],
    "a": 0,
    "e": "Guardrails are automated checks that validate input and block harmful actions, such as a script deleting far more than it should because of a bad path. Complexity is the concern that automation touching many systems needs careful testing, and these checks limit damage rather than reduce complexity."
  },
  {
    "obj": "4.6",
    "t": "scripting-and-automation",
    "x": "A SOC wants every high-severity SIEM alert to open a case in the service desk system automatically, assign it to the correct team, and page the on-call analyst if nobody responds within 15 minutes. Which automation use case does this describe?",
    "o": [
      "Ticket management",
      "User provisioning",
      "Resource provisioning",
      "Continuous integration"
    ],
    "a": 0,
    "e": "Ticket management automation creates, routes, and escalates service desk tickets without manual triage, so serious alerts reach the right team quickly. User provisioning automates account creation for people and does not handle alerts or escalation."
  },
  {
    "obj": "4.6",
    "t": "scripting-and-automation",
    "x": "Developers merge code changes several times a day, and the security team wants flawed code caught before it reaches production without slowing every release with manual reviews. Where should the team add automated security tests?",
    "o": [
      "In the CI/CD pipeline, failing any build that does not pass",
      "In a quarterly penetration test of the production systems",
      "In the change advisory board's weekly review meeting",
      "In a monthly vulnerability scan of the production servers"
    ],
    "a": 0,
    "e": "Continuous integration and continuous deployment pipelines build and test every change automatically, so security tests there catch flaws on each merge and stop them before deployment. A quarterly penetration test finds problems long after flawed code is already running in production."
  },
  {
    "obj": "4.6",
    "t": "scripting-and-automation",
    "x": "An analyst proposes one script that removes a departing employee's access in the directory, VPN, email, payroll, and six cloud applications, each through its own API. Her manager approves it only after extensive testing and a plan to update the script whenever any of those systems changes. Which automation consideration is the manager addressing?",
    "o": [
      "Complexity",
      "Guardrails",
      "Financial",
      "Enforcing baselines"
    ],
    "a": 0,
    "e": "Automation that interacts with many systems is complex, so it needs thorough testing and ongoing updates when any connected system changes, or it can fail in ways that are hard to see. Guardrails are checks built into a script to block harmful actions; they do not address how many systems the script depends on."
  },
  {
    "obj": "4.7",
    "t": "incident-response",
    "x": "EDR alerts show a workstation beaconing to a known command-and-control server and attempting SMB connections to other hosts. Investigators want the system's running state kept for analysis. What should the responder do next?",
    "o": [
      "Isolate the workstation from the network and leave it powered on",
      "Power off the workstation to stop the malware from running",
      "Reimage the workstation from a known-good operating system image",
      "Keep monitoring the workstation to learn more about the attacker"
    ],
    "a": 0,
    "e": "Containment stops an active attack from spreading, and network isolation cuts the workstation off from other hosts and from the attacker while its memory and running processes stay available to investigators. Powering off the workstation also stops the malware, but it destroys the running state the investigators asked to keep."
  },
  {
    "obj": "4.7",
    "t": "incident-response",
    "x": "A company's web server was compromised, and the response team has found how the attacker got in. It has removed the attacker's web shell and the administrator account the attacker created. What else must the team do before returning the server to production to keep the same attacker from getting back in?",
    "o": [
      "Patch the weakness the attacker used to get in",
      "Block the attacker's IP address at the firewall",
      "Restore the server from its most recent backup",
      "Reset the passwords of all customer accounts"
    ],
    "a": 0,
    "e": "Eradication includes fixing the vulnerability the attacker exploited; if it stays open, the attacker can repeat the same attack once the server is back online. Blocking the attacker's IP address helps briefly, but attackers can switch addresses easily, and the flaw would still be exposed to anyone."
  },
  {
    "obj": "4.7",
    "t": "incident-response",
    "x": "Two weeks after a phishing incident was resolved, the response team meets to review the timeline, discuss which early warning signs its monitoring missed, and decide what to change in the incident response plan. Which part of the process is this?",
    "o": [
      "Lessons learned",
      "Tabletop exercise",
      "Threat hunting",
      "Identification"
    ],
    "a": 0,
    "e": "Lessons learned is the post-incident step where the team reviews what happened and how well the response worked, then updates its plans and monitoring. A tabletop exercise is a discussion of a hypothetical scenario held to test a plan, while this meeting reviews a real incident that has already ended."
  },
  {
    "obj": "4.7",
    "t": "incident-planning",
    "x": "A company has written a new incident response plan. Its leaders want department heads to talk through their decisions for a data breach scenario in a single afternoon, without touching production systems or sending any test attacks. Which testing approach fits?",
    "o": [
      "Tabletop exercise",
      "Simulation",
      "Penetration test",
      "Failover test"
    ],
    "a": 0,
    "e": "A tabletop exercise is a discussion-based walkthrough in which participants describe how they would respond to a scenario, so it tests the plan cheaply without affecting systems. A simulation carries out the test, for example by sending phishing messages or attempting data exfiltration, which these leaders want to avoid."
  },
  {
    "obj": "4.7",
    "t": "incident-planning",
    "x": "After an incident is contained, analysts trace the attacker's steps through VPN logs and files left on a server. They conclude that a phishing email harvested a user's VPN password and that the VPN did not require MFA, and they report both as contributing factors. Which activity are the analysts performing?",
    "o": [
      "Root cause analysis",
      "Threat hunting",
      "E-discovery",
      "Tabletop exercise"
    ],
    "a": 0,
    "e": "Root cause analysis works out how an incident happened, using logs and artifacts the attacker left behind, and it often finds more than one cause, including human factors such as phishing. Threat hunting searches proactively for threats that have not been detected yet, while this team is explaining an incident it already knows about."
  },
  {
    "obj": "4.7",
    "t": "incident-planning",
    "x": "A government advisory describes a new technique attackers are using against regional hospitals. Although no security tool has raised an alert, a hospital's analysts search the past 90 days of DNS and endpoint logs for signs of that technique. What are the analysts doing?",
    "o": [
      "Threat hunting",
      "Root cause analysis",
      "Vulnerability scanning",
      "Penetration testing"
    ],
    "a": 0,
    "e": "Threat hunting is a proactive search for attackers who may already be inside, often guided by intelligence such as an external advisory, instead of waiting for alerts. Root cause analysis explains how a known incident happened, but here no incident has been identified yet."
  },
  {
    "obj": "4.7",
    "t": "digital-forensics",
    "x": "An investigator seizes a laptop and seals it in a numbered evidence bag. Each time the laptop moves to the forensic lab, to storage, or to outside counsel, the person receiving it signs a log with the date, time, and purpose. Which forensic practice is this?",
    "o": [
      "Chain of custody",
      "Legal hold",
      "E-discovery",
      "Order of volatility"
    ],
    "a": 0,
    "e": "Chain of custody documents everyone who handled the evidence and when, which shows a court that it was controlled and not tampered with between collection and trial. A legal hold instructs an organization to keep specified data from being deleted, but it does not track who handled a seized item."
  },
  {
    "obj": "4.8",
    "t": "log-data",
    "x": "Several employees reported a phishing email that linked to a site at one external IP address. An analyst needs to find out which internal hosts tried to connect to that address and whether each connection was allowed or blocked. Which source should the analyst check first?",
    "o": [
      "Perimeter firewall logs",
      "Mail server application logs",
      "Vulnerability scan reports",
      "Email header metadata"
    ],
    "a": 0,
    "e": "Firewall logs record the source and destination addresses, ports, and disposition of each flow, so they show which internal hosts reached for the phishing site and whether the firewall allowed or blocked them. Mail server application logs show who received the message, not who later connected to the site it linked to."
  },
  {
    "obj": "4.8",
    "t": "log-data",
    "x": "The antivirus service on a file server stopped at 2:14 a.m., and administrators never disable it. An analyst wants to know which account stopped the service and whether that account had failed sign-ins earlier in the night. Which data source is most useful?",
    "o": [
      "The file server's operating system logs",
      "NetFlow records for the server's subnet",
      "A packet capture from the core switch",
      "The weekly vulnerability scan report"
    ],
    "a": 0,
    "e": "Operating system logs on the server record security events such as services being stopped, account sign-ins, and failed authentication attempts, so they tie the change to an account. NetFlow records show which hosts exchanged traffic and how much, but they contain nothing about accounts or services on the server."
  },
  {
    "obj": "4.8",
    "t": "log-data",
    "x": "An employee finds a photo of a restricted lab's whiteboard, covered in network diagrams, in a folder that all staff can open. Security wants to learn which phone model took the picture, when, and at what GPS coordinates. Which source provides these details?",
    "o": [
      "The image file's metadata",
      "The shared folder's access log",
      "Badge reader access logs",
      "Wireless network logs"
    ],
    "a": 0,
    "e": "Image files carry metadata that can record the device that took the picture, the date and time, and the GPS location. The shared folder's access log can show which account saved the file there, but not which phone took the photo or where it was taken."
  },
  {
    "obj": "4.8",
    "t": "log-data",
    "x": "An IDS alert shows that a server sent data to an external host over an unusual port for ten minutes. The company's monitoring tools retain traffic data at the internet edge, and the analyst needs to see exactly which commands and data were sent during that session. Which source provides this?",
    "o": [
      "A full packet capture",
      "NetFlow records",
      "Firewall logs",
      "The IDS log entry"
    ],
    "a": 0,
    "e": "A packet capture records the full contents of each packet, so the analyst can reconstruct the commands and data exchanged. NetFlow records summarize who talked to whom, when, and how much, but they do not keep the payload."
  },
  {
    "obj": "4.8",
    "t": "vulnerability-scanning",
    "x": "An attacker compromised a file server that the IT team had forgotten was still running. During the investigation, the analyst wants to know whether the server had been flagged before the breach for running an unsupported operating system or other critical weaknesses. Which data source should the analyst review?",
    "o": [
      "Earlier vulnerability scan reports",
      "Packet captures from the breach",
      "The SOC dashboard's current view",
      "Firewall logs from the breach"
    ],
    "a": 0,
    "e": "Vulnerability scan reports list the weaknesses a scanner found on each system, such as an unsupported operating system or a critical flaw, so earlier reports show what was exposed before the attack. Packet captures show the traffic during the breach, not the condition of the server beforehand."
  },
  {
    "obj": "4.8",
    "t": "security-monitoring",
    "x": "During a three-week investigation, the lead investigator wants a summary of each day's VPN sign-ins for three suspect accounts delivered to her inbox every morning, without anyone running queries by hand. What should the SIEM administrator set up?",
    "o": [
      "A scheduled automated report",
      "A dashboard showing live activity",
      "A packet capture of VPN traffic",
      "An alert for each failed sign-in"
    ],
    "a": 0,
    "e": "Automated reports run on a schedule against the SIEM's stored data and deliver results to the people who need them, which fits a daily summary sent by email. A dashboard gives an at-a-glance view of current activity to someone watching it, but it does not deliver a daily history to the investigator's inbox."
  },
  {
    "obj": "5.1",
    "t": "security-standards",
    "x": "A company's information security policy states that confidential data must be protected wherever it is stored or sent. A second document requires AES-256 on laptops and backup media and TLS 1.2 or later for all web traffic. What type of governance artifact is the second document?",
    "o": [
      "A standard",
      "A guideline",
      "A procedure",
      "A plan"
    ],
    "a": 0,
    "e": "A standard sets specific, mandatory requirements, such as approved algorithms and protocol versions, that put a broader policy into effect. A guideline offers recommendations that staff may adapt, but this document requires the settings rather than suggesting them."
  },
  {
    "obj": "5.1",
    "t": "security-procedures",
    "x": "When an employee leaves, the help desk follows a document that lists, in order, how to disable the person's accounts, recover the laptop and badge, and hand the mailbox over to the manager. What type of artifact is this document?",
    "o": [
      "A procedure",
      "A standard",
      "A policy",
      "A guideline"
    ],
    "a": 0,
    "e": "A procedure gives ordered, step-by-step instructions for completing a specific task, so every technician handles a departure the same way. A policy states what the organization requires and why, but it does not walk staff through each action in sequence."
  },
  {
    "obj": "5.1",
    "t": "security-policies",
    "x": "A fire destroys a company's primary data center. The IT team turns to a document that describes how to bring systems up at the alternate site, restore databases from backups, and reload applications in priority order. Which document is the team using?",
    "o": [
      "Disaster recovery plan",
      "Business continuity plan",
      "Incident response policy",
      "Acceptable use policy"
    ],
    "a": 0,
    "e": "A disaster recovery plan covers recovering technology after a major disruption, including the alternate site, data restoration, and the order in which applications come back. A business continuity plan focuses on keeping essential business functions running during the outage, often through manual workarounds, rather than on rebuilding the systems."
  },
  {
    "obj": "5.1",
    "t": "security-policies",
    "x": "An employee installs cryptocurrency mining software on a company laptop and leaves it running overnight on the corporate network. Which policy most directly forbids this activity?",
    "o": [
      "Acceptable use policy",
      "Bring your own device policy",
      "Access control policy",
      "Data disposal policy"
    ],
    "a": 0,
    "e": "An acceptable use policy defines what employees may and may not do with company computers, networks, and other technology, and it gives the company grounds for discipline when it is broken. A bring your own device policy governs personally owned devices used for work, and this laptop belongs to the company."
  },
  {
    "obj": "5.1",
    "t": "penetration-testing-d5",
    "x": "A software company publishes a web page telling outside security researchers how to report flaws in its products, which testing activities are allowed, and that it will not take legal action over good-faith reports. It offers no payment for findings. What has the company published?",
    "o": [
      "A vulnerability disclosure policy",
      "A bug bounty program",
      "An acceptable use policy",
      "A privacy policy"
    ],
    "a": 0,
    "e": "A vulnerability disclosure policy tells outside researchers how to report flaws, what testing is in bounds, and how the company will respond, which encourages responsible disclosure. A bug bounty program also accepts reports from researchers, but it pays rewards for valid findings, and this company offers none."
  },
  {
    "obj": "5.1",
    "t": "securing-wireless-and-mobile-d5",
    "x": "Sales staff want to read company email on their personal phones. Before allowing it, the company decides that each phone must be enrolled in its MDM platform, keep work data in a separate managed container, and allow that container to be wiped remotely. Which policy should document these conditions?",
    "o": [
      "Bring your own device policy",
      "Acceptable use policy",
      "Data disposal policy",
      "Access control policy"
    ],
    "a": 0,
    "e": "A bring your own device policy sets the conditions under which employee-owned devices may reach company data, such as MDM enrollment, separation of work data, and remote wipe. An acceptable use policy defines permitted use of company technology in general, and it does not set the enrollment requirements for employees' own phones."
  },
  {
    "obj": "5.1",
    "t": "asset-management-d5",
    "x": "A company replaces 300 laptops. A policy requires that every drive removed from them be shredded by an approved vendor, which must return a certificate of destruction listing each drive's serial number. Which type of policy contains this requirement?",
    "o": [
      "Data disposal policy",
      "Data classification and retention policy",
      "Acceptable use policy",
      "Bring your own device policy"
    ],
    "a": 0,
    "e": "A data disposal policy defines how media and data are destroyed at the end of their life, including approved methods and proof such as a certificate of destruction. A data classification and retention policy decides how data is labeled and how long it must be kept, not how a drive is destroyed afterward."
  },
  {
    "obj": "5.2",
    "t": "risk-analysis",
    "x": "A company estimates that each ransomware outbreak on its file servers would cost $120,000 in recovery work and lost sales. It expects one such outbreak every five years. What is the annualized loss expectancy?",
    "o": [
      "$24,000",
      "$600,000",
      "$120,000",
      "$12,000"
    ],
    "a": 0,
    "e": "The single loss expectancy is $120,000, and one outbreak every five years gives an annualized rate of occurrence of 0.2, so the ALE is $120,000 times 0.2, or $24,000. Multiplying by five instead produces $600,000, which treats the five-year interval as five outbreaks a year."
  },
  {
    "obj": "5.2",
    "t": "risk-analysis",
    "x": "Without a new email filtering service, a company's annualized loss expectancy from phishing is $80,000. With the service, it falls to $20,000. The service costs $45,000 per year. Is the service financially justified?",
    "o": [
      "Yes, because it cuts expected yearly losses by more than it costs",
      "No, because its yearly cost is higher than the remaining $20,000 ALE",
      "No, because a control's cost should be compared with the SLE instead",
      "Yes, because any control that lowers the ALE is worth its cost"
    ],
    "a": 0,
    "e": "The service reduces the ALE by $60,000 a year and costs $45,000, so it prevents $15,000 more in expected losses than it costs each year. Comparing the cost with the remaining $20,000 ALE ignores the losses the service prevents; the test is whether the reduction exceeds the cost."
  },
  {
    "obj": "5.2",
    "t": "risk-analysis",
    "x": "Each entry in a company's risk register names one manager who is accountable for deciding how that risk is treated and for reporting its status at every review. What is this manager's role?",
    "o": [
      "Risk owner",
      "Risk analyst",
      "Data custodian",
      "Change advisory board member"
    ],
    "a": 0,
    "e": "A risk owner is the person accountable for a specific risk, including choosing its treatment and keeping its status current in the risk register. A risk analyst rates likelihood and impact and may recommend treatments, but the decision and the accountability for it belong to the owner."
  },
  {
    "obj": "5.2",
    "t": "risk-management-strategies",
    "x": "A company plans to open an office in a country whose laws would require it to hand over its encryption keys to the government on request. After reviewing the risk assessment, leadership cancels the expansion. Which risk treatment did leadership choose?",
    "o": [
      "Avoiding the risk",
      "Transferring the risk",
      "Mitigating the risk",
      "Accepting the risk"
    ],
    "a": 0,
    "e": "Avoiding a risk means not doing the activity that creates it, so canceling the expansion removes the key-disclosure risk entirely. Mitigating the risk would keep the office and add controls to reduce the exposure, but here the company stopped the activity instead."
  },
  {
    "obj": "5.2",
    "t": "business-impact-analysis-d5",
    "x": "Before writing its continuity plans, a hospital asks each department which of its processes are most critical, how long each could be unavailable before patient care suffers, and what an outage would cost per day. Which activity is the hospital performing?",
    "o": [
      "Business impact analysis",
      "Gap analysis",
      "Penetration testing",
      "Tabletop exercise"
    ],
    "a": 0,
    "e": "A business impact analysis identifies critical business processes and measures the operational and financial effect of losing them, which sets recovery priorities for continuity planning. A tabletop exercise walks a team through an existing plan in discussion; it tests a plan rather than gathering the impact data a plan is built on."
  },
  {
    "obj": "5.2",
    "t": "risk-management",
    "x": "A newly formed risk team starts by listing the company's critical systems and data stores, recording the business stakeholder responsible for each, and noting internal and external threats that could affect them. Nothing has been scored yet. Which phase of risk management is the team in?",
    "o": [
      "Risk identification",
      "Risk treatment",
      "Qualitative risk analysis",
      "Quantitative risk analysis"
    ],
    "a": 0,
    "e": "Risk identification comes first: the team finds its assets, assigns stakeholder ownership, and lists the threats that could affect them before anything is rated. Qualitative risk analysis would rate each risk's likelihood and impact, which the team has not started yet."
  },
  {
    "obj": "5.2",
    "t": "risk-management-strategies",
    "x": "Every quarter, the security team presents the top entries in the risk register to the executive committee, showing how each risk has changed since the last review and which treatments still need funding. The committee then approves or redirects the work. What does this practice provide?",
    "o": [
      "Management oversight of risk",
      "A risk appetite statement",
      "A business impact analysis",
      "A qualitative risk assessment"
    ],
    "a": 0,
    "e": "Management oversight means leadership regularly reviews risk information and directs decisions such as funding and priorities, which keeps the risk register in front of the people accountable for it. A risk appetite statement sets how much risk the organization is willing to accept, and it guides these reviews rather than being the review itself."
  },
  {
    "obj": "5.3",
    "t": "third-party-risk-assessment",
    "x": "Before choosing a managed security provider, a company reviews each candidate's financial statements, confirms its claimed certifications with the issuing bodies, runs background checks on the staff who would access its network, and interviews current customers. What is the company performing?",
    "o": [
      "Due diligence",
      "Vendor monitoring",
      "A right-to-audit review",
      "A penetration test"
    ],
    "a": 0,
    "e": "Due diligence is the investigation done before selecting a vendor, verifying its claims, finances, and people so the decision rests on facts. Vendor monitoring is the ongoing review that continues after the contract is signed, and this company has not chosen a provider yet."
  },
  {
    "obj": "5.3",
    "t": "third-party-risk-assessment",
    "x": "Two years into a contract, a company's vendor management team reviews its payroll provider's latest security assessment results, checks news reports for breaches at the provider, and tracks the provider's financial health each quarter. Which third-party risk activity is this?",
    "o": [
      "Vendor monitoring",
      "Due diligence",
      "Vendor selection",
      "Rules of engagement"
    ],
    "a": 0,
    "e": "Vendor monitoring continues for the life of the relationship, tracking the vendor's security posture, financial stability, and reputation so new risks are caught early. Due diligence is the investigation done before a vendor is selected, while this review happens two years after the contract began."
  },
  {
    "obj": "5.3",
    "t": "penetration-testing-d5",
    "x": "During an authorized test of a clinic's network, an outside tester finds a file share containing patient records. The tester needs to know whether to copy a sample as evidence or only record the file path. Which document should answer this question?",
    "o": [
      "Rules of engagement",
      "Service-level agreement",
      "Memorandum of understanding",
      "Master services agreement"
    ],
    "a": 0,
    "e": "The rules of engagement define how a test is run, including scope, timing, and how testers handle sensitive data they discover, so the tester follows what the client approved in advance. A master services agreement sets the overall legal and payment terms between the two companies, not the handling steps for a single test."
  },
  {
    "obj": "5.3",
    "t": "third-party-risk-assessment",
    "x": "A company suspects that its offsite backup vendor stopped encrypting stored backups as promised, but the vendor refuses to share evidence or allow an inspection. Which contract clause would have entitled the company to verify the vendor's controls?",
    "o": [
      "Right-to-audit clause",
      "Confidentiality clause",
      "Indemnification clause",
      "Termination clause"
    ],
    "a": 0,
    "e": "A right-to-audit clause gives the customer contractual permission to examine the vendor's controls and records, directly or through an auditor, so refusing an inspection would breach the contract. A confidentiality clause limits what each party may disclose to others; it does not entitle the customer to inspect the vendor's systems."
  },
  {
    "obj": "5.3",
    "t": "agreement-types",
    "x": "A company already has a master services agreement with a consulting firm. For a new firewall migration, the two sign a short document listing the deliverables, the sites involved, the schedule, and how completion will be accepted. What is this short document?",
    "o": [
      "Statement of work",
      "Service-level agreement",
      "Memorandum of agreement",
      "Non-disclosure agreement"
    ],
    "a": 0,
    "e": "A statement of work, also called a work order, defines the specific tasks, deliverables, location, and schedule for one project under the broader terms of the master services agreement. A service-level agreement sets ongoing performance measures such as uptime and response times, not the deliverables of a one-time project."
  },
  {
    "obj": "5.3",
    "t": "agreement-types",
    "x": "During a vendor evaluation, a bank wants to share its network diagrams and recent security findings with two shortlisted firms. Before sending anything, it needs each firm to promise in a binding contract not to reveal what it sees. Which agreement should each firm sign?",
    "o": [
      "Non-disclosure agreement",
      "Memorandum of understanding",
      "Statement of work",
      "Service-level agreement"
    ],
    "a": 0,
    "e": "A non-disclosure agreement is a legally binding promise to keep shared information confidential, which protects the bank's diagrams and findings during the evaluation. A memorandum of understanding records broad shared intentions, but it is generally not a binding contract, so it would not give the bank enforceable protection."
  },
  {
    "obj": "5.4",
    "t": "compliance",
    "x": "A retail chain's agreement with its payment processor requires the processor to pass an annual independent security audit. The processor fails this year's audit, and the retailer invokes a termination clause in the agreement to end the relationship early and claim damages. Which type of non-compliance consequence is the retailer enforcing?",
    "o": [
      "Contractual",
      "Reputational",
      "Loss of license",
      "Sanctions"
    ],
    "a": 0,
    "e": "This is a contractual consequence: the processor broke a term of its agreement, and the retailer is using the remedies the contract provides. Loss of license comes from a regulator or governing body withdrawing permission to operate, and here a private customer is acting under a contract."
  },
  {
    "obj": "5.4",
    "t": "compliance",
    "x": "Each year, a public company's chief executive and chief financial officer sign a formal statement to regulators declaring that the company's internal controls over financial reporting are in place and effective. Which compliance monitoring activity is this?",
    "o": [
      "Attestation",
      "Due diligence",
      "Legal hold",
      "Gap analysis"
    ],
    "a": 0,
    "e": "An attestation is a formal statement by an accountable person, usually a senior executive, that the organization meets a compliance requirement, and it makes that person answerable for the claim. Due diligence is the investigation that supports sound decisions, such as checking a vendor before signing, and it does not declare the company's compliance to anyone."
  },
  {
    "obj": "5.4",
    "t": "privacy",
    "x": "A dental clinic sends its patients' names and email addresses to an outside service that emails appointment reminders on the clinic's behalf. The service follows the clinic's instructions and may not use the data for any other purpose. What is the service's role under privacy law?",
    "o": [
      "Data processor",
      "Data controller",
      "Data subject",
      "Data owner"
    ],
    "a": 0,
    "e": "A data processor handles personal data on behalf of a controller and follows the controller's instructions, as the reminder service does. The clinic is the data controller, because it decides which data is collected and the purposes it is used for."
  },
  {
    "obj": "5.4",
    "t": "privacy",
    "x": "A former customer of an online retailer based in the European Union writes to ask that the company erase her account and everything it stores about her. Which privacy right is she exercising?",
    "o": [
      "Right to be forgotten",
      "Right to data correction",
      "Right to opt out",
      "Right to restrict processing"
    ],
    "a": 0,
    "e": "The right to be forgotten lets a data subject ask an organization to erase the personal data it holds about them, a right that the GDPR provides. Data correction fixes inaccurate personal data, but this customer wants her data removed, not updated."
  },
  {
    "obj": "5.4",
    "t": "security-considerations",
    "x": "A former employee sues a company over how a manager handled a complaint. The company's attorneys instruct IT to stop the automatic purge of that manager's email and chat messages, which normally delete after 90 days, until the case ends. What has the company put in place?",
    "o": [
      "A legal hold",
      "A data retention schedule",
      "A chain of custody",
      "A data sovereignty requirement"
    ],
    "a": 0,
    "e": "A legal hold suspends normal deletion so that information relevant to a lawsuit is preserved until the matter is resolved. The 90-day purge is the company's data retention schedule, and the legal hold overrides it for the affected records."
  },
  {
    "obj": "5.5",
    "t": "penetration-tests",
    "x": "A company hires a testing firm and gives it the list of internal IP ranges and a standard user account, but no network diagrams, source code, or administrator credentials. Which type of penetration test is this?",
    "o": [
      "A partially known environment test",
      "A known environment test",
      "An unknown environment test",
      "A physical penetration test"
    ],
    "a": 0,
    "e": "A partially known environment test gives testers some information, such as address ranges and a user-level account, while withholding the rest, which models an attacker with limited inside knowledge. A known environment test would include full details such as diagrams, source code, and administrator access."
  },
  {
    "obj": "5.5",
    "t": "penetration-tests",
    "x": "During a two-week exercise, the company's red team attacks production systems while the security operations team watches its monitoring tools. The two teams meet daily to compare which attacks were detected and to tune alerts before the next round. Which testing approach is this?",
    "o": [
      "Integrated",
      "Offensive",
      "Defensive",
      "Physical"
    ],
    "a": 0,
    "e": "Integrated testing combines offensive and defensive work, so the red team's attacks and the defenders' detections feed each other and improve controls during the exercise. Offensive testing alone covers the red team's attacks without the shared tuning with the defenders that this exercise includes."
  },
  {
    "obj": "5.5",
    "t": "penetration-tests",
    "x": "A client asks its penetration testers which of their reconnaissance activities might appear in the client's firewall and intrusion detection logs. Which activity is most likely to be recorded there?",
    "o": [
      "Scanning the public servers to fingerprint their operating systems",
      "Reading employee profiles on a professional networking site",
      "Reviewing old copies of the company website on an archive service",
      "Reading the company's job postings on a recruiting website"
    ],
    "a": 0,
    "e": "Fingerprinting sends packets directly to the client's systems, which makes it active reconnaissance that firewalls and intrusion detection systems can log. Reading employee profiles, job postings, and archived web pages is passive reconnaissance, which gathers information from third-party sources without touching the client's network."
  },
  {
    "obj": "5.5",
    "t": "audits-and-assessments",
    "x": "Ahead of its annual external audit, a company has each department manager complete a structured checklist rating how well their team follows the access control standard, then sends the results to the compliance team. Which type of assessment is this?",
    "o": [
      "Self-assessment",
      "Independent third-party audit",
      "Regulatory examination",
      "Penetration test"
    ],
    "a": 0,
    "e": "A self-assessment is an internal review in which the people responsible for controls evaluate their own compliance, often to find problems before an outside audit. An independent third-party audit is performed by an outside firm with no stake in the results, and here the managers are rating their own teams."
  },
  {
    "obj": "5.5",
    "t": "audits-and-assessments",
    "x": "A payroll software provider hires an outside audit firm to examine its security controls. At the end, the firm issues a signed written opinion, which the provider shares with clients, stating whether the controls worked as described during the review period. What is this signed opinion?",
    "o": [
      "An attestation",
      "A gap analysis",
      "A vulnerability scan report",
      "A self-assessment"
    ],
    "a": 0,
    "e": "An attestation is the auditor's formal opinion on whether management's claims about its controls are accurate, and clients rely on it because an independent party signed it. A gap analysis compares current controls with a target framework and lists shortfalls, but it does not certify that existing controls operated as described."
  },
  {
    "obj": "5.5",
    "t": "gap-analysis",
    "x": "After acquiring a smaller company, a business compares the acquired firm's account management, access reviews, and logging practices with its own security baseline, rating each area green, yellow, or red to plan the work needed before the networks are joined. Which activity is this?",
    "o": [
      "Gap analysis",
      "Business impact analysis",
      "Penetration testing",
      "Tabletop exercise"
    ],
    "a": 0,
    "e": "A gap analysis compares the current state with a target, here the parent company's baseline, and shows how much work each area needs to reach it. A business impact analysis measures how disruptions to critical processes would affect the business; it does not compare security practices against a baseline."
  },
  {
    "obj": "5.6",
    "t": "security-awareness",
    "x": "An employee clicks a link in an email that appears to come from the company's benefits provider and enters her username and password before noticing that the page address looks wrong. What should she do next?",
    "o": [
      "Report what happened to the security team as soon as possible",
      "Change her password and delete the email without telling anyone",
      "Wait to see whether any unusual activity appears in her account this week",
      "Forward the email to coworkers so they know not to click the same link"
    ],
    "a": 0,
    "e": "Prompt reporting lets the security team reset the account, end any sessions the attacker opened, check for misuse, and block the link for everyone else. Changing the password and deleting the email without telling anyone leaves the team unaware, so existing attacker sessions and the same email in other inboxes go unaddressed."
  },
  {
    "obj": "5.6",
    "t": "security-awareness",
    "x": "A company's security awareness program has run for a year, and leadership asks for evidence that it has changed how employees behave. Which measurement best answers that request?",
    "o": [
      "Phishing simulation click rates and report rates compared over time",
      "The number of training modules published in the learning portal",
      "The total hours of classroom training the awareness team delivered",
      "The number of security posters displayed in each office building"
    ],
    "a": 0,
    "e": "Click and report rates measure what employees do when they meet a realistic lure, so a falling click rate and a rising report rate show that the training is changing behavior. Hours of classroom training delivered measure the program's activity, not whether anyone acts differently afterward."
  },
  {
    "obj": "5.6",
    "t": "user-training",
    "x": "A remote employee's teenage children ask to use her company laptop for homework while she is off duty. The laptop has full disk encryption and endpoint protection. Following common remote work guidance, what should she do?",
    "o": [
      "Decline and keep the device for her use alone",
      "Create a separate local account for the children",
      "Allow it while the VPN connection is turned off",
      "Allow it as long as she watches what they do"
    ],
    "a": 0,
    "e": "Remote work guidance says family and friends should not use systems that are used for work, because their browsing, downloads, and mistakes can expose company data and accounts. A separate local account still puts the children on a company device that holds company data and connects to company systems."
  },
  {
    "obj": "5.6",
    "t": "user-training",
    "x": "After a trade show, an engineer finds a free USB charging cable in his conference bag from a vendor he does not recognize. He wants to use it to charge his phone from his work laptop. What should he do?",
    "o": [
      "Hand it to the security team without plugging it in",
      "Use it, because a charging cable cannot carry data",
      "Use it after running a full antivirus scan on the laptop",
      "Use it after turning off the laptop's wireless connection"
    ],
    "a": 0,
    "e": "Cables and removable media from unknown sources can hide electronics that act as a keyboard or deliver malware once connected, so they belong with the security team rather than in a company device. A charging cable can carry data as well as power, and a malicious one can be built to look identical to an ordinary cable."
  },
  {
    "obj": "5.6",
    "t": "impersonation-d5",
    "x": "An employee gets a call from someone who says he works for the company's IT help desk and needs the six-digit code from her authenticator app to finish fixing her account. The caller ID shows the help desk's number. What should she do?",
    "o": [
      "Refuse, hang up, and call the help desk back at its published number",
      "Read the code, since the caller ID matches the help desk's number",
      "Read the code, but refuse to share her password with the caller",
      "Ask the caller for his employee ID number and then read the code"
    ],
    "a": 0,
    "e": "Caller ID can be spoofed, and a legitimate help desk does not need a user's one-time code, so she should refuse, verify the request by calling the help desk at its published number, and report the attempt. Trusting the matching caller ID is the mistake the attacker counts on, because the number shown on the screen is easy to fake."
  }
],
}
