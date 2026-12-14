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

import { services, type Service } from './services';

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
  related: Service['id'][];
  /** Optional existing scene to use until dedicated art exists. */
  art?: 'in-home-wifi-setup' | 'game-day-watch-party' | 'safe-online-night-deck' | 'service-phone-internet-help';

  // ---- Optional deeper sections (a fully built-out page). Each shows only when filled in. ----
  /** "What's usually behind it": each problem and what we check. */
  causes?: { problem: string; text: string }[];
  /** "Repair or replace?" questions we go through with you. */
  decide?: { intro: string; questions: string[]; outro: string };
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
  'computer-repair': {
    metaTitle: 'Computer & Laptop Repair in The Villages, FL | Easy Does IT',
    metaDescription:
      'Computer won’t start, freezes or shows errors? In-home computer and laptop repair in The Villages, FL: $99 first hour, no trip charge, or $75 by phone.',
    heading: 'Computer and laptop repair in The Villages, FL',
    intro:
      'Desktop or laptop not starting, freezing or showing error messages? We find out what is wrong and fix it, or tell you plainly if it is time to replace it.',
    serviceType: 'Computer repair',
    problems: ['Won’t turn on', 'Stuck restarting', 'Error message on screen', 'Broke after an update'],
    fixed: 'Up and running again',
    whatWeDo: [
      { title: 'Find what is really wrong', text: 'We test the computer and explain in plain English what is causing the trouble before anything is changed.' },
      { title: 'Fix it at home or remotely', text: 'Startup trouble, freezing, error messages and updates that went wrong, fixed at your desk or by phone and internet.' },
      { title: 'Straight advice on repair or replace', text: 'If a repair is not worth the money, we tell you, and can set up a new computer for you.' }
    ],
    causes: [
      {
        problem: 'Won’t turn on',
        text: 'We start with the simple things: the charger or power supply, the outlet or power strip, and the battery on a laptop. Then we look at whether the computer itself is failing.'
      },
      {
        problem: 'Stuck restarting',
        text: 'Often a stuck or failed update, a startup problem or a failing drive. We find out which one, and if the drive is failing, we get your files to safety before anything else.'
      },
      {
        problem: 'Error messages and freezing',
        text: 'We note the exact message, then check the drive, the memory and the programs that start with the computer to find what is behind it.'
      },
      {
        problem: 'Broke after an update',
        text: 'We finish or roll back the update properly, then check that your programs, email and printer work again.'
      }
    ],
    decide: {
      intro: 'Not every computer is worth fixing. Before you spend money on a repair, we go through these questions with you:',
      questions: [
        'How old is it, and is it still getting security updates?',
        'Does it still run what you need: email, photos, video calls, your banking?',
        'What would the repair or part cost, compared with a replacement?',
        'Are your files safe either way?'
      ],
      outro: 'Then you decide. If a new computer makes more sense, we can set it up and move your files across.'
    },
    prepare: [
      'The computer and its charger or power cable',
      'A photo of any error message, taken with your phone',
      'When the trouble started, and anything that changed just before',
      'Your passwords, if you have them written down. You type them in yourself.'
    ],
    priceExample: true,
    files: true,
    art: 'service-phone-internet-help',
    focus: '50% 0%',
    artAlt: 'Computer help: a resident at her desktop computer smiles and waves to the Easy Does IT technician on a video call',
    faqs: [
      {
        q: 'Do I have to bring my computer in?',
        a: 'No. We come to your home, with no trip charge anywhere in The Villages, or help by phone and internet when the problem can be fixed safely that way.'
      },
      {
        q: 'My computer runs Windows 10. Is that a problem?',
        a: 'Microsoft stopped free security updates for most Windows 10 computers in October 2025. We can check whether your computer can move to Windows 11, and explain your options plainly if it can’t.'
      },
      {
        q: 'What if my computer can’t be fixed?',
        a: 'Diagnosis time is charged at the normal hourly rate, even if the problem cannot be fixed. If a repair is not worth it, we tell you plainly and can set up a replacement for you.'
      },
      { q: 'Do you work on Macs as well as Windows computers?', a: 'Yes. We help with Windows PCs and Macs, both desktops and laptops.' },
      { q: 'What if a part is needed?', a: 'We tell you the price of the part before ordering it.' },
      { q: 'Do you repair cracked screens?', a: 'No. We do not do screen repairs.' }
    ],
    related: ['slow-computer', 'virus-removal', 'new-computer']
  },

  'slow-computer': {
    metaTitle: 'Slow Computer Tune-Up in The Villages, FL | Easy Does IT',
    metaDescription:
      'Slow computer? We clear out unneeded programs, install updates safely and tidy startup and storage. Tune-ups in The Villages, FL, at home or by phone.',
    heading: 'Slow-computer tune-ups in The Villages, FL',
    intro:
      'A computer that takes forever to start or open programs can often be sped up without buying a new one. We do it at your home or by phone and internet.',
    serviceType: 'Computer tune-up',
    problems: ['Takes forever to start', 'Programs slow to open', 'Storage almost full', 'Updates waiting for weeks'],
    fixed: 'Running smoothly',
    whatWeDo: [
      { title: 'Clear out what you don’t need', text: 'We remove the unneeded programs that slow your computer down.' },
      { title: 'Install updates safely', text: 'We bring Windows or macOS and your programs up to date, so you are not left with half-finished updates.' },
      { title: 'Tidy startup and storage', text: 'We stop unneeded programs launching at startup and free up storage space.' }
    ],
    faqs: [
      {
        q: 'Can you speed up my computer over the phone and internet?',
        a: 'Yes. Tune-ups are one of the jobs that suit phone & internet help, at $75 for the first hour. We first check that it can be done safely this way.'
      },
      {
        q: 'Do I need a new computer?',
        a: 'Not always. A slow computer can often be sped up without buying a new one. If yours can’t, we tell you plainly before you spend more.'
      },
      { q: 'Do you need to come to my home?', a: 'No. A tune-up can be done at your home or by phone and internet, whichever you prefer.' }
    ],
    related: ['computer-repair', 'virus-removal', 'new-computer']
  },

  'virus-removal': {
    metaTitle: 'Virus & Malware Removal in The Villages, FL | Easy Does IT',
    metaDescription:
      'Pop-ups, fake warnings or a computer acting oddly? We remove viruses and malware, set up protection and help you spot scams. The Villages, FL.',
    heading: 'Virus and malware removal in The Villages, FL',
    intro:
      'Pop-ups, strange messages or a computer acting oddly? We clean it up, set up protection, and show you how to spot scams next time.',
    serviceType: 'Virus and malware removal',
    problems: ['Pop-ups won’t stop', '“Your PC is infected!”', 'Strange new programs', '“Call this number now”'],
    fixed: 'Clean and protected',
    whatWeDo: [
      { title: 'Remove viruses and unwanted programs', text: 'We find and remove malware and the programs that came along with it.' },
      { title: 'Clean up fake warnings and pop-ups', text: 'We get rid of the scary pop-ups and fake alerts and put your browser back to normal.' },
      { title: 'Set up protection', text: 'We make sure your computer has protection switched on and kept up to date.' },
      { title: 'Spot the next scam', text: 'We show you how to recognise scam emails, phone calls and fake warnings.' }
    ],
    faqs: [
      {
        q: 'A pop-up says my computer is infected and to call a number. What should I do?',
        a: 'Don’t call the number and don’t let anyone connect to your computer. Close the browser or restart the computer, then call us on a number you already know. We never call you out of the blue.'
      },
      {
        q: 'Can you remove a virus by phone and internet?',
        a: 'Yes. Virus and malware cleanup can be done by phone and internet once we have checked it can be done safely this way. If not, we come to your home.'
      },
      { q: 'Will you show me how to avoid this next time?', a: 'Yes. We show you how to spot scam emails, phone calls and fake warnings.' }
    ],
    related: ['email-accounts', 'slow-computer', 'computer-repair'],
    art: 'safe-online-night-deck',
    focus: '40% 50%',
    artAlt:
      'Virus and scam protection: a couple relaxes on their lanai at night with their phones and tablet safe inside a protective glow while a scammer is kept outside'
  },

  'new-computer': {
    metaTitle: 'New Computer Setup in The Villages, FL | Easy Does IT',
    metaDescription:
      'We set up your new computer at home in The Villages, FL and move your photos, documents and email across. $99 first hour, no trip charge.',
    heading: 'New computer setup and data transfer in The Villages, FL',
    intro: 'We set up your new computer and move your photos, documents and email across, so it is ready to use.',
    serviceType: 'Computer setup and data transfer',
    problems: ['Still in the box', 'Photos on the old one', 'Which programs do I need?', 'Printer won’t connect'],
    fixed: 'Ready to use',
    whatWeDo: [
      { title: 'Unbox and set up', text: 'We set the computer up, sign it in and install the updates it needs on day one.' },
      { title: 'Move your files across', text: 'Photos, documents and email move from the old computer to the new one.' },
      { title: 'Install your programs', text: 'We install the programs you use and set them up the way you like.' },
      { title: 'Connect everything', text: 'Your printer and Wi-Fi, connected to the new computer.' }
    ],
    faqs: [
      {
        q: 'Can you move everything from my old computer?',
        a: 'We move your photos, documents and email across, as long as the files on the old computer can still be reached.'
      },
      { q: 'Is this done in my home?', a: 'Yes. New computer setup is an in-home service, with no trip charge anywhere in The Villages.' },
      {
        q: 'What should I have ready?',
        a: 'The new computer, the old one if you still have it, and the sign-in details for your email and other accounts if you have them written down.'
      }
    ],
    related: ['computer-repair', 'printers', 'phones-tablets']
  },

  wifi: {
    metaTitle: 'Wi-Fi & Router Help in The Villages, FL | Easy Does IT',
    metaDescription:
      'Weak Wi-Fi on the lanai or dropping connections? We fix Wi-Fi, set up routers and mesh systems and connect your devices. In-home in The Villages, FL.',
    heading: 'Wi-Fi and router help in The Villages, FL',
    intro: 'Dropping connections or weak signal on the lanai? We get your Wi-Fi working where you need it.',
    serviceType: 'Wi-Fi and home network setup',
    problems: ['No signal on the lanai', 'Keeps dropping out', 'New router to set up', 'Forgot the Wi-Fi password'],
    fixed: 'Wi-Fi working again',
    whatWeDo: [
      { title: 'Fix weak and dropping Wi-Fi', text: 'We find out why the signal drops or fades, and fix it.' },
      { title: 'Set up routers and mesh systems', text: 'New router or mesh Wi-Fi, installed and set up properly.' },
      { title: 'Connect your devices', text: 'Computers, phones, tablets, TVs and printers, all connected.' },
      { title: 'Secure your network', text: 'Wi-Fi passwords and security settings sorted out.' }
    ],
    faqs: [
      {
        q: 'Can you get Wi-Fi working on my lanai?',
        a: 'Yes. We look at where your router is and what is in the way, then fix it, sometimes by moving the router or adding a mesh system.'
      },
      { q: 'Do I need to buy new equipment?', a: 'Not always. If something does need buying, we tell you the price first.' },
      { q: 'Is Wi-Fi help done at my home?', a: 'Yes. Wi-Fi and router work is done in person, with no trip charge anywhere in The Villages.' }
    ],
    related: ['smart-devices', 'tv-streaming', 'printers'],
    art: 'in-home-wifi-setup',
    focus: '18% 50%',
    artAlt: 'In-home Wi-Fi help: the Easy Does IT technician installs a mesh Wi-Fi unit while the resident works on her laptop'
  },

  printers: {
    metaTitle: 'Printer & Scanner Help in The Villages, FL | Easy Does IT',
    metaDescription:
      'Printer not printing or scanning? We set up printers and scanners, connect them to Wi-Fi and get printing working from phones and tablets. The Villages.',
    heading: 'Printer and scanner help in The Villages, FL',
    intro: 'We get your printer printing and scanning again, from your computer, phone or tablet.',
    serviceType: 'Printer setup and repair',
    problems: ['Printer says “offline”', 'Won’t print from my iPad', 'Can’t scan photos', 'New printer in the box'],
    fixed: 'Printing again',
    whatWeDo: [
      { title: 'Set up and connect', text: 'New or old printer, connected to your Wi-Fi and your computer.' },
      { title: 'Print from phones and tablets', text: 'Print straight from your iPhone, iPad or Android.' },
      { title: 'Scanning made simple', text: 'Set up scanning and show you how to scan documents and photos.' }
    ],
    faqs: [
      { q: 'Can you get my printer to print from my phone or tablet?', a: 'Yes. We set up printing from iPhones, iPads and Android phones and tablets.' },
      {
        q: 'My printer says it is offline. Can you fix that?',
        a: 'Yes. Often it is a connection problem between the printer, the Wi-Fi and the computer, which we sort out during the visit.'
      },
      { q: 'Can you help me scan old photos?', a: 'Yes. We set up scanning and show you how to scan documents and photos.' }
    ],
    related: ['wifi', 'new-computer', 'phones-tablets']
  },

  'tv-streaming': {
    metaTitle: 'Smart TV & Streaming Setup, The Villages FL | Easy Does IT',
    metaDescription:
      'We set up smart TVs and streaming apps, sort out sign-ins and remotes, and show you how to find what you want to watch. In-home in The Villages, FL.',
    heading: 'Smart TV and streaming setup in The Villages, FL',
    intro: 'We set up your TV and streaming apps and show you how to find what you want to watch.',
    serviceType: 'Smart TV and streaming setup',
    problems: ['Too many remotes', 'App won’t sign in', 'Can’t find the game', 'New TV to set up'],
    fixed: 'Ready for game day',
    whatWeDo: [
      { title: 'Set up the TV', text: 'Connected to Wi-Fi, updated and ready to use.' },
      { title: 'Streaming apps and sign-ins', text: 'Your streaming apps installed and signed in.' },
      { title: 'Remote control help', text: 'We set up the remote and show you how to find what you want to watch.' }
    ],
    faqs: [
      { q: 'Can you set up my streaming apps?', a: 'Yes. We install your streaming apps, sign them in and show you how to use them.' },
      { q: 'Can you help with my remote?', a: 'Yes. We set up your remote control and show you how to use it.' },
      { q: 'Is TV setup done at my home?', a: 'Yes. Smart TV and streaming setup is an in-home service, with no trip charge anywhere in The Villages.' }
    ],
    related: ['wifi', 'smart-devices', 'phones-tablets'],
    art: 'game-day-watch-party',
    focus: '55% 50%',
    artAlt: 'Smart TV and streaming help: friends cheer at a game-day watch party with the TV, tablet and phones all working'
  },

  'email-accounts': {
    metaTitle: 'Email & Account Help in The Villages, FL | Easy Does IT',
    metaDescription:
      'Email stopped working or locked out of an account? We fix email on computers, phones and tablets, help you get back in and set up two-step sign-in.',
    heading: 'Email and account help in The Villages, FL',
    intro: 'Help with email that stopped working, accounts you cannot get into, and keeping them secure.',
    serviceType: 'Email and account support',
    problems: ['Email stopped arriving', 'Locked out of my account', 'Forgot my password', 'What’s this code for?'],
    fixed: 'Signed in and secure',
    whatWeDo: [
      { title: 'Email on every device', text: 'Email set up and working on your computer, phone and tablet.' },
      { title: 'Get back into accounts', text: 'We work through the account’s official recovery steps with you.' },
      { title: 'Two-step sign-in', text: 'We set up two-step sign-in and show you how it works.' }
    ],
    faqs: [
      { q: 'Will you ask for my passwords?', a: 'No. We will never ask for your bank details or passwords. You type your own passwords while we guide you.' },
      { q: 'Can you get me back into an account I’m locked out of?', a: 'We work through the account’s official recovery steps with you, at your home or by phone and internet.' },
      {
        q: 'What is two-step sign-in?',
        a: 'A second check when you sign in, usually a code sent to your phone, so someone who learns your password still can’t get in. We set it up and show you how it works.'
      }
    ],
    related: ['virus-removal', 'phones-tablets', 'new-computer']
  },

  'phones-tablets': {
    metaTitle: 'Phone & Tablet Help in The Villages, FL | Easy Does IT',
    metaDescription:
      'iPhone, iPad and Android help in The Villages, FL: moving everything to a new phone, settings, apps, email and photo backup. No screen repairs.',
    heading: 'iPhone, iPad and Android help in The Villages, FL',
    intro: 'iPhone, iPad and Android help, including moving everything to a new phone. We do not do screen repairs.',
    serviceType: 'Phone and tablet support',
    problems: ['New phone, old photos', 'Storage full', 'Email not on my phone', 'Photos not backed up'],
    fixed: 'Everything moved over',
    whatWeDo: [
      { title: 'Move to a new phone', text: 'Photos, contacts and apps moved from your old phone to the new one.' },
      { title: 'Settings, apps and email', text: 'Your phone or tablet set up the way you want it.' },
      { title: 'Back up your photos', text: 'Photo backup set up, so your pictures are safe if the phone is lost.' }
    ],
    faqs: [
      { q: 'Can you move my photos and contacts to a new phone?', a: 'Yes. We move your photos, contacts and apps from your old phone to the new one.' },
      { q: 'Can you help with AppleCare+ or my phone’s protection plan?', a: 'Yes. We can help you set up and use AppleCare+ or similar coverage.' },
      { q: 'Do you repair cracked phone screens?', a: 'No. We do not do screen repairs.' }
    ],
    related: ['email-accounts', 'new-computer', 'tv-streaming']
  },

  'smart-devices': {
    metaTitle: 'Smart Device Installation in The Villages, FL | Easy Does IT',
    metaDescription:
      'We install video doorbells, cameras and other smart devices, connect them to your phone app and show you how to use them. In-home in The Villages, FL.',
    heading: 'Video doorbell and smart device installation in The Villages, FL',
    intro: 'We install and set up video doorbells, cameras and other smart devices and connect them to your phone.',
    serviceType: 'Smart home device installation',
    problems: ['Doorbell still in the box', 'Camera keeps going offline', 'App won’t connect', 'Who’s at the door?'],
    fixed: 'Connected to your phone',
    whatWeDo: [
      { title: 'Install the device', text: 'Video doorbells, cameras and other smart devices, installed and powered up.' },
      { title: 'Connect it to your phone', text: 'Linked to the phone app and to your Wi-Fi.' },
      { title: 'Show you how it works', text: 'We show you how to see who is at the door and check your cameras.' }
    ],
    faqs: [
      { q: 'Which doorbells and cameras do you install?', a: 'We work with popular video doorbells and cameras, including Ring and Nest.' },
      { q: 'Can you connect it to my phone?', a: 'Yes. We connect the device to its phone app and show you how to use it.' },
      { q: 'Is installation done at my home?', a: 'Yes. Smart device installation is an in-home service, with no trip charge anywhere in The Villages.' }
    ],
    related: ['wifi', 'tv-streaming', 'phones-tablets']
  }
};

/** Path of a service page. */
export const servicePath = (id: string) => `/services/${id}/`;

// Every service must have a page entry (fails the build otherwise).
for (const s of services) {
  if (!servicePages[s.id]) throw new Error(`service-pages.ts: missing page content for "${s.id}"`);
}
