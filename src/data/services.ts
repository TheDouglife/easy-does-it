// The individual services on the Services page. Each one says where it can be
// done: 'home' (in-home visit), 'remote' (phone and internet) or both.
// Icons are names from Icon.astro.

export type Where = 'home' | 'remote';

export type Service = {
  id: string;
  title: string;
  icon: 'computer' | 'shield' | 'box' | 'wifi' | 'printer' | 'tv' | 'mail' | 'phones' | 'bulb' | 'clock';
  summary: string;
  jobs: string[];
  where: Where[];
};

export const services: Service[] = [
  {
    id: 'computer-repair',
    title: 'Computer and laptop repair',
    icon: 'computer',
    summary: 'Desktop or laptop not starting, freezing, or showing error messages? We find out what is wrong and fix it, or tell you plainly if it is time to replace it.',
    jobs: ['Computer won’t start or keeps restarting', 'Error messages and freezing', 'Problems after an update', 'Advice on repair or replace'],
    where: ['home', 'remote']
  },
  {
    id: 'slow-computer',
    title: 'Slow-computer tune-ups and updates',
    icon: 'clock',
    summary: 'A computer that takes forever to start or open programs can often be sped up without buying a new one.',
    jobs: ['Clearing out unneeded programs', 'Installing updates safely', 'Startup and storage clean-up'],
    where: ['remote', 'home']
  },
  {
    id: 'virus-removal',
    title: 'Virus and malware removal',
    icon: 'shield',
    summary: 'Pop-ups, strange messages or a computer acting oddly? We clean it up and help you spot scams next time.',
    jobs: ['Removing viruses and unwanted programs', 'Fake warning and pop-up clean-up', 'Setting up protection', 'How to spot scam emails and calls'],
    where: ['remote', 'home']
  },
  {
    id: 'new-computer',
    title: 'New computer setup and data transfer',
    icon: 'box',
    summary: 'We set up your new computer and move your photos, documents and email across, so it is ready to use.',
    jobs: ['Unboxing and setup', 'Moving photos, documents and email', 'Installing the programs you use', 'Connecting your printer and Wi-Fi'],
    where: ['home']
  },
  {
    id: 'wifi',
    title: 'Wi-Fi and router problems',
    icon: 'wifi',
    summary: 'Dropping connections or weak signal on the lanai? We get your Wi-Fi working where you need it.',
    jobs: ['Weak or dropping Wi-Fi', 'New router or mesh setup', 'Connecting devices to Wi-Fi', 'Wi-Fi passwords and security'],
    where: ['home']
  },
  {
    id: 'printers',
    title: 'Printers and scanners',
    icon: 'printer',
    summary: 'We get your printer printing and scanning again, from your computer, phone or tablet.',
    jobs: ['Printer setup and connection', 'Printing from phones and tablets', 'Scanning documents and photos'],
    where: ['home']
  },
  {
    id: 'tv-streaming',
    title: 'Smart TV and streaming setup',
    icon: 'tv',
    summary: 'We set up your TV and streaming apps and show you how to find what you want to watch.',
    jobs: ['Smart TV setup', 'Streaming apps and sign-ins', 'Remote control help'],
    where: ['home']
  },
  {
    id: 'email-accounts',
    title: 'Email and accounts',
    icon: 'mail',
    summary: 'Help with email that stopped working, accounts you cannot get into, and keeping them secure.',
    jobs: ['Email setup on computers, phones and tablets', 'Getting back into accounts', 'Setting up two-step sign-in'],
    where: ['remote', 'home']
  },
  {
    id: 'phones-tablets',
    title: 'Phones, tablets and data transfers',
    icon: 'phones',
    summary: 'iPhone, iPad and Android help, including moving everything to a new phone. We do not do screen repairs.',
    jobs: ['Moving photos, contacts and apps to a new phone', 'Settings, apps and email', 'Photo backup'],
    where: ['remote', 'home']
  },
  {
    id: 'smart-devices',
    title: 'Smart device installation',
    icon: 'bulb',
    summary: 'We set up Wi-Fi cameras, battery-powered smart lights and similar devices and connect them to your phone. No wiring or doorbells.',
    jobs: ['Wi-Fi cameras and battery-powered smart lights', 'Connecting devices to the phone app', 'Showing you how to use them'],
    where: ['home']
  }
];

export const whereLabel: Record<Where, string> = {
  home: 'At your home',
  remote: 'By phone & internet'
};
