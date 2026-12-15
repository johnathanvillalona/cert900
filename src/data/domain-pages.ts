/**
 * Written content for the per-domain study pages (src/screens/DomainPage.tsx).
 *
 * Every page here needs a slug in DOMAIN_PAGE_SLUGS (src/data/routes.ts) and
 * generated samples in src/data/domain-samples.ts; domain-pages.test.ts checks
 * all three agree. The text summarizes each domain in our own words. It must
 * never copy the vendor's objective bullets.
 */

export interface DomainConcept {
  readonly term: string
  readonly text: string
}

export interface DomainFaq {
  readonly q: string
  readonly a: string
}

export interface DomainPageContent {
  /** Short domain name for headings and links, without the number. */
  readonly name: string
  /** `<title>`; the page heading is built from the exam and domain names. */
  readonly metaTitle: string
  /** Meta description, 160 characters at most. */
  readonly description: string
  readonly intro: readonly string[]
  readonly covers: readonly string[]
  readonly concepts: readonly DomainConcept[]
  readonly traps: readonly string[]
  readonly faq: readonly DomainFaq[]
}

/** When the pages were last checked against the vendor's exam page. */
export const DOMAIN_PAGES_REVIEWED_ON = "2026-12-15"

export const DOMAIN_SOURCES: Record<string, { readonly title: string; readonly url: string }> = {
  "220-1201": { title: "CompTIA A+ certification page", url: "https://www.comptia.org/en-us/certifications/a/" },
}

const practiceAnswer = (name: string) =>
  `Read the key concepts, answer the sample questions, then start a topic drill limited to ${name}. Each answer comes with an explanation and a link to the matching video lesson.`

export const DOMAIN_PAGES: Record<string, Record<number, DomainPageContent>> = {
  "220-1201": {
    1: {
      name: "Mobile Devices",
      metaTitle: "A+ Core 1 Mobile Devices practice questions | Cert900",
      description:
        "Study the Mobile Devices domain of CompTIA A+ Core 1 (220-1201): laptop parts, accessories and mobile connectivity, with practice questions and answers.",
      intro: [
        "Domain 1.0 of the CompTIA A+ Core 1 exam covers the laptops, phones and tablets that support technicians handle every day.",
        "You'll replace common laptop parts, connect accessories, and get a mobile device onto the right networks, accounts and management tools.",
      ],
      covers: [
        "Replacing and upgrading laptop parts such as the battery, memory, storage, keyboard and wireless card.",
        "Parts housed in the laptop lid, such as the webcam, microphone, and the Wi-Fi antenna and its connector.",
        "Connecting accessories by cable or wirelessly, and choosing between a docking station and a port replicator.",
        "Getting phones and tablets online over cellular, Wi-Fi and Bluetooth, and sharing a connection with a hotspot.",
        "Setting up email, synchronization and mobile device management for company and personal devices.",
      ],
      concepts: [
        { term: "Laptop memory and storage", text: "Laptops use SODIMM memory modules, which are shorter than desktop DIMMs. Storage upgrades are usually a 2.5-inch SATA drive or an M.2 SSD, and the M.2 slot may support SATA, NVMe or both." },
        { term: "Batteries", text: "Most current laptops have internal lithium-ion batteries that you replace with the case open. A swollen battery is a safety hazard, so power the device off and replace the battery instead of charging it." },
        { term: "Parts in the lid", text: "The Wi-Fi antenna, webcam and microphone usually sit in the display bezel. A lid or hinge repair can pinch or disconnect the antenna leads and weaken the wireless signal." },
        { term: "Bluetooth pairing", text: "Bluetooth connects nearby accessories such as headsets, keyboards and mice. To pair, turn on Bluetooth, put the accessory in pairing mode and select it on the device. Enter or confirm the PIN if asked, then test that the accessory works." },
        { term: "NFC", text: "Near-field communication works over a few centimeters. Phones use it for contactless payments and to pair or exchange data with another device held close by." },
        { term: "Docking stations and port replicators", text: "A port replicator copies the laptop's ports to a desk unit through one connection. A docking station adds more, such as extra display outputs, charging or expansion. Many current docks connect over USB-C or Thunderbolt." },
        { term: "Hotspot and tethering", text: "A mobile hotspot shares a phone's cellular data with other devices over Wi-Fi. Tethering shares it over a USB cable or Bluetooth. Both use the phone's data plan, and some carriers limit them." },
        { term: "Mobile device management", text: "MDM lets an organization enroll devices, push settings and apps, require a passcode, and lock or wipe a lost device. For a BYOD phone, the organization usually manages only its own apps and data, which some products call mobile application management (MAM)." },
        { term: "Location services", text: "Phones find their position with GPS and with nearby cell towers and Wi-Fi networks. Apps must ask for permission to use location, and you can turn it off for each app." },
        { term: "Synchronization", text: "Contacts, calendars, email, photos and files can sync with a cloud account or a computer. When data is missing on one device, check which account it syncs to and whether sync is turned on for that data." },
      ],
      traps: [
        "Planning a memory or storage upgrade on a laptop where the question says the part is soldered to the motherboard.",
        "Mixing up a docking station with a port replicator, or a Wi-Fi hotspot with USB or Bluetooth tethering.",
        "Forgetting that the Wi-Fi antenna runs through the display, so a damaged lid or hinge can weaken the wireless signal.",
        "Applying company-owned device settings to a BYOD phone when the scenario asks to control only the company's apps and data.",
      ],
      faq: [
        { q: "What does the Mobile Devices domain of A+ Core 1 cover?", a: "Laptop hardware, mobile accessories and connection methods, and mobile network and app support. You install and replace laptop parts, then connect and configure phones and tablets." },
        { q: "Where are mobile device problems tested on A+ Core 1?", a: "Most mobile device symptoms are tested in domain 5.0, Hardware and Network Troubleshooting. Domain 1.0 also asks you to monitor laptop hardware and replace failing parts, so the two overlap." },
        { q: "How should I practice the Mobile Devices domain?", a: practiceAnswer("Mobile Devices") },
      ],
    },
    2: {
      name: "Networking",
      metaTitle: "A+ Core 1 Networking practice questions | Cert900",
      description:
        "Study the Networking domain of CompTIA A+ Core 1 (220-1201): ports, protocols, Wi-Fi, DHCP, DNS and SOHO setup, with practice questions and answers.",
      intro: [
        "Domain 2.0 of the CompTIA A+ Core 1 exam covers how small networks fit together: ports and protocols, the devices that move traffic, wireless standards and the services that hosts provide.",
        "You'll also configure a small office or home office (SOHO) network and choose the right tool for cable work.",
      ],
      covers: [
        "TCP and UDP, and the standard port numbers of common services such as HTTPS, SSH, DNS and RDP.",
        "Network hardware, including routers, managed and unmanaged switches, access points, firewalls and Power over Ethernet.",
        "Wi-Fi standards and frequency bands, plus short-range wireless such as Bluetooth, NFC and RFID.",
        "Services on the network, such as DNS, DHCP, file and print servers, mail and authentication servers.",
        "Addressing and SOHO setup: IPv4 and IPv6, DHCP scopes and reservations, DNS records, VLANs and VPNs.",
        "Internet connection types, network types, and hand tools such as crimpers, cable testers and toner probes.",
      ],
      concepts: [
        { term: "TCP and UDP", text: "TCP sets up a connection and confirms delivery, so it suits web pages and file transfers. UDP sends without confirmation, which keeps delay low for DNS lookups, streaming and voice." },
        { term: "Ports to know", text: "Match each service to its port: FTP 20 and 21, SSH 22, Telnet 23, SMTP 25, DNS 53, DHCP 67 and 68, HTTP 80, POP3 110, NetBIOS 137 to 139, IMAP 143, LDAP 389, HTTPS 443, SMB 445 and RDP 3389." },
        { term: "Switches and PoE", text: "A switch forwards traffic to the right port inside a network, and a managed switch adds VLANs and monitoring. Power over Ethernet carries power on the data cable, so an access point or desk phone needs no separate adapter." },
        { term: "Wi-Fi bands", text: "The 2.4 GHz band reaches farther and passes through walls better, but it has few non-overlapping channels and more interference. The 5 GHz and 6 GHz bands carry more data over a shorter range, and Wi-Fi 6E added 6 GHz." },
        { term: "DHCP", text: "DHCP hands out IP addresses from a scope, along with the default gateway and DNS server. A reservation ties one address to a device's MAC address, so a printer always gets the same IP. An address starting with 169.254 means the device did not reach a DHCP server." },
        { term: "DNS records", text: "An A record maps a name to an IPv4 address and an AAAA record maps it to IPv6. MX names the mail server, CNAME creates an alias, and TXT records hold email checks such as SPF, DKIM and DMARC." },
        { term: "Private addresses and NAT", text: "Home and office networks use private IPv4 ranges: 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16. The router translates them to its public address with network address translation (NAT)." },
        { term: "VLANs and VPNs", text: "A VLAN splits one physical switch into separate logical networks, such as staff and guest. A VPN builds an encrypted tunnel across the internet so a remote user can reach the office network." },
        { term: "Cable tools", text: "A crimper attaches RJ45 connectors, and a punchdown tool seats wires in a patch panel or keystone jack. A cable tester checks the wire pairs, and a toner probe traces one cable through a bundle." },
      ],
      traps: [
        "Mixing up POP3 (110) and IMAP (143). IMAP keeps mail on the server and syncs folders across devices.",
        "Reading a 169.254 address as a static setting. It means the device could not get an address from DHCP.",
        "Choosing an unmanaged switch when the scenario needs VLANs or port monitoring.",
        "Picking 2.4 GHz for speed. It wins on range and wall penetration, not on throughput.",
      ],
      faq: [
        { q: "Do I need to memorize port numbers for A+ Core 1?", a: "Yes. Expect questions that ask you to match a service to its port or protocol, so learn the port, the protocol and what the service does together. The common network ports page lists them in one table." },
        { q: "Is subnetting on the CompTIA A+ exam?", a: "Not in depth. A+ expects you to recognize private, public and APIPA addresses and to read a subnet mask and default gateway. Calculating subnets is a bigger part of Network+ and CCNA." },
        { q: "How should I practice the Networking domain?", a: practiceAnswer("Networking") },
      ],
    },
    3: {
      name: "Hardware",
      metaTitle: "A+ Core 1 Hardware practice questions | Cert900",
      description:
        "Study the Hardware domain of CompTIA A+ Core 1 (220-1201): cables, RAM, storage, RAID, motherboards, power and printers, with practice questions and answers.",
      intro: [
        "Domain 3.0 of the CompTIA A+ Core 1 exam covers the parts inside and around a PC: displays, cables, memory, storage, motherboards, CPUs and power supplies.",
        "It also covers the printers and multifunction devices that users depend on, from setup to replacing consumables.",
      ],
      covers: [
        "Display panel types such as IPS, TN, VA, OLED and mini-LED, and traits like resolution, refresh rate and color gamut.",
        "Network, video, peripheral and storage cables, and the connectors on each end.",
        "Memory types and channels, and choosing RAM that a motherboard supports.",
        "Storage devices and interfaces, including SATA, NVMe and M.2, plus RAID levels.",
        "Motherboard form factors, expansion slots, BIOS and UEFI settings, and CPU features.",
        "Power supply ratings and connectors, and cooling with fans, heat sinks and thermal paste.",
        "Installing and configuring printers and multifunction devices, and maintaining laser, inkjet, thermal and impact printers.",
      ],
      concepts: [
        { term: "Display panels", text: "An LCD panel needs a backlight, and IPS, TN and VA are types of LCD. Each OLED pixel makes its own light, and mini-LED is an LCD with many small backlight zones." },
        { term: "Twisted-pair categories", text: "Cat 5e supports 1 Gbps, Cat 6 supports 10 Gbps up to about 55 meters, and Cat 6a supports 10 Gbps to the full 100 meters. Use plenum-rated cable in the air-handling space above a drop ceiling." },
        { term: "Fiber", text: "Single-mode fiber uses a narrow core and a laser to reach long distances. Multimode fiber has a wider core and suits shorter runs inside a building. Common fiber connectors are LC, SC and ST." },
        { term: "Video connectors", text: "HDMI and DisplayPort carry digital video and audio over one cable. DVI and VGA carry video only, and VGA is analog. A USB-C port can carry DisplayPort video when the device supports it." },
        { term: "Memory", text: "Desktops use DIMMs and laptops use SODIMMs. DDR4 and DDR5 modules have the notch in different places, so neither fits the other's slot. Install matched modules in the paired slots to run in dual-channel mode." },
        { term: "Storage interfaces", text: "SATA connects 2.5-inch and 3.5-inch drives. M.2 is a form factor, and an M.2 drive can use either SATA or NVMe, which runs over PCIe and is much faster. Check which one the slot supports before you buy." },
        { term: "RAID", text: "RAID 0 stripes data for speed with no redundancy. RAID 1 mirrors two drives. RAID 5 stripes with parity and survives one drive failure, RAID 6 survives two, and RAID 10 mirrors and stripes across at least four drives." },
        { term: "BIOS and UEFI settings", text: "Firmware settings control the boot order, Secure Boot, the TPM, virtualization support and passwords. Secure Boot loads only boot software signed with a key the firmware trusts, and the TPM protects BitLocker keys until startup checks pass." },
        { term: "Power supplies", text: "A desktop power supply converts AC wall power to 3.3, 5 and 12 volts DC. Check the wattage, the 24-pin motherboard and CPU power connectors, and the input voltage before you install one." },
        { term: "Laser printer upkeep", text: "Laser printers need fresh toner, a periodic maintenance kit that usually includes a fuser and rollers, calibration and regular cleaning. The fuser uses heat and pressure to bond toner to the page." },
        { term: "Multifunction devices", text: "Install the right driver, then configure scan destinations such as email or a network share. User authentication and badge release keep printed pages from sitting in the output tray." },
      ],
      traps: [
        "Treating M.2 as a speed. It is a shape, and the interface it uses, SATA or NVMe, sets the speed.",
        "Calling RAID 0 fault tolerant. If one drive fails, the whole array is lost.",
        "Blaming the toner cartridge when toner rubs off the page. That points to the fuser.",
        "Installing DDR5 in a DDR4 motherboard. The notch is in a different place, so the module does not fit.",
      ],
      faq: [
        { q: "Do I need to know printers for A+ Core 1?", a: "Yes. The Hardware domain covers installing printers and multifunction devices and replacing their consumables. For laser printers, learn routine upkeep such as replacing toner and installing maintenance kits, and learn which print defects point to which part." },
        { q: "Which cables and connectors should I learn first?", a: "Start with twisted-pair categories and RJ45 wiring, then video connectors and USB types. The A+ cables and connectors page groups them in one reference." },
        { q: "How should I practice the Hardware domain?", a: practiceAnswer("Hardware") },
      ],
    },
    4: {
      name: "Virtualization and Cloud Computing",
      metaTitle: "A+ Core 1 Virtualization and Cloud practice questions | Cert900",
      description:
        "Study the Virtualization and Cloud Computing domain of CompTIA A+ Core 1 (220-1201): hypervisors, VMs, VDI and cloud models, with practice questions.",
      intro: [
        "Domain 4.0 of the CompTIA A+ Core 1 exam covers why organizations run virtual machines and how cloud services are delivered.",
        "You'll compare hypervisors, explain what a virtual machine needs from its host, and match a scenario to the right cloud model.",
      ],
      covers: [
        "Reasons to virtualize, such as testing, sandboxing, running legacy software and using more than one operating system on one computer.",
        "Type 1 and type 2 hypervisors, containers and virtual desktop infrastructure (VDI).",
        "What a virtual machine needs from its host: CPU support, memory, storage, network settings and security controls such as isolation and patching.",
        "Cloud deployment models (public, private, hybrid and community) and service models (IaaS, PaaS and SaaS).",
        "Cloud characteristics, including shared and dedicated resources, multitenancy, metered use with data transfer charges, elasticity, availability and file synchronization.",
      ],
      concepts: [
        { term: "Hypervisor types", text: "A type 1 hypervisor runs directly on the hardware, as on a data center host. A type 2 hypervisor runs as an application on a desktop operating system, which suits labs and testing." },
        { term: "Host requirements", text: "The CPU and firmware must support hardware virtualization, such as Intel VT-x or AMD-V, and you may need to turn it on in UEFI. Each virtual machine also needs its own share of memory and disk space." },
        { term: "Virtual networking", text: "A virtual machine can share the host's connection through NAT or join the physical network as a bridged device. An internal or private network keeps traffic inside the host, and depending on the hypervisor the host itself may be left out." },
        { term: "Containers", text: "A container packages an application with its libraries but shares the host's operating system kernel. It starts faster and uses less memory than a full virtual machine." },
        { term: "Virtual desktop infrastructure", text: "VDI runs user desktops on servers in a data center or the cloud. Users connect from thin clients or their own devices, and the desktop stays the same wherever they sign in." },
        { term: "Service models", text: "With IaaS you rent servers, storage and networks and manage the operating system yourself. PaaS adds a managed platform for deploying your own code. SaaS is a finished application, such as web-based email." },
        { term: "Deployment models", text: "A public cloud shares a provider's infrastructure among many customers. A private cloud serves one organization. A hybrid cloud connects the two, and a community cloud is shared by organizations with common needs." },
        { term: "Elasticity and metering", text: "Rapid elasticity adds or removes resources as demand changes. Metered utilization means you pay for what you use, such as compute hours or stored gigabytes. Many providers also charge for data leaving the cloud, called egress." },
      ],
      traps: [
        "Calling a container a virtual machine. Containers share the host's kernel, while each virtual machine runs a full operating system.",
        "Mixing up PaaS and SaaS. If the customer deploys their own code, it is PaaS; if they only use the application, it is SaaS.",
        "Forgetting to turn on virtualization support in UEFI when a hypervisor will not start a virtual machine.",
      ],
      faq: [
        { q: "Is cloud computing on A+ Core 1 or Core 2?", a: "Mostly Core 1, where virtualization and cloud computing form domain 4.0 of exam 220-1201. Core 2 covers operating systems, security, software troubleshooting and operational procedures, and it also asks you to set up cloud productivity tools such as email and storage sync." },
        { q: "How much cloud knowledge does A+ expect?", a: "Know the definitions and when each one fits. A+ asks you to recognize cloud models and characteristics in a scenario. AWS Cloud Practitioner and AZ-900 go deeper into provider services, and architect exams cover designing cloud solutions." },
        { q: "How should I practice the Virtualization and Cloud Computing domain?", a: practiceAnswer("Virtualization and Cloud Computing") },
      ],
    },
    5: {
      name: "Hardware and Network Troubleshooting",
      metaTitle: "A+ Core 1 Troubleshooting practice questions | Cert900",
      description:
        "Study the Hardware and Network Troubleshooting domain of CompTIA A+ Core 1 (220-1201): the troubleshooting method and common symptoms, with practice questions.",
      intro: [
        "Domain 5.0 of the CompTIA A+ Core 1 exam brings the other domains together. Most questions describe a symptom and ask for the likely cause or the best next step.",
        "The problems cover PCs, drives, displays, mobile devices, networks and printers. CompTIA recommends a six-step troubleshooting method for working through them.",
      ],
      covers: [
        "Reading a hardware or network symptom and choosing the most likely cause and the best next step.",
        "Motherboard, memory, CPU and power problems, such as no power, no POST, overheating and random shutdowns.",
        "Storage and RAID problems, including clicking drives, SMART warnings and a missing boot device.",
        "Display and projector problems, such as a dim picture, dead pixels or the wrong input source.",
        "Mobile device problems, including swollen batteries, poor charging, overheating and liquid damage.",
        "Network and printer problems, such as limited connectivity, slow or dropped wireless, paper jams and faded or smeared print.",
      ],
      concepts: [
        { term: "The troubleshooting method", text: "CompTIA recommends six steps: identify the problem, establish a theory of probable cause, test the theory, establish a plan of action and implement it, verify full system functionality, and document findings, actions and outcomes." },
        { term: "Back up before you change anything", text: "While you identify the problem, ask the user what changed and back up their data before you change anything. With a failing drive, copy the data first and diagnose after." },
        { term: "No POST", text: "If a PC powers on but does not POST, note any beep codes or diagnostic LEDs. Then reseat or test the memory, check the CPU power connector, and strip the system down to the parts it needs to start." },
        { term: "Overheating", text: "Shutdowns under load with the fans at full speed suggest overheating. Check for dust, failed fans and dried thermal paste between the CPU and the heat sink." },
        { term: "Drive warning signs", text: "Clicking or grinding noises, SMART errors, slow reads and files that disappear all point to a failing drive. Back up the data first, then replace the drive." },
        { term: "Display symptoms", text: "A laptop that shows a picture on an external monitor but not on its own screen points to the panel, backlight or display cable. Dead pixels stay dark and stuck pixels stay one color." },
        { term: "Network symptoms", text: "A 169.254 address means the device did not get a DHCP lease. If you can reach an IP address but not a name, suspect DNS. Intermittent wireless often comes from interference, distance or overlapping channels." },
        { term: "Printer symptoms", text: "Toner that smears or rubs off points to the fuser. Marks that repeat at even intervals point to a roller or the drum, and faded print often means low toner or an economy setting." },
        { term: "Mobile device symptoms", text: "A swollen battery is a fire risk, so stop charging and replace it. Fast drain and heat while idle often come from a misbehaving app, so check battery use by app before you replace hardware." },
      ],
      traps: [
        "Replacing the motherboard after a no POST fault before you reseat the memory and check the CPU power connector.",
        "Skipping the backup when a drive starts to fail.",
        "Blaming the whole network when only one device has a 169.254 address.",
        "Replacing a laptop screen when an external monitor also shows no picture, which points to the graphics or motherboard instead.",
      ],
      faq: [
        { q: "What are the CompTIA A+ troubleshooting steps?", a: "Identify the problem, establish a theory of probable cause, test the theory, establish a plan of action and implement it, verify full system functionality, and document findings, actions and outcomes. CompTIA presents them as recommended practice." },
        { q: "Is troubleshooting only on A+ Core 1?", a: "No. Core 1 covers hardware and network problems, and Core 2 (220-1202) has its own domain for operating system and software problems." },
        { q: "How should I practice the Hardware and Network Troubleshooting domain?", a: practiceAnswer("Hardware and Network Troubleshooting") },
      ],
    },
  },
}
