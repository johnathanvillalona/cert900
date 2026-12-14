// Free and paid study options by vendor, for the "Free vs paid study
// resources" page. Every entry was checked against the vendor's or creator's
// own page on 2026-12-14. Offers, names and prices change often: re-check the
// whole file before editing any of it, and update CHECKED_ON when you do.
// Links go to the providers' own pages, never through affiliate links.

export const CHECKED_ON = "December 14, 2026"

export interface StudyOption {
  name: string
  url?: string
  cost: "Free" | "Paid"
  /** official = published by the exam vendor */
  official: boolean
  note: string
}

export interface VendorOptions {
  vendor: string
  exams: string
  options: StudyOption[]
  /** retake and renewal facts a learner weighs before paying */
  policy: string
}

export const VENDOR_OPTIONS: VendorOptions[] = [
  {
    vendor: "CompTIA",
    exams: "A+, Network+, and Security+",
    options: [
      { name: "Exam objectives", url: "https://www.comptia.org/en-us/certifications/", cost: "Free", official: true, note: "The official list of what each exam covers, linked from every certification page. Study from the objectives for the exact exam code you will take." },
      { name: "CompTIA practice questions", url: "https://www.comptia.org/en-us/certifications/security/v8/practice-questions/", cost: "Free", official: true, note: "Sample questions with answers, published for Security+ V8, Security+ V7, and Network+. No sign-in is needed. No set was available for A+ when this page was checked." },
      { name: "Performance-based question demo", url: "https://demosim.comptia.org/", cost: "Free", official: true, note: "An interactive sample PBQ that shows how simulation questions work before you sit the exam." },
      { name: "Professor Messer video courses", url: "https://www.professormesser.com/", cost: "Free", official: false, note: "Complete video courses for A+ Core 1 and Core 2, Network+, and Security+ SY0-701. The SY0-801 course is still being released." },
      { name: "CertMaster Practice, Learn, Labs, and Perform", url: "https://www.comptia.org/en-us/resources/certmaster-training/", cost: "Paid", official: true, note: "CompTIA's own practice exams, courses, and hands-on labs. CertMaster Perform was previously called CertMaster Learn + Labs." },
    ],
    policy: "Every attempt is paid. You can retake right away after a first failed attempt, then wait 14 days before any later attempt. Some exam vouchers are sold with a retake included.",
  },
  {
    vendor: "Cisco",
    exams: "CCNA",
    options: [
      { name: "CCNA exam topics", url: "https://learningnetwork.cisco.com/s/ccna-v2-exam-topics", cost: "Free", official: true, note: "The official topic list. CCNA v1.1 can be taken until February 2, 2027, and v2.0 starts on February 3, 2027 with the same exam code, 200-301." },
      { name: "Cisco Networking Academy CCNA courses", url: "https://www.netacad.com/catalogs/learn?category=course&certification=ccna", cost: "Free", official: true, note: "Cisco's own CCNA course material." },
      { name: "Cisco Packet Tracer", url: "https://www.netacad.com/cisco-packet-tracer", cost: "Free", official: true, note: "A network simulator for practicing configuration without real equipment." },
      { name: "Cisco Modeling Labs Free", url: "https://developer.cisco.com/docs/modeling-labs/cml-free/", cost: "Free", official: true, note: "A single-user lab with real Cisco software images, limited to five network nodes." },
      { name: "Jeremy's IT Lab", url: "https://www.jeremysitlab.com/ccna-resources/", cost: "Free", official: false, note: "A complete CCNA 200-301 video course, written for v1.1 of the exam." },
      { name: "Cisco practice exams and Official Cert Guide", url: "https://learningnetworkstore.cisco.com/assessments-and-practice-exams", cost: "Paid", official: true, note: "Official practice exams from the Cisco Learning Network Store. The Cisco Press Official Cert Guide is sold separately." },
    ],
    policy: "Every attempt is paid. After a failed attempt at an associate exam such as CCNA, wait 5 calendar days before retaking it.",
  },
  {
    vendor: "AWS",
    exams: "AI Practitioner, Cloud Practitioner, and Solutions Architect - Associate",
    options: [
      { name: "Exam guides", url: "https://docs.aws.amazon.com/aws-certification/latest/examguides/aws-certification-exam-guides.html", cost: "Free", official: true, note: "The official domains, weights, and in-scope services for each exam." },
      { name: "Official Practice Question Sets and Exam Prep courses", url: "https://aws.amazon.com/certification/certification-prep/", cost: "Free", official: true, note: "20 official practice questions per exam and short exam prep courses on AWS Skill Builder, with a free account." },
      { name: "Tutorials Dojo free samplers", url: "https://portal.tutorialsdojo.com/product-category/free-practice-exams/", cost: "Free", official: false, note: "Free sample sets for Cloud Practitioner, AI Practitioner, and Solutions Architect - Associate." },
      { name: "AWS Official Practice Exams", url: "https://aws.amazon.com/certification/certification-prep/", cost: "Paid", official: true, note: "Full-length official practice exams and longer prep courses, included with an AWS Skill Builder subscription." },
    ],
    policy: "Every attempt is paid. Wait 14 days before retaking a failed exam. After you earn an AWS certification, you get 50% off your next AWS exam.",
  },
  {
    vendor: "Microsoft",
    exams: "AZ-900, AZ-104, and SC-900",
    options: [
      { name: "Exam study guides", url: "https://aka.ms/AZ104-StudyGuide", cost: "Free", official: true, note: "The official skills measured for each exam, with links to training. Replace AZ104 in the link with AZ900 or SC900 for the other exams." },
      { name: "Microsoft Learn training", url: "https://learn.microsoft.com/en-us/training/", cost: "Free", official: true, note: "Free learning paths for every exam. Learn no longer provides sandboxes, so hands-on exercises need your own Azure subscription." },
      { name: "Practice Assessments", url: "https://learn.microsoft.com/en-us/credentials/certifications/practice-assessments-for-microsoft-certifications", cost: "Free", official: true, note: "Official practice questions with unlimited attempts. The current versions need a Microsoft sign-in." },
      { name: "Exam Sandbox", url: "https://go.microsoft.com/fwlink/?linkid=2226877", cost: "Free", official: true, note: "A demo of the exam interface and question types." },
      { name: "Tutorials Dojo free samplers", url: "https://portal.tutorialsdojo.com/product-category/free-practice-exams/", cost: "Free", official: false, note: "Free sample sets for AZ-900 and SC-900." },
      { name: "Exam Replay", url: "https://learn.microsoft.com/en-us/credentials/certifications/deals", cost: "Paid", official: true, note: "An exam voucher bundled with one retake, both valid for 12 months." },
    ],
    policy: "Every attempt is paid. Wait 24 hours after a first failed attempt and 14 days between later attempts, up to five attempts in 12 months. AZ-104 renews every year through a free online assessment; AZ-900 and SC-900 do not expire.",
  },
]

/** Paid third-party practice tests. Coverage only; no prices. */
export const PAID_PRACTICE: { name: string; url: string; covers: string }[] = [
  { name: "MeasureUp", url: "https://www.measureup.com/", covers: "AZ-900, AZ-104, SC-900, AWS Cloud Practitioner, AI Practitioner, Solutions Architect - Associate, CCNA, Network+, and Security+ SY0-701. No SY0-801 test as of this check." },
  { name: "Tutorials Dojo", url: "https://portal.tutorialsdojo.com/product-category/practice-exams/", covers: "AWS Cloud Practitioner, AI Practitioner, Solutions Architect - Associate, AZ-900, AZ-104, and SC-900. No CompTIA or Cisco tests." },
  { name: "Boson ExSim-Max", url: "https://boson.com/exsim-max-practice-exams/", covers: "CCNA, A+ Core 1 and Core 2, Network+, and Security+ SY0-701. No SY0-801 test as of this check." },
]
