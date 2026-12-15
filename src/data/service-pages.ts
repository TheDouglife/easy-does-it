// Content for the individual service pages at /services/<id>/.
// One entry per service in services.ts (same id). The page template is
// src/pages/services/[slug].astro; the header is src/components/ServiceHero.astro.
//
// HEADER ART: drop a 4:3 illustration (about 1600 × 1200, JPG) into
// src/assets/images/services/ named after the id, e.g. computer-repair.jpg,
// and the page picks it up automatically (also used as its social sharing image).
// Until then the header shows the service icon. `art` below can point a page at
// an existing wide scene instead; `focus` is the CSS object-position for cropping.
//
// Keep FAQ answers true to how the business works: they are shown on the page
// AND sent to Google as FAQPage structured data.

import { services, type Service } from "./services";

export type ServicePage = {
  /** <title>, 50–60 characters, most important words first. */
  metaTitle: string;
  /** Meta description, 120–155 characters. */
  metaDescription: string;
  /** H1. */
  heading: string;
  /** Lead paragraph under the H1. */
  intro: string;
  /** schema.org serviceType (plain words, how people search for it). */
  serviceType: string;
  /** Short problem phrases: the pop-ups in the header and the "Sound familiar?" cards. */
  problems: [string, string, string, string];
  /** The "fixed" message that replaces the pop-ups in the header. */
  fixed: string;
  /** "What we do" steps. */
  whatWeDo: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  /** ids of related services, shown at the bottom of the page. */
  related: Service["id"][];
  /** Optional existing scene to use until dedicated art exists. */
  art?:
    | "in-home-wifi-setup"
    | "game-day-watch-party"
    | "safe-online-night-deck"
    | "service-phone-internet-help";

  // ---- Optional deeper sections (a fully built-out page). Each shows only when filled in. ----
  /** "What's usually behind it": each problem and what we check. */
  causes?: { problem: string; text: string }[];
  /** "Repair or replace?" questions we go through with you. */
  decide?: {
    title?: string;
    intro: string;
    questions: string[];
    outro: string;
    link?: { href: string; label: string };
  };
  /** "Before your visit" checklist. */
  prepare?: string[];
  /** Show a worked price example in the price section. */
  priceExample?: boolean;
  /** Show the "your files come first" backup note. */
  files?: boolean;
  /** CSS object-position for the header art crop. */
  focus?: string;
  /** Alt text for the header art (describes the scene, names the service). */
  artAlt?: string;
};

export const servicePages: Record<string, ServicePage> = {
  "computer-repair": {
    metaTitle: "Computer & Laptop Repair in The Villages, FL | Easy Does IT",
    metaDescription:
      "Computer won’t start, freezes or shows errors? In-home computer and laptop repair in The Villages, FL: $99 first hour, no trip charge, or $75 by phone.",
    heading: "Computer and laptop repair in The Villages, FL",
    intro:
      "Desktop or laptop not starting, freezing or showing error messages? We find out what is wrong and fix it, or tell you plainly if it is time to replace it.",
    serviceType: "Computer repair",
    problems: [
      "Won’t turn on",
      "Stuck restarting",
      "Error message on screen",
      "Broke after an update",
    ],
    fixed: "Up and running again",
    whatWeDo: [
      {
        title: "Find what is really wrong",
        text: "We test the computer and explain in plain English what is causing the trouble before anything is changed.",
      },
      {
        title: "Fix it at home or remotely",
        text: "Startup trouble, freezing, error messages and updates that went wrong, fixed at your desk or by phone and internet.",
      },
      {
        title: "Straight advice on repair or replace",
        text: "If a repair is not worth the money, we tell you, and can set up a new computer for you.",
      },
    ],
    causes: [
      {
        problem: "Won’t turn on",
        text: "We start with the simple things: the charger or power supply, the outlet or power strip, and the battery on a laptop. Then we look at whether the computer itself is failing.",
      },
      {
        problem: "Stuck restarting",
        text: "Often a stuck or failed update, a startup problem or a failing drive. We find out which one, and if the drive is failing, we get your files to safety before anything else.",
      },
      {
        problem: "Error messages and freezing",
        text: "We note the exact message, then check the drive, the memory and the programs that start with the computer to find what is behind it.",
      },
      {
        problem: "Broke after an update",
        text: "We finish or roll back the update properly, then check that your programs, email and printer work again.",
      },
    ],
    decide: {
      intro:
        "Not every computer is worth fixing. Before you spend money on a repair, we go through these questions with you:",
      questions: [
        "How old is it, and is it still getting security updates?",
        "Does it still run what you need: email, photos, video calls, your banking?",
        "What would the repair or part cost, compared with a replacement?",
        "Are your files safe either way?",
      ],
      outro:
        "Then you decide. If a new computer makes more sense, we can set it up and move your files across.",
      link: {
        href: "/services/new-computer/",
        label: "About new computer setup",
      },
    },
    prepare: [
      "The computer and its charger or power cable",
      "A photo of any error message, taken with your phone",
      "When the trouble started, and anything that changed just before",
      "Your passwords, if you have them written down. You type them in yourself.",
    ],
    priceExample: true,
    files: true,
    art: "service-phone-internet-help",
    focus: "50% 0%",
    artAlt:
      "Computer help: a resident at her desktop computer smiles and waves to the Easy Does IT technician on a video call",
    faqs: [
      {
        q: "Do I have to bring my computer in?",
        a: "No. We come to your home, with no trip charge anywhere in The Villages, or help by phone and internet when the problem can be fixed safely that way.",
      },
      {
        q: "My computer runs Windows 10. Is that a problem?",
        a: "Microsoft stopped free security updates for most Windows 10 computers in October 2025. We can check whether your computer can move to Windows 11, and explain your options plainly if it can’t.",
      },
      {
        q: "What if my computer can’t be fixed?",
        a: "Diagnosis time is charged at the normal hourly rate, even if the problem cannot be fixed. If a repair is not worth it, we tell you plainly and can set up a replacement for you.",
      },
      {
        q: "Do you work on Macs as well as Windows computers?",
        a: "Yes. We help with Windows PCs and Macs, both desktops and laptops.",
      },
      {
        q: "What if a part is needed?",
        a: "We tell you the price of the part before ordering it.",
      },
      {
        q: "Do you repair cracked screens?",
        a: "No. We do not do screen repairs.",
      },
    ],
    related: ["slow-computer", "virus-removal", "new-computer"],
  },

  "slow-computer": {
    metaTitle: "Slow Computer Tune-Up in The Villages, FL | Easy Does IT",
    metaDescription:
      "Slow computer? We clear out unneeded programs, install updates safely and tidy startup and storage. Tune-ups in The Villages, FL, at home or by phone.",
    heading: "Slow-computer tune-ups in The Villages, FL",
    intro:
      "A computer that takes forever to start or open programs can often be sped up without buying a new one. We do it at your home or by phone and internet.",
    serviceType: "Computer tune-up",
    problems: [
      "Takes forever to start",
      "Programs slow to open",
      "Storage almost full",
      "Updates waiting for weeks",
    ],
    fixed: "Running smoothly",
    whatWeDo: [
      {
        title: "Clear out what you don’t need",
        text: "We remove the unneeded programs that slow your computer down.",
      },
      {
        title: "Install updates safely",
        text: "We bring Windows or macOS and your programs up to date, so you are not left with half-finished updates.",
      },
      {
        title: "Tidy startup and storage",
        text: "We stop unneeded programs launching at startup and free up storage space.",
      },
    ],
    causes: [
      {
        problem: "Takes forever to start",
        text: "Usually too many programs launching when the computer starts, a nearly full drive, or an older hard drive that may need [repair or replacing](/services/computer-repair/). We check what starts with the computer and how healthy the drive is.",
      },
      {
        problem: "Programs slow to open",
        text: "Often not enough memory for everything that is running, or something working away in the background, sometimes [unwanted software](/services/virus-removal/). We look at what is using the computer’s memory and processor.",
      },
      {
        problem: "Storage almost full",
        text: "Old downloads, duplicate photos, temporary files and programs you no longer use add up. We clear the temporary clutter and show you what is taking the space, so you decide what goes.",
      },
      {
        problem: "Updates waiting for weeks",
        text: "Updates that never finish can slow everything down and leave security holes. We get them installed properly.",
      },
    ],
    decide: {
      title: "Tune-up or new computer?",
      intro:
        "A tune-up costs far less than a new computer, but it can’t make old hardware new. We look at these with you:",
      questions: [
        "How old is the computer, and is it still getting security updates?",
        "Does it have an older spinning hard drive? Replacing it with a solid-state drive can make a big difference.",
        "Is it slow at everything, or only at certain things?",
        "Would the cost of a tune-up or upgrade come close to the price of a new computer?",
      ],
      outro:
        "Then you decide. If a new computer makes more sense, we can set it up and move your files across.",
      link: {
        href: "/services/new-computer/",
        label: "About new computer setup",
      },
    },
    prepare: [
      "The computer and its charger or power cable",
      "A list of the programs you use most, so nothing you need gets removed",
      "Roughly when it started getting slow",
      "Your passwords, if you have them written down. You type them in yourself.",
    ],
    priceExample: true,
    files: true,
    faqs: [
      {
        q: "Will a tune-up delete my files or photos?",
        a: "No. A tune-up removes unneeded programs and temporary files, not your documents or photos. If you don’t have a backup, we can help you make one first.",
      },
      {
        q: "Can you speed up my computer over the phone and internet?",
        a: "Yes. Tune-ups are one of the jobs that suit phone & internet help, at $75 for the first hour. We first check that it can be done safely this way.",
      },
      {
        q: "Do I need a new computer?",
        a: "Not always. A slow computer can often be sped up without buying a new one. If yours can’t, we tell you plainly before you spend more.",
      },
      {
        q: "Do you need to come to my home?",
        a: "No. A tune-up can be done at your home or by phone and internet, whichever you prefer.",
      },
    ],
    related: ["computer-repair", "virus-removal", "new-computer"],
  },

  "virus-removal": {
    metaTitle: "Virus & Malware Removal in The Villages, FL | Easy Does IT",
    metaDescription:
      "Pop-ups, fake warnings or a computer acting oddly? We remove viruses and malware, set up protection and help you spot scams. The Villages, FL.",
    heading: "Virus and malware removal in The Villages, FL",
    intro:
      "Pop-ups, strange messages or a computer acting oddly? We clean it up, set up protection, and show you how to spot scams next time.",
    serviceType: "Virus and malware removal",
    problems: [
      "Pop-ups won’t stop",
      "“Your PC is infected!”",
      "Strange new programs",
      "“Call this number now”",
    ],
    fixed: "Clean and protected",
    whatWeDo: [
      {
        title: "Remove viruses and unwanted programs",
        text: "We find and remove malware and the programs that came along with it.",
      },
      {
        title: "Clean up fake warnings and pop-ups",
        text: "We get rid of the scary pop-ups and fake alerts and put your browser back to normal.",
      },
      {
        title: "Set up protection",
        text: "We make sure your computer has protection switched on and kept up to date.",
      },
      {
        title: "Spot the next scam",
        text: "We show you how to recognise scam emails, phone calls and fake warnings.",
      },
    ],
    causes: [
      {
        problem: "Pop-ups won’t stop",
        text: "Usually a browser add-on, or a website you were tricked into allowing to send notifications, or adware that came with a free program. We remove it and put your browser settings back.",
      },
      {
        problem: "“Your PC is infected!”",
        text: "Most of these warnings are fake: a web page designed to scare you into calling or paying. Real security software never asks you to call a phone number. We check whether anything was actually installed.",
      },
      {
        problem: "Strange new programs",
        text: "Often installed alongside something else you downloaded. We remove what doesn’t belong and check nothing is left running in the background.",
      },
      {
        problem: "“Call this number now”",
        text: "This is a tech-support scam. If you called, or let someone connect to your computer, tell us. We check what they installed, remove it, and help you [secure your accounts](/services/email-accounts/).",
      },
    ],
    decide: {
      title: "Did a scammer get access?",
      intro:
        "If someone connected to your computer, or you gave out details, we go through these with you:",
      questions: [
        "Did they install a remote-control program? We remove it.",
        "Did you type any passwords while they were connected? Those need changing.",
        "Did you pay by card, gift card or bank transfer? Call your bank or card company straight away, on the number on your card.",
        "Are your email and other accounts still under your control?",
      ],
      outro:
        "We help you work through each step, then show you how to spot the next scam.",
      link: {
        href: "/blog/how-to-spot-a-tech-support-scam/",
        label: "How to spot a tech support scam",
      },
    },
    prepare: [
      "Don’t call any number shown in a pop-up",
      "If a scammer connected, switch the computer off or unplug the internet until we look at it",
      "Write down what happened and when, and any names or numbers they gave",
      "If you paid anything, have your bank’s number from your card handy",
    ],
    priceExample: true,
    files: true,
    faqs: [
      {
        q: "Do I need to buy antivirus software?",
        a: "Not always. Windows and Mac computers have built-in protection that works well for most people when it is switched on and up to date. We check yours and tell you plainly if you need more.",
      },
      {
        q: "A pop-up says my computer is infected and to call a number. What should I do?",
        a: "Don’t call the number and don’t let anyone connect to your computer. Close the browser or restart the computer, then call us on a number you already know. We never call you out of the blue.",
      },
      {
        q: "Can you remove a virus by phone and internet?",
        a: "Yes. Virus and malware cleanup can be done by phone and internet once we have checked it can be done safely this way. If not, we come to your home.",
      },
      {
        q: "Will you show me how to avoid this next time?",
        a: "Yes. We show you how to spot scam emails, phone calls and fake warnings.",
      },
    ],
    related: ["email-accounts", "slow-computer", "computer-repair"],
    art: "safe-online-night-deck",
    focus: "40% 50%",
    artAlt:
      "Virus and scam protection: a couple relaxes on their lanai at night with their phones and tablet safe inside a protective glow while a scammer is kept outside",
  },

  "new-computer": {
    metaTitle: "New Computer Setup in The Villages, FL | Easy Does IT",
    metaDescription:
      "We set up your new computer at home in The Villages, FL and move your photos, documents and email across. $99 first hour, no trip charge.",
    heading: "New computer setup and data transfer in The Villages, FL",
    intro:
      "We set up your new computer and move your photos, documents and email across, so it is ready to use.",
    serviceType: "Computer setup and data transfer",
    problems: [
      "Still in the box",
      "Photos on the old one",
      "Which programs do I need?",
      "Printer won’t connect",
    ],
    fixed: "Ready to use",
    whatWeDo: [
      {
        title: "Unbox and set up",
        text: "We set the computer up, sign it in and install the updates it needs on day one.",
      },
      {
        title: "Move your files across",
        text: "Photos, documents and email move from the old computer to the new one.",
      },
      {
        title: "Install your programs",
        text: "We install the programs you use and set them up the way you like.",
      },
      {
        title: "Connect everything",
        text: "Your printer and Wi-Fi, connected to the new computer.",
      },
    ],
    causes: [
      {
        problem: "Still in the box",
        text: "Setting up a new computer means updates, accounts, security settings and clearing out trial software. It often takes longer than people expect. We do all of it.",
      },
      {
        problem: "Photos on the old one",
        text: "Photos and documents can be copied across directly, or from a backup or cloud account. Moving to a new phone too? We [do phones as well](/services/phones-tablets/). We work out the best way for your two computers and check everything arrived.",
      },
      {
        problem: "Which programs do I need?",
        text: "We go through what you used on the old computer, install what you still need and leave out what you don’t.",
      },
      {
        problem: "Printer won’t connect",
        text: "New computers often need the printer’s own software or settings to print and scan. We [connect it](/services/printers/) and print a test page.",
      },
    ],
    decide: {
      title: "Do you need a new computer?",
      intro: "If you haven’t bought one yet, it is worth asking first:",
      questions: [
        "Could your current computer be repaired or sped up for less?",
        "Is it still getting security updates?",
        "What do you use it for: email and photos, video calls, or more?",
        "Laptop, desktop or tablet: which fits how you use it?",
      ],
      outro:
        "Then you decide. If you buy one, we set it up and move everything across.",
      link: {
        href: "/services/computer-repair/",
        label: "About computer repair",
      },
    },
    prepare: [
      "The new computer. Still in the box is fine.",
      "The old computer and its charger, if it still works",
      "Sign-in details for your email and your Apple or Microsoft account, if you have them written down",
      "Your printer’s make and model, if you want it connected",
    ],
    priceExample: true,
    files: true,
    faqs: [
      {
        q: "What should I do with my old computer?",
        a: "Before you recycle, sell or give it away, your personal files should be erased from it. We can help you do that once everything is on the new computer.",
      },
      {
        q: "Can you move everything from my old computer?",
        a: "We move your photos, documents and email across, as long as the files on the old computer can still be reached.",
      },
      {
        q: "Is this done in my home?",
        a: "Yes. New computer setup is an in-home service, with no trip charge anywhere in The Villages.",
      },
      {
        q: "What should I have ready?",
        a: "The new computer, the old one if you still have it, and the sign-in details for your email and other accounts if you have them written down.",
      },
    ],
    related: ["computer-repair", "printers", "phones-tablets"],
  },

  wifi: {
    metaTitle: "Wi-Fi & Router Help in The Villages, FL | Easy Does IT",
    metaDescription:
      "Weak Wi-Fi on the lanai or dropping connections? We fix Wi-Fi, set up routers and mesh systems and connect your devices. In-home in The Villages, FL.",
    heading: "Wi-Fi and router help in The Villages, FL",
    intro:
      "Dropping connections or weak signal on the lanai? We get your Wi-Fi working where you need it.",
    serviceType: "Wi-Fi and home network setup",
    problems: [
      "No signal on the lanai",
      "Keeps dropping out",
      "New router to set up",
      "Forgot the Wi-Fi password",
    ],
    fixed: "Wi-Fi working again",
    whatWeDo: [
      {
        title: "Fix weak and dropping Wi-Fi",
        text: "We find out why the signal drops or fades, and fix it.",
      },
      {
        title: "Set up routers and mesh systems",
        text: "New router or mesh Wi-Fi, installed and set up properly.",
      },
      {
        title: "Connect your devices",
        text: "Computers, phones, tablets, TVs and printers, all connected.",
      },
      {
        title: "Secure your network",
        text: "Wi-Fi passwords and security settings sorted out.",
      },
    ],
    causes: [
      {
        problem: "No signal on the lanai",
        text: "Concrete block walls, sliding glass doors and distance all weaken Wi-Fi, and the router is often tucked in a closet at the far end of the house. Moving it or adding a mesh unit often fixes it.",
      },
      {
        problem: "Keeps dropping out",
        text: "Common causes are an old router, interference from neighbors’ networks, or a problem with your provider’s equipment. We test the connection to find out which.",
      },
      {
        problem: "New router to set up",
        text: "We set it up, move all your devices over to it and make sure the old one is switched off.",
      },
      {
        problem: "Forgot the Wi-Fi password",
        text: "We find it or reset it, and reconnect your devices.",
      },
    ],
    decide: {
      title: "New equipment or not?",
      intro: "Not every Wi-Fi problem needs new equipment. We check:",
      questions: [
        "Is the router in a good spot, or hidden in a closet?",
        "How old is it? Older routers struggle with today’s phones, tablets and TVs.",
        "Is the problem the Wi-Fi inside the house, or the internet coming in?",
        "Would one mesh unit cover the dead spot, or does the house need a full system?",
      ],
      outro:
        "If something does need buying, we tell you the price before you buy it.",
    },
    prepare: [
      "Know which company provides your internet",
      "Your internet provider account details, in case the router is theirs",
      "The current Wi-Fi name and password, if you know them",
      "The rooms, lanai or garage where the Wi-Fi doesn’t work",
    ],
    priceExample: true,
    faqs: [
      {
        q: "Is the problem my Wi-Fi or my internet provider?",
        a: "It can be either. We test the internet coming into the house and the Wi-Fi inside it. If the problem is the provider’s, we tell you what to say when you call them.",
      },
      {
        q: "Can you get Wi-Fi working on my lanai?",
        a: "Yes. We look at where your router is and what is in the way, then fix it, sometimes by moving the router or adding a mesh system.",
      },
      {
        q: "Do I need to buy new equipment?",
        a: "Not always. If something does need buying, we tell you the price first.",
      },
      {
        q: "Is Wi-Fi help done at my home?",
        a: "Yes. Wi-Fi and router work is done in person, with no trip charge anywhere in The Villages.",
      },
    ],
    related: ["smart-devices", "tv-streaming", "printers"],
    art: "in-home-wifi-setup",
    focus: "18% 50%",
    artAlt:
      "In-home Wi-Fi help: the Easy Does IT technician installs a mesh Wi-Fi unit while the resident works on her laptop",
  },

  printers: {
    metaTitle: "Printer & Scanner Help in The Villages, FL | Easy Does IT",
    metaDescription:
      "Printer not printing or scanning? We set up printers and scanners, connect them to Wi-Fi and get printing working from phones and tablets. The Villages.",
    heading: "Printer and scanner help in The Villages, FL",
    intro:
      "We get your printer printing and scanning again, from your computer, phone or tablet.",
    serviceType: "Printer setup and repair",
    problems: [
      "Printer says “offline”",
      "Won’t print from my iPad",
      "Can’t scan photos",
      "New printer in the box",
    ],
    fixed: "Printing again",
    whatWeDo: [
      {
        title: "Set up and connect",
        text: "New or old printer, connected to your Wi-Fi and your computer.",
      },
      {
        title: "Print from phones and tablets",
        text: "Print straight from your iPhone, iPad or Android.",
      },
      {
        title: "Scanning made simple",
        text: "Set up scanning and show you how to scan documents and photos.",
      },
    ],
    causes: [
      {
        problem: "Printer says “offline”",
        text: "Usually the printer has lost its [Wi-Fi connection](/services/wifi/), often after a new router or a power cut, or the computer is sending to an old copy of the printer. We reconnect it and tidy up the duplicates.",
      },
      {
        problem: "Won’t print from my iPad",
        text: "iPads and iPhones print over Wi-Fi using AirPrint, so the printer and the iPad must be on the same Wi-Fi network. We check your printer supports it and set it up.",
      },
      {
        problem: "Can’t scan photos",
        text: "Scanning usually needs the printer maker’s app or the computer’s own scanning tool. We set it up and show you how to save scans where you can find them.",
      },
      {
        problem: "New printer in the box",
        text: "We unbox it, install the ink, connect it to Wi-Fi and your devices, and print a test page.",
      },
    ],
    decide: {
      title: "Fix it or replace it?",
      intro:
        "Printers are cheap to buy and can be expensive to run. We look at:",
      questions: [
        "Is it a connection problem, which can be fixed, or a hardware fault?",
        "What do its ink cartridges cost compared with a newer model?",
        "Do you need scanning and copying, or just printing?",
        "How much do you actually print each month?",
      ],
      outro: "Then you decide. If you buy a new one, we set it up.",
    },
    prepare: [
      "The printer’s power cable, and its USB cable if it has one",
      "Spare ink or toner, if you have it",
      "Your Wi-Fi name and password, if you know them",
      "Which computers, phones and tablets you want to print from",
    ],
    priceExample: true,
    faqs: [
      {
        q: "Can you set up printing from several devices?",
        a: "Yes. We connect the printer to each computer, phone and tablet you want to print from.",
      },
      {
        q: "Can you get my printer to print from my phone or tablet?",
        a: "Yes. We set up printing from iPhones, iPads and Android phones and tablets.",
      },
      {
        q: "My printer says it is offline. Can you fix that?",
        a: "Yes. Often it is a connection problem between the printer, the Wi-Fi and the computer, which we sort out during the visit.",
      },
      {
        q: "Can you help me scan old photos?",
        a: "Yes. We set up scanning and show you how to scan documents and photos.",
      },
    ],
    related: ["wifi", "new-computer", "phones-tablets"],
  },

  "tv-streaming": {
    metaTitle: "Smart TV & Streaming Setup, The Villages FL | Easy Does IT",
    metaDescription:
      "We set up smart TVs and streaming apps, sort out sign-ins and remotes, and show you how to find what you want to watch. In-home in The Villages, FL.",
    heading: "Smart TV and streaming setup in The Villages, FL",
    intro:
      "We set up your TV and streaming apps and show you how to find what you want to watch.",
    serviceType: "Smart TV and streaming setup",
    problems: [
      "Too many remotes",
      "App won’t sign in",
      "Can’t find the game",
      "New TV to set up",
    ],
    fixed: "Ready for game day",
    whatWeDo: [
      {
        title: "Set up the TV",
        text: "Connected to Wi-Fi, updated and ready to use.",
      },
      {
        title: "Streaming apps and sign-ins",
        text: "Your streaming apps installed and signed in.",
      },
      {
        title: "Remote control help",
        text: "We set up the remote and show you how to find what you want to watch.",
      },
    ],
    causes: [
      {
        problem: "Too many remotes",
        text: "Many TVs can control a soundbar and streaming box from one remote once the right settings are switched on. We set it up and show you.",
      },
      {
        problem: "App won’t sign in",
        text: "Streaming apps often ask for a code entered on a phone or computer, and the account details from when you signed up. We work through it with you.",
      },
      {
        problem: "Can’t find the game",
        text: "Games can be on different apps or channels depending on the league and the night. We set up the apps you subscribe to and show you where to look.",
      },
      {
        problem: "New TV to set up",
        text: "We connect it to Wi-Fi, run the updates, sign in to your apps and set up the picture and sound.",
      },
    ],
    decide: {
      title: "Which setup is right for you?",
      intro: "We help you sort out what you actually need:",
      questions: [
        "Which channels and shows do you watch most?",
        "Do the TV’s built-in apps work well, or would a streaming stick be simpler?",
        "Do you still need cable, or could streaming apps cover what you watch?",
        "Is the Wi-Fi strong where the TV is?",
      ],
      outro:
        "We explain the options. Which services you subscribe to is your choice.",
      link: { href: "/services/wifi/", label: "About Wi-Fi help" },
    },
    prepare: [
      "Sign-in details for your streaming accounts, if you have them written down",
      "Your Wi-Fi name and password",
      "All the remotes",
      "A list of what you like to watch",
    ],
    priceExample: true,
    faqs: [
      {
        q: "Can you help me cut the cord?",
        a: "We can explain which streaming apps carry what you watch and set them up. Which subscriptions you keep is your choice.",
      },
      {
        q: "Can you set up my streaming apps?",
        a: "Yes. We install your streaming apps, sign them in and show you how to use them.",
      },
      {
        q: "Can you help with my remote?",
        a: "Yes. We set up your remote control and show you how to use it.",
      },
      {
        q: "Is TV setup done at my home?",
        a: "Yes. Smart TV and streaming setup is an in-home service, with no trip charge anywhere in The Villages.",
      },
    ],
    related: ["wifi", "smart-devices", "phones-tablets"],
    art: "game-day-watch-party",
    focus: "55% 50%",
    artAlt:
      "Smart TV and streaming help: friends cheer at a game-day watch party with the TV, tablet and phones all working",
  },

  "email-accounts": {
    metaTitle: "Email & Account Help in The Villages, FL | Easy Does IT",
    metaDescription:
      "Email stopped working or locked out of an account? We fix email on computers, phones and tablets, help you get back in and set up two-step sign-in.",
    heading: "Email and account help in The Villages, FL",
    intro:
      "Help with email that stopped working, accounts you cannot get into, and keeping them secure.",
    serviceType: "Email and account support",
    problems: [
      "Email stopped arriving",
      "Locked out of my account",
      "Forgot my password",
      "What’s this code for?",
    ],
    fixed: "Signed in and secure",
    whatWeDo: [
      {
        title: "Email on every device",
        text: "Email set up and working on your computer, phone and tablet.",
      },
      {
        title: "Get back into accounts",
        text: "We work through the account’s official recovery steps with you.",
      },
      {
        title: "Two-step sign-in",
        text: "We set up two-step sign-in and show you how it works.",
      },
    ],
    causes: [
      {
        problem: "Email stopped arriving",
        text: "Often a full mailbox, a password changed on one device but not another, or mail being filtered into spam. We find out which.",
      },
      {
        problem: "Locked out of my account",
        text: "Usually too many wrong passwords, or the account noticed a sign-in from somewhere new. The official recovery steps normally need your recovery phone number or email.",
      },
      {
        problem: "Forgot my password",
        text: "We reset it through the official steps, and help you choose a simple way to keep track of your passwords.",
      },
      {
        problem: "What’s this code for?",
        text: "A code sent by text is usually two-step sign-in doing its job. If you didn’t ask for it, someone may have your password: never share the code with anyone, change that password, and read [how to spot a scam](/blog/how-to-spot-a-tech-support-scam/).",
      },
    ],
    decide: {
      title: "Keeping your accounts safe",
      intro: "Once you’re back in, we go through these with you:",
      questions: [
        "Are your recovery phone number and email up to date?",
        "Is two-step sign-in switched on?",
        "Are you using the same password in several places?",
        "Would a password manager or a written list kept at home suit you better?",
      ],
      outro: "We set it up the way you’re comfortable with.",
      link: {
        href: "/services/virus-removal/",
        label: "About scam and virus help",
      },
    },
    prepare: [
      "Your phone, since sign-in codes are often sent to it",
      "Any passwords you have written down",
      "The email address the account uses",
      "The other devices you read email on",
    ],
    priceExample: true,
    faqs: [
      {
        q: "Is it safe to write my passwords down?",
        a: "A written list kept safely at home is much safer than using the same password everywhere. We can also show you a password manager if you prefer.",
      },
      {
        q: "Will you ask for my passwords?",
        a: "No. We will never ask for your bank details or passwords. You type your own passwords while we guide you.",
      },
      {
        q: "Can you get me back into an account I’m locked out of?",
        a: "We work through the account’s official recovery steps with you, at your home or by phone and internet.",
      },
      {
        q: "What is two-step sign-in?",
        a: "A second check when you sign in, usually a code sent to your phone, so someone who learns your password still can’t get in. We set it up and show you how it works.",
      },
    ],
    related: ["virus-removal", "phones-tablets", "new-computer"],
  },

  "phones-tablets": {
    metaTitle: "Phone & Tablet Help in The Villages, FL | Easy Does IT",
    metaDescription:
      "iPhone, iPad and Android help in The Villages, FL: moving everything to a new phone, settings, apps, email and photo backup. No screen repairs.",
    heading: "iPhone, iPad and Android help in The Villages, FL",
    intro:
      "iPhone, iPad and Android help, including moving everything to a new phone. We do not do screen repairs.",
    serviceType: "Phone and tablet support",
    problems: [
      "New phone, old photos",
      "Storage full",
      "Email not on my phone",
      "Photos not backed up",
    ],
    fixed: "Everything moved over",
    whatWeDo: [
      {
        title: "Move to a new phone",
        text: "Photos, contacts and apps moved from your old phone to the new one.",
      },
      {
        title: "Settings, apps and email",
        text: "Your phone or tablet set up the way you want it.",
      },
      {
        title: "Back up your photos",
        text: "Photo backup set up, so your pictures are safe if the phone is lost.",
      },
    ],
    causes: [
      {
        problem: "New phone, old photos",
        text: "Photos usually move across through iCloud, Google or a direct transfer between the two phones. We pick the way that suits your phones and check everything arrived.",
      },
      {
        problem: "Storage full",
        text: "Photos, videos and message attachments take the most space. We show you what is using it and free up room without losing your pictures.",
      },
      {
        problem: "Email not on my phone",
        text: "We add your [email account](/services/email-accounts/) to the phone’s mail app and check that sending and receiving both work.",
      },
      {
        problem: "Photos not backed up",
        text: "We set up iCloud Photos or Google Photos, check how much storage you need, and show you where to see your backup.",
      },
    ],
    decide: {
      title: "Before you upgrade",
      intro: "Thinking about a new phone or tablet? Worth checking first:",
      questions: [
        "Is your current one still getting updates?",
        "Is the battery the real problem?",
        "Is it storage? That can often be fixed without a new phone.",
        "iPhone or Android: which fits what you already use?",
      ],
      outro:
        "Then you decide. If you buy a new one, we move everything across.",
    },
    prepare: [
      "Both phones charged, if you’re moving to a new one",
      "Your phone passcodes",
      "Your Apple ID or Google account password, if you have it written down",
      "Any cables that came with the new phone",
    ],
    priceExample: true,
    faqs: [
      {
        q: "Do I need to pay for iCloud or Google storage?",
        a: "Often only if you have a lot of photos and videos. We show you how much space you use and what the options cost before you decide.",
      },
      {
        q: "Can you move my photos and contacts to a new phone?",
        a: "Yes. We move your photos, contacts and apps from your old phone to the new one.",
      },
      {
        q: "Can you help with AppleCare+ or my phone’s protection plan?",
        a: "Yes. We can help you set up and use AppleCare+ or similar coverage.",
      },
      {
        q: "Do you repair cracked phone screens?",
        a: "No. We do not do screen repairs.",
      },
    ],
    related: ["email-accounts", "new-computer", "tv-streaming"],
  },

  "smart-devices": {
    metaTitle: "Smart Device Installation in The Villages, FL | Easy Does IT",
    metaDescription:
      "We set up Wi-Fi cameras, battery-powered smart lights and similar devices, connect them to your phone and show you how to use them. The Villages, FL.",
    heading: "Smart camera and smart device setup in The Villages, FL",
    intro:
      "We set up Wi-Fi cameras, battery-powered smart lights and similar devices, connect them to your phone and show you how to use them. We do not do any wiring, including doorbells.",
    serviceType: "Smart home device installation",
    problems: [
      "Camera still in the box",
      "Camera keeps going offline",
      "App won’t connect",
      "Alerts not coming through",
    ],
    fixed: "Connected to your phone",
    whatWeDo: [
      {
        title: "Set up the device",
        text: "Wi-Fi cameras, battery-powered smart lights and similar devices, set up and switched on.",
      },
      {
        title: "Connect it to your phone",
        text: "Linked to the phone app and to your Wi-Fi.",
      },
      {
        title: "Show you how it works",
        text: "We show you how to check your cameras and manage the alerts.",
      },
    ],
    causes: [
      {
        problem: "Camera still in the box",
        text: "A Wi-Fi camera needs power from an outlet or a rechargeable battery, a good Wi-Fi signal where it goes, and the phone app set up. We handle all three.",
      },
      {
        problem: "Camera keeps going offline",
        text: "Usually weak Wi-Fi where the camera is, or a battery that needs charging. We test the signal and fix it, sometimes with a [mesh Wi-Fi unit](/services/wifi/).",
      },
      {
        problem: "App won’t connect",
        text: "Setup usually needs your phone on the same Wi-Fi as the device and Bluetooth switched on. We work through it with you.",
      },
      {
        problem: "Alerts not coming through",
        text: "Usually the phone’s notification settings or the app’s own alert settings. We set them up so your phone tells you when a camera sees movement, and show you how to adjust them.",
      },
    ],
    decide: {
      title: "Before you buy",
      intro: "We talk these through with you:",
      questions: [
        "Battery or plug-in: is there an outlet where the camera will go?",
        "Is the Wi-Fi strong where the camera will be?",
        "Do you want recorded video? Many brands charge a monthly fee for it.",
        "Who else in the house should get the alerts?",
      ],
      outro: "Then you choose. We set up what you buy.",
      link: { href: "/services/wifi/", label: "About Wi-Fi help" },
    },
    prepare: [
      "The device. Unopened is fine.",
      "Your phone, with the device’s app downloaded if you have already chosen one",
      "Your Wi-Fi name and password",
      "Your sign-in for the device’s app, if you made an account",
    ],
    priceExample: true,
    faqs: [
      {
        q: "Do you install video doorbells?",
        a: "No. We do not install doorbells or do any wiring. We set up Wi-Fi cameras, battery-powered smart lights and similar devices.",
      },
      {
        q: "Do I need a subscription?",
        a: "Many Wi-Fi cameras work without one, but recorded video often needs a monthly plan from the maker. We explain the options before you decide.",
      },
      {
        q: "Which cameras do you work with?",
        a: "We work with popular Wi-Fi cameras, including Ring and Nest.",
      },
      {
        q: "Can you connect it to my phone?",
        a: "Yes. We connect the device to its phone app and show you how to use it.",
      },
      {
        q: "Is setup done at my home?",
        a: "Yes. Smart device setup is an in-home service, with no trip charge anywhere in The Villages.",
      },
    ],
    related: ["wifi", "tv-streaming", "phones-tablets"],
  },
};

/** Path of a service page. */
export const servicePath = (id: string) => `/services/${id}/`;

// Every service must have a page entry (fails the build otherwise).
for (const s of services) {
  if (!servicePages[s.id])
    throw new Error(`service-pages.ts: missing page content for "${s.id}"`);
}
