export type ProjectMetric = {
  value: string;
  label: string;
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  category: string;
  year: string;
  image: string;
  imageAlt: string;
  tint: string;
  tagline: string;
  summary: string;
  services: string[];
  metrics: ProjectMetric[];
  featured?: boolean;
  overview: string;
  challenge: string;
  approach: string;
  outcome: string;
  role: string;
  timeline: string;
  team: string;
};

export const profile = {
  name: 'Adrian Vale',
  firstName: 'Adrian',
  role: 'Product designer & creative developer',
  email: 'hello@adrianvale.studio',
  location: 'Lisbon, Portugal',
  timeZone: 'Europe/Lisbon',
  availability: 'Available for select projects',
  booking: 'Booking select projects for 2027',
};

export const navLinks = [
  { label: 'Work', href: '#work', id: 'work' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const brands: {
  name: string;
  style: 'display' | 'serif' | 'caps' | 'mono' | 'italic';
  mark: 'sun' | 'diamond' | 'triangle' | 'spark' | 'wave' | 'grid';
}[] = [
  { name: 'Lumen', style: 'display', mark: 'sun' },
  { name: 'Forma', style: 'serif', mark: 'diamond' },
  { name: 'Atlas', style: 'caps', mark: 'triangle' },
  { name: 'Northstar', style: 'mono', mark: 'spark' },
  { name: 'Onda', style: 'italic', mark: 'wave' },
  { name: 'Fieldwork', style: 'mono', mark: 'grid' },
];

export const projects: Project[] = [
  {
    slug: 'lumen',
    index: '01',
    title: 'Lumen',
    category: 'Fintech · iOS',
    year: '2026',
    image: '/images/work-lumen.webp',
    imageAlt: 'Two dark-mode Lumen banking app screens on a warm orange backdrop',
    tint: '#ff5b2e',
    tagline: 'Banking that finally feels human.',
    summary:
      'A calm, confident mobile banking experience for people who would rather be doing anything else than managing money.',
    services: ['Product strategy', 'UX/UI design', 'Design system', 'iOS prototyping'],
    metrics: [
      { value: '+38%', label: 'Activation' },
      { value: '4.8★', label: 'App Store rating' },
      { value: '−27%', label: 'Support tickets' },
    ],
    featured: true,
    overview:
      'Lumen came to me with a bold ambition: turn a utilitarian neobank into a product people actually enjoy opening. Over twelve weeks we rebuilt the entire iOS experience around one idea — clarity is a feature.',
    challenge:
      'The existing app buried the essentials under layers of menus, jargon and notifications. Customers checked their balance and left, and engagement with the budgeting tools sat under 6%.',
    approach:
      'I led discovery, UX and UI, then partnered with Lumen’s engineers to ship a token-based design system in SwiftUI. The new home screen leads with one clear balance, a living cash-flow curve and plain-language spending stories. A warm coral palette and soft depth give the dark interface a human pulse.',
    outcome:
      'The relaunch lifted activation by 38% and cut support tickets by more than a quarter in its first quarter. Budgeting went from a hidden feature to the app’s most-used daily ritual.',
    role: 'Product design, UX research, Design system',
    timeline: '12 weeks',
    team: 'Solo designer, 4 engineers',
  },
  {
    slug: 'forma',
    index: '02',
    title: 'Forma',
    category: 'Fashion · E-commerce',
    year: '2025',
    image: '/images/work-forma.webp',
    imageAlt: 'A laptop showing the editorial Forma fashion store beside draped ivory fabric',
    tint: '#e8c9a2',
    tagline: 'A quieter kind of fashion e-commerce.',
    summary:
      'An editorial shopping experience for a slow-fashion label that treats every product like a story worth telling.',
    services: ['Art direction', 'UX/UI design', 'Creative development', 'Motion'],
    metrics: [
      { value: '+62%', label: 'Conversion rate' },
      { value: '2.4×', label: 'Order value' },
      { value: '−33%', label: 'Bounce rate' },
    ],
    overview:
      'Forma makes fewer pieces, more thoughtfully. Their old store looked like everyone else’s — grid, filter, checkout. We set out to build a shopping experience with the pacing of a print magazine and the polish of a flagship store.',
    challenge:
      'High traffic, low conversion. Visitors lingered over campaign imagery, then dropped off at product pages that felt disconnected from the brand’s craft and point of view.',
    approach:
      'A flexible editorial system pairs oversized serif typography with generous whitespace and slow, tactile motion. Product pages open with fabric stories and styling notes; the cart is a quiet drawer, never a detour. I handled art direction, design and the front-end build on a headless commerce stack.',
    outcome:
      'Conversion rose 62% and average order value more than doubled after launch. Bounce rate fell by a third, and Forma’s team now ships new editorial drops without a developer.',
    role: 'Art direction, UX/UI, Creative development',
    timeline: '8 weeks',
    team: 'Solo designer-developer, 1 strategist',
  },
  {
    slug: 'atlas',
    index: '03',
    title: 'Atlas',
    category: 'Travel · AI product',
    year: '2025',
    image: '/images/work-atlas.webp',
    imageAlt: 'A tablet showing the Atlas trip planner with a glowing route from Lisbon to Madeira',
    tint: '#5cc7c9',
    tagline: 'Travel planning that feels like daydreaming.',
    summary:
      'An AI-native trip planner that turns a vague idea into a vivid, bookable itinerary in minutes.',
    services: ['Product design', 'UX/UI design', 'Interactive prototyping', 'Design system'],
    metrics: [
      { value: '12k', label: 'Waitlist signups' },
      { value: '4.9/5', label: 'Beta rating' },
      { value: '41%', label: 'Trips planned in-app' },
    ],
    overview:
      'Atlas is a travel planner for people who love going places but hate planning them. The brief: make artificial intelligence feel less like a search box and more like a well-travelled friend.',
    challenge:
      'Early prototypes spat out overwhelming lists of links. Users did not need more options — they needed a point of view, a sense of place, and an itinerary they could shape without starting over.',
    approach:
      'I designed a map-first interface where a growing route becomes the hero. Conversational prompts add detours, swap stays and rebalance days, while a frosted itinerary panel keeps everything editable. A deep-sea palette lets the photography and coral route line do the talking. I also built the interactive prototype used in fundraising.',
    outcome:
      'The beta waitlist grew to 12,000 in six weeks, and 41% of trial users planned a full trip without leaving the app. Atlas closed its seed round with the prototype as the centrepiece.',
    role: 'Product design, UX/UI, Prototyping',
    timeline: '10 weeks',
    team: 'Lead designer, 3 engineers, 1 PM',
  },
];

export const stats = [
  { value: 10, suffix: '+', label: 'Years of experience', detail: 'Across product, brand and code' },
  { value: 42, suffix: '', label: 'Products shipped', detail: 'From seed-stage bets to scale-ups' },
  { value: 12, suffix: '', label: 'Awards & mentions', detail: 'Awwwards, CSSDA, FWA and more' },
];

export const services = [
  {
    id: 'product-design',
    index: '01',
    name: 'Product design',
    description:
      'From fuzzy brief to polished interface: research, user flows, wireframes, high-fidelity UI and prototypes that make decisions easy and buildable.',
  },
  {
    id: 'creative-development',
    index: '02',
    name: 'Creative development',
    description:
      'I don’t hand off and disappear. I build responsive, accessible front-ends in React and TypeScript — interaction, animation and pixel-level polish included.',
  },
  {
    id: 'brand-systems',
    index: '03',
    name: 'Brand systems',
    description:
      'Identity, typography, colour and voice translated into living digital guidelines, reusable components and design tokens your team can actually use.',
  },
  {
    id: 'motion-interaction',
    index: '04',
    name: 'Motion & interaction',
    description:
      'Micro-interactions, scroll narratives, WebGL moments and motion principles that add feeling and clarity — never noise for its own sake.',
  },
];

export const tools = [
  'Figma',
  'React',
  'TypeScript',
  'WebGL / Three.js',
  'GSAP',
  'Framer Motion',
  'Blender',
  'After Effects',
];

export const testimonial = {
  before:
    'Adrian has the rarest mix I’ve seen: the taste of an art director, the rigour of a product designer, and the hands of an engineer. He ',
  highlight: 'changed how we think',
  after: ' about our product — then shipped it.',
  author: 'Sofia Marchetti',
  initials: 'SM',
  role: 'VP of Product, Lumen',
};

export const socials: { label: string; href: string; icon: 'linkedin' | 'github' | 'dribbble' | 'instagram' }[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: 'linkedin' },
  { label: 'GitHub', href: 'https://github.com/', icon: 'github' },
  { label: 'Dribbble', href: 'https://dribbble.com/', icon: 'dribbble' },
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: 'instagram' },
];
