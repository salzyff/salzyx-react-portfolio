/**
 * Portfolio content.
 *
 * Each entry is a real project from Salam's work. Keep claims factual:
 * only list features, links and statuses that can be backed by the code
 * or a live deployment. `npm test` validates the shape of this data and
 * that every referenced local image exists in public/.
 *
 * status.tone: 'live' | 'paused' | 'dev' | 'local' | 'source'
 * image:       base name in public/images/projects (omit for typographic covers)
 * cover:       typographic cover used when there is no screenshot
 */
export const projects = [
  {
    id: 'klasora',
    number: '01',
    title: 'Klasora',
    type: 'School CBT & assessment platform',
    category: 'Applications',
    featured: true,
    status: { tone: 'live', label: 'Live portal' },
    summary:
      'An exam platform for schools: timed CBT sessions, question banks and server-side grading — built to keep working on a school LAN when the internet does not.',
    problem:
      'Schools needed a dependable way to run computer-based tests across a lab of students without depending on a stable internet connection — and without exposing answer keys or marking scripts in the browser.',
    built: [
      'Timed exams with autosave, exam switching, a calculator and strict fullscreen and focus handling',
      'Class question banks, random question sets and shuffled options per attempt',
      'WAEC, NECO and JAMB past-question selection',
      'Candidate, teacher and administrator roles with server-side grading and result release',
      'A LAN edition for school networks, plus an online portal backed by a Supabase Edge Function API',
    ],
    tags: ['React', 'Vite', 'Node.js', 'PostgreSQL', 'Supabase'],
    link: { url: 'https://klasora-three.vercel.app/', label: 'Open portal' },
    repository: null,
    image: 'klasora',
    imageAlt: 'Klasora CBT sign-in screen',
    note: 'Sign-in details are issued by the school. The LAN edition runs on a school network without internet, so a public demo is not available.',
  },
  {
    id: 'tallyra',
    number: '02',
    title: 'Tallyra',
    type: 'Business management software',
    category: 'Applications',
    featured: true,
    status: { tone: 'dev', label: 'In development' },
    summary:
      'Business management software in development: sales, stock and customer credit on a multi-tenant, role-based foundation.',
    problem:
      'Small businesses often run sales, stock and customer credit across notebooks and spreadsheets. That makes it hard to know what was sold, what is still owed and what is left on the shelf.',
    built: [
      'Multi-tenant organization model with onboarding and four roles: owner, manager, cashier and viewer',
      'Sale entry with line items, customer details and a cash and credit payment split',
      'PostgreSQL schema for products, inventory movements, customers, expenses, invoices and reports, protected by row-level security and audit logging',
      'Subscription plans and feature entitlements shared across the product suite',
    ],
    tags: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
    link: null,
    repository: null,
    cover: {
      theme: 'midnight',
      eyebrow: 'VAYRON SaaS — Business management',
      wordmark: 'Tallyra',
      tagline: 'Sales, stock and customer credit in one place.',
      ledger: ['Sales', 'Stock', 'Credit'],
    },
    note: 'In active development. Authentication, onboarding and the sales foundation are built; the full dashboard experience is still in progress, and there is no public demo yet.',
  },
  {
    id: 'sellora',
    number: '03',
    title: 'Sellora',
    type: 'Commerce management software',
    category: 'Commerce',
    featured: true,
    status: { tone: 'dev', label: 'In development' },
    summary:
      'Commerce management software in development: a seller dashboard and public storefronts on a shared multi-tenant backend.',
    problem:
      'Small merchants need a simple way to put a catalogue online, take orders and manage customers without stitching together a website, spreadsheets and endless chat threads.',
    built: [
      'Multi-tenant data model for stores, categories, product images, orders, order lines and customers',
      'Seller onboarding and authentication on the shared Supabase foundation',
      'Row-level security, order status history and WhatsApp click-to-chat details in the schema',
      'Role-based permissions, audit logging and subscription entitlements shared with Tallyra',
    ],
    tags: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
    link: null,
    repository: null,
    cover: {
      theme: 'ivory',
      eyebrow: 'VAYRON SaaS — Commerce management',
      wordmark: 'Sellora',
      tagline: 'Storefronts and orders for modern sellers.',
      ledger: ['Catalogue', 'Orders', 'Customers'],
    },
    note: 'In active development. The shared backend and authentication shell exist; the catalogue, storefront and checkout interfaces are still being built, so there is no public demo yet.',
  },
  {
    id: 'blaykik',
    number: '04',
    title: 'Blaykik Store',
    type: 'Food brand storefront',
    category: 'Commerce',
    featured: true,
    status: { tone: 'live', label: 'Live demo' },
    summary:
      'A storefront for a Nigerian food brand: clear product collections, a persistent bag and a straightforward path from browsing to ordering.',
    problem:
      'Blaykik needed a storefront that could present everyday Nigerian food staples — garri, palm oil and more — with the same care as the packaging, and turn interest into enquiries while online payments were still being set up.',
    built: [
      'Product collections and quick-add shopping',
      'Persistent cart and delivery details',
      'WhatsApp enquiries and a separate checkout demo',
      'A brand-led, responsive interface built in React and Vite',
    ],
    tags: ['React', 'Vite', 'Responsive UI', 'E-commerce'],
    link: { url: 'https://blaykik-store.vercel.app/', label: 'Visit storefront' },
    repository: null,
    image: 'blaykik',
    imageAlt: 'Blaykik Store homepage with garri and palm oil products',
    note: 'The React storefront is live. Product and payment setup is still in progress.',
  },
  {
    id: 'ceeyline',
    number: '05',
    title: 'Ceeyline',
    type: 'Fashion storefront',
    category: 'Commerce',
    featured: true,
    status: { tone: 'paused', label: 'Deployment paused' },
    summary:
      'A contemporary clothing storefront built around editorial photography, a considered shopping bag and checkout prepared for Paystack.',
    problem:
      'The brand needed an online home that felt as deliberate as its clothing — editorial rather than template-driven — with the browsing, favourites and bag behaviour shoppers expect.',
    built: [
      'Collection filters, search and saved favourites',
      'Product sizes and a persistent shopping bag',
      'Delivery details and Paystack checkout preparation',
      'A Next.js and TypeScript storefront with server-side order and payment handling ready for Paystack',
    ],
    tags: ['Next.js', 'TypeScript', 'React', 'Paystack'],
    link: null,
    repository: null,
    image: 'ceeyline',
    imageAlt: 'Ceeyline clothing storefront with editorial fashion photography',
    note: 'The build is complete, but the Vercel deployment is currently paused. Ask me for a walkthrough.',
  },
  {
    id: 'ceeydrip',
    number: '06',
    title: 'Ceeydrip Jewelry',
    type: 'Jewellery storefront',
    category: 'Commerce',
    featured: true,
    status: { tone: 'paused', label: 'Deployment paused' },
    summary:
      'A black-and-gold storefront concept for a jewellery brand, shaped around personal pieces, custom enquiries and a strong visual identity.',
    problem:
      'Jewellery is personal, and a generic product grid undersells it. Ceeydrip needed a storefront that felt like the brand — dark, gold and considered — and made custom enquiries as easy as browsing.',
    built: [
      'Gold, diamonds, watches and custom-piece collections',
      'Brand emblem integrated into the interface',
      'Direct Instagram and WhatsApp enquiry paths',
      'A black-and-gold responsive layout built with React and Vite',
    ],
    tags: ['React', 'Vite', 'Brand experience'],
    link: null,
    repository: 'salzyff/Ceeydrip',
    image: 'ceeydrip',
    imageAlt: 'Ceeydrip Jewelry black-and-gold storefront',
    note: 'The Vercel deployment is currently paused. The source code is public on GitHub.',
  },
  {
    id: 'atelier',
    number: '07',
    title: 'Jewellery Atelier',
    type: 'Interactive 3D ring configurator',
    category: 'Experiments',
    featured: false,
    status: { tone: 'local', label: 'No public demo' },
    summary:
      'A ring-design playground in the browser: choose the metal, stone, cut and setting, turn it in 3D, engrave it and keep the design.',
    problem:
      'Custom jewellery is hard to picture from a spec sheet. The idea was to let someone design a ring in real time and see the metal, stone and setting change as they go.',
    built: [
      'Procedural 3D rings with real-time metal and gemstone materials',
      'Round, oval and emerald cuts; solitaire, halo and pavé settings',
      'Engraving up to 18 characters, inspected inside the band',
      'Designs saved to the browser and exported as an image',
    ],
    tags: ['React', 'Three.js', 'WebGL', 'Vite'],
    link: null,
    repository: null,
    image: 'atelier',
    imageAlt: 'Jewellery Atelier 3D ring configurator with a gold ring',
    note: 'An interactive browser experiment from a private repository. There is no public deployment; ask for a local walkthrough.',
  },
  {
    id: 'plan-b',
    number: '08',
    title: 'Plan B',
    type: 'Household planning app',
    category: 'Applications',
    featured: false,
    status: { tone: 'live', label: 'Live demo' },
    summary:
      'A shared household calendar that helps when plans change: check who is free, ask for help and keep every reply in one place.',
    problem:
      'When a plan falls through, coordinating who can pick up the slack usually means a flurry of messages — and no shared record of who agreed to what.',
    built: [
      'Shared household plans, notes and invitations',
      'Availability and calendar-conflict checks',
      'AI-assisted replanning with requests, approvals and replies',
      'Supabase authentication and data layer with Gemini-powered assistance',
    ],
    tags: ['Next.js', 'Supabase', 'Gemini'],
    link: { url: 'https://amazonhackathon.vercel.app/', label: 'Visit Plan B' },
    repository: 'salzyff/amazonhackathon',
    image: 'plan-b',
    imageAlt: 'Plan B sign-in screen',
    note: 'Built for a hackathon. Sign-in is required to open a household; the preview shows the public sign-in screen.',
  },
  {
    id: 'safespace',
    number: '09',
    title: 'SafeSpace',
    type: 'Online safety tool',
    category: 'Applications',
    featured: false,
    status: { tone: 'live', label: 'Live demo' },
    summary:
      'A second opinion on a message that feels off — explaining the warning signs in plain language and suggesting sensible next steps.',
    problem:
      'Online safety tools often centre on monitoring. SafeSpace was built for a different moment: when someone has a conversation that feels uncomfortable and wants to understand why before deciding what to do.',
    built: [
      'Paste a conversation or upload a screenshot for review',
      'AI-assisted checks for pressure, secrecy, threats, grooming behaviour, scams and requests for private information',
      'Plain-language explanations and suggested next steps instead of a bare label',
      'No account, no parent dashboard and no saved chat history in the MVP',
    ],
    tags: ['React', 'Gemini', 'Vercel'],
    link: { url: 'https://safespace-seven-delta.vercel.app/', label: 'Try SafeSpace' },
    repository: 'salzyff/Safespace',
    image: 'safespace',
    imageAlt: 'SafeSpace homepage with an example message check',
    note: 'Built for a Child Safety in AI hackathon. Results are a second opinion, not a definitive safety assessment.',
  },
  {
    id: 'study-ai',
    number: '10',
    title: 'Study AI',
    type: 'AI learning platform',
    category: 'Applications',
    featured: false,
    status: { tone: 'live', label: 'Live' },
    summary:
      'A study assistant that brings AI chat, study plans, quizzes, flashcards and notes into one place, with progress tracking across sessions.',
    problem:
      'Students juggle several tools to revise: a chat assistant for explanations, a notes app, a flashcard app and a separate planner. Study AI was built to connect those routines.',
    built: [
      'AI chat with conversation memory and private chat history',
      'Study plans, notes and flashcards',
      'Interactive quizzes and learning progress tracking',
      'User accounts with a React front end and Node.js and Supabase backend',
    ],
    tags: ['React', 'Node.js', 'Supabase', 'Gemini'],
    link: { url: 'https://www.studyai.name.ng', label: 'Visit Study AI' },
    repository: 'salzyff/ai-study-assistant',
    image: 'study-ai',
    imageAlt: 'Study AI learning platform homepage',
    note: '',
  },
  {
    id: 'waypoint',
    number: '11',
    title: 'WAYPOINT',
    type: 'Trade compliance platform',
    category: 'Applications',
    featured: false,
    status: { tone: 'live', label: 'Live demo' },
    summary:
      'A trade-compliance workspace that helps African businesses check shipment readiness, resolve blockers and compile a digital shipment passport.',
    problem:
      'Cross-border shipments often fail on paperwork and rules discovered too late. WAYPOINT was designed to surface border problems before the goods move.',
    built: [
      'Shipment readiness checks across product, origin, documentation and destination requirements',
      'Blocker detection with next-step guidance',
      'A digital shipment passport for each shipment',
      'Rules explorer and corridor simulator',
    ],
    tags: ['React', 'TypeScript', 'Supabase', 'Gemini'],
    link: { url: 'https://waypointdemo.vercel.app', label: 'Visit WAYPOINT' },
    repository: 'salzyff/Waypoint',
    image: 'waypoint',
    imageAlt: 'WAYPOINT shipment readiness dashboard',
    note: '',
  },
  {
    id: 'wearayo',
    number: '12',
    title: 'WearAyo',
    type: 'Sneaker storefront',
    category: 'Commerce',
    featured: false,
    status: { tone: 'live', label: 'Live demo' },
    summary:
      'A sneaker storefront concept with brand-new and pre-loved collections, a working bag and a sample WhatsApp order flow.',
    problem:
      'A sneaker reseller needed a simple storefront that could separate new and pre-loved pairs, make browsing fast and move an order into WhatsApp without a full checkout build.',
    built: [
      'Brand-new and pre-loved sneaker filters',
      'Add and remove pairs from the bag',
      'Sample WhatsApp order flow',
      'Responsive navigation and signup feedback',
    ],
    tags: ['React', 'Vite', 'Storefront', 'Responsive UI'],
    link: { url: 'https://wearayo.vercel.app', label: 'Visit website' },
    repository: 'salzyff/wearayo',
    image: 'wearayo',
    imageAlt: 'WearAyo sneaker storefront hero',
    note: 'A storefront concept with sample products and pricing.',
  },
  {
    id: 'burry',
    number: '13',
    title: 'Burry Couture',
    type: 'Bridal & bespoke fashion',
    category: 'Brand websites',
    featured: false,
    status: { tone: 'live', label: 'Live demo' },
    summary:
      'An editorial brand concept for a bridal and bespoke atelier — collections, the atelier story and a clear fitting-enquiry path.',
    problem:
      'Bridal and bespoke work is emotional and highly visual. The brand needed a site that felt like an editorial feature rather than an online shop, while still making it easy to book a fitting.',
    built: [
      'Bridal, aso ebi, bespoke and promwear collections',
      'An atelier story and a clear fitting process',
      'Booking and direct enquiry links',
      'An editorial layout built with React and Vite',
    ],
    tags: ['React', 'Vite', 'Editorial design'],
    link: { url: 'https://burrycouture.vercel.app/', label: 'Visit website' },
    repository: 'salzyff/Burry-Couture',
    image: 'burry',
    imageAlt: 'Burry Couture editorial homepage',
    note: 'A brand concept; the editorial imagery comes from a published feature on Burry Couture.',
  },
  {
    id: 'akapsys',
    number: '14',
    title: 'Akapsys Consultancy',
    type: 'Service website',
    category: 'Brand websites',
    featured: false,
    status: { tone: 'source', label: 'Source only' },
    summary:
      'A consultancy website that helps manufacturers, importers and brand owners understand product registration in Nigeria and prepare their next step.',
    problem:
      'Product registration in Nigeria follows different paths depending on what the product is. Akapsys needed to explain those paths clearly before a prospect ever picks up the phone.',
    built: [
      'Product-specific regulatory pathways',
      'Services and process sections',
      'FAQ and contact pathways',
      'Documentation and registration guidance',
    ],
    tags: ['React', 'CSS', 'UX writing', 'Responsive UI'],
    link: null,
    repository: 'salzyff/project2',
    image: 'akapsys',
    imageAlt: 'Akapsys Consultancy homepage about product registration in Nigeria',
    note: 'The old live preview is offline. The source code is available on GitHub.',
  },
]

export const categories = ['All work', 'Applications', 'Commerce', 'Brand websites', 'Experiments']

export const featuredProject = projects.find((project) => project.id === 'ceeyline')

export const leadProject = projects.find((project) => project.id === 'klasora')

export const pad = (value) => String(value).padStart(2, '0')
