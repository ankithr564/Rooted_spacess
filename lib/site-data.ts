export type Service = {
  id: string
  title: string
  description: string
  image: string
  published: boolean
}

export type Founder = {
  id: string
  name: string
  role: string
  qualification: string
  experience: string
  specialization: string
  portrait?: string
  initials: string
  published: boolean
}

export type ProcessStep = {
  id: string
  title: string
  description: string
}

export type StudioStat = {
  id: string
  value: string
  label: string
}

export type SiteContent = {
  headline: string
  headlineEmphasis: string
  description: string
  established: string
  completedProjects: string
  yearsExperience: string
  factoryLabel: string
  aboutTitle: string
  aboutLead: string
  aboutBody: string
  combinedExperienceNote: string
  email: string
  phone: string
  instagramUrl: string
  facebookUrl: string
  address: string
  metaTitle: string
  metaDescription: string
  stats: StudioStat[]
  processSteps: ProcessStep[]
}

export const initialSiteContent: SiteContent = {
  headline: 'Spaces that',
  headlineEmphasis: 'grow with you.',
  description:
    'Thoughtfully designed interiors rooted in nature, crafted in our own Bengaluru factory and engineered around the way you live.',
  established: '2017',
  completedProjects: '270+',
  yearsExperience: '30+',
  factoryLabel: 'In-house',
  aboutTitle: 'Homes with roots, designed to breathe.',
  aboutLead:
    'Rooted Spaces is a Bengaluru interior design studio led by civil engineers, since 2017. We plan every home from the structure outward: the walls, the light, the air and the way you live, before a single finish is chosen.',
  aboutBody:
    'Every project is measured on site, drawn in detail, priced item by item and built in our own factory in Jakkur, Yelahanka for clean, consistent finishes.',
  combinedExperienceNote:
    'Together, our leadership team brings over 30 years of combined experience across civil engineering, structural design and interiors.',
  email: 'int.rootedspaces@gmail.com',
  phone: '+91 95382 47160',
  instagramUrl: '',
  facebookUrl: '',
  address:
    'V5 Buildmart Pvt Ltd, Survey No. 3/2, Venkateshpura, Beside Purple Garden Apartment, Jakkur Post, Yelahanka Hobli, Bengaluru 560064',
  metaTitle: 'Rooted Spaces | Interiors That Grow With You',
  metaDescription:
    'Bengaluru interior design studio established in 2017 with 270+ completed projects. Engineer-led design, transparent pricing and in-house factory craftsmanship.',
  stats: [
    { id: 'completed', value: '270+', label: 'Completed projects' },
    { id: 'established', value: '2017', label: 'Studio established' },
    { id: 'experience', value: '30+', label: 'Years combined experience' },
    { id: 'factory', value: 'In-house', label: 'Factory manufacturing' },
  ],
  processSteps: [
    { id: 'step-01', title: 'Enquiry & first call', description: 'We understand your home, budget and timeline.' },
    { id: 'step-02', title: 'Site visit', description: 'Every room, window and point is measured.' },
    { id: 'step-03', title: 'Engagement', description: 'Scope and design fee agreed in writing.' },
    { id: 'step-04', title: 'Concept', description: 'Two layouts and a mood board to react to.' },
    { id: 'step-05', title: 'Detailed design', description: '3D views, materials and plants chosen with you.' },
    { id: 'step-06', title: 'Estimate', description: 'Item-wise quotation with no hidden costs.' },
    { id: 'step-07', title: 'Contract', description: 'Cost, timeline and payment stages signed.' },
    { id: 'step-08', title: 'Drawings', description: 'Working drawings and society permissions.' },
    { id: 'step-09', title: 'Execution', description: 'Weekly photo reports and milestone payments.' },
    { id: 'step-10', title: 'Handover', description: 'Snag list cleared, keys, care guide, warranty.' },
  ],
}

export const initialFounders: Founder[] = [
  {
    id: 'kanthi-bushan',
    name: 'Kanthi Bushan J',
    role: 'Founder',
    qualification: 'BE Civil, MTech in Construction Management',
    experience: '15 years of experience in the field of interiors.',
    specialization: 'Full-home interiors & site execution',
    portrait: '/team/kanthi-bushan.webp',
    initials: 'KB',
    published: true,
  },
  {
    id: 'manoj-kumar',
    name: 'Manoj Kumar MP',
    role: 'Founder',
    qualification: "BE Civil · Master's in Structural Engineering (UK)",
    experience: 'Extensive background in civil and structural design.',
    specialization: 'Civil, interiors & structural engineering',
    portrait: '/team/manoj-kumar-mp.webp',
    initials: 'MM',
    published: true,
  },
  {
    id: 'dheeraj-vs',
    name: 'Dheeraj V.S',
    role: 'Co-Founder',
    qualification: 'BE Civil (VTU) · PG Diploma in Interior Design (BSD)',
    experience: '8 years of industry experience.',
    specialization: 'Architectural design, spatial planning & design development',
    portrait: '/team/dheeraj-vs.webp',
    initials: 'DV',
    published: true,
  },
]

export const initialServices: Service[] = [
  {
    id: 'full-home',
    title: 'Full-home interiors',
    description: 'Design, civil changes, carpentry, finishes and styling for your whole home.',
    image: '/catalogue/service-full-home.jpg',
    published: true,
  },
  {
    id: 'kitchens',
    title: 'Modular kitchens',
    description: 'Factory-made kitchens planned around how you cook.',
    image: '/catalogue/service-modular-kitchen.jpg',
    published: true,
  },
  {
    id: 'storage',
    title: 'Wardrobes & storage',
    description: 'Sliding, hinged and walk-in storage built to your measurements.',
    image: '/catalogue/walk-in-wardrobe-island.jpg',
    published: true,
  },
  {
    id: 'living',
    title: 'Living & dining',
    description: 'Calm, natural-material spaces for family time and guests.',
    image: '/catalogue/service-living-dining.jpg',
    published: true,
  },
  {
    id: 'bedrooms',
    title: "Bedrooms & kids' rooms",
    description: 'Restful master suites and rooms that grow with children.',
    image: '/catalogue/service-kids-bedroom.jpg',
    published: true,
  },
  {
    id: 'renovation',
    title: 'Renovation & civil work',
    description: 'Structural, plumbing and electrical changes led by a civil engineer.',
    image: '/catalogue/service-renovation-civil.jpg',
    published: true,
  },
  {
    id: 'study-vanity',
    title: 'Study, vanity & dressing',
    description: 'Compact floating desks, backlit mirrors and custom wash vanities built to fit.',
    image: '/catalogue/compact-dressing-unit.jpg',
    published: true,
  },
  {
    id: 'pooja-rooms',
    title: 'Pooja room design',
    description: 'Pillared mandirs, carved units and back-lit panels crafted with quiet reverence.',
    image: '/catalogue/feature-pooja-mandir.jpg',
    published: true,
  },
  {
    id: 'feature-walls',
    title: 'Feature walls & bar units',
    description: 'Book-matched marble panels, fluted timber backing and bespoke bar counters.',
    image: '/catalogue/feature-marble-tv-wall.jpg',
    published: true,
  },
]

export const sustainability = [
  ['Low-VOC finishes', 'Paints and adhesives chosen for cleaner indoor air.'],
  ['Responsible timber', 'FSC-certified or responsibly sourced wood where available.'],
  ['Natural textures', 'Stone, cane, jute and clay finishes in every palette.'],
  ['Efficient lighting', 'LED lighting and efficient fittings throughout.'],
  ['Plants that fit', 'Indoor plants matched to the light in each room.'],
  ['Less waste', 'Factory-cut components, assembled neatly on site.'],
] as const

export const principles = [
  ['01', 'Measured', 'Every site is surveyed room by room before design begins.'],
  ['02', 'Natural', 'Wood, stone, cane, clay and living plants in every plan.'],
  ['03', 'Transparent', 'An itemised quotation and stage-wise payments. No surprises.'],
] as const

export const differences = [
  ['01', 'Engineer-led design', 'Led by civil engineers, so layouts, services and structure are planned together.'],
  ['02', 'Transparent pricing', 'Itemised quotation and stage-wise payments tied to completed work.'],
  ['03', 'Our own factory', 'Modular units made in our factory at Jakkur, Yelahanka.'],
  ['04', 'Green by default', 'Natural materials and plants are part of every plan.'],
] as const

export const factoryMachines = [
  {
    title: 'Edge banding · Optimus OptiEdge 6.5 P',
    description: 'A high-speed automatic edge bander gives every panel clean, consistent edges.',
    image: '/catalogue/factory-edge-banding.jpg',
  },
  {
    title: 'Cold press · Jai Modula',
    description: 'Hydraulic pressing for bonding laminates and veneers flat.',
    image: '/catalogue/factory-cold-press.jpg',
  },
  {
    title: 'Panel saw & boring · Optimus',
    description: 'Panels are cut to size and drilled for fittings on automatic machines.',
    image: '/catalogue/factory-panel-saw.jpg',
  },
]

export const materialSwatches = [
  { label: 'Wood', image: '/catalogue/material-wood-swatch.jpg' },
  { label: 'Stone', image: '/catalogue/material-stone-swatch.jpg' },
  { label: 'Fabric', image: '/catalogue/material-fabric-swatch.jpg' },
]
