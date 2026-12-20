export type Service = {
  id: string
  title: string
  description: string
  image: string
  published: boolean
}

export type Project = {
  id: string
  title: string
  location: string
  area: string
  scope: string
  category: string
  image: string
  designNote?: string
  detailImage?: string
  quote?: string
  featured?: boolean
  published: boolean
}

export type WorkItem = {
  id: string
  title: string
  caption: string
  category: string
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

export type Enquiry = {
  id: string
  name: string
  email: string
  phone: string
  property: string
  service: string
  budget: string
  message: string
  date: string
  status: string
}

export const STORAGE_KEYS = {
  services: 'rooted-services',
  projects: 'rooted-projects',
  work: 'rooted-work',
  founders: 'rooted-founders',
  content: 'rooted-content',
  enquiries: 'rooted-enquiries',
  adminSession: 'rooted-admin-session',
} as const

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
    qualification: 'BE Civil',
    experience: '15 years of experience in the field of interiors.',
    specialization: 'Full-home interiors & site execution',
    portrait: '/team/kanthi-bushan.jpg',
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
    portrait: '/team/dheeraj-vs.jpg',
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

export const initialProjects: Project[] = [
  {
    id: '1078',
    title: '1078 Interiors',
    location: 'Judicial Layout, Bengaluru',
    area: '5,500 sq ft',
    scope: 'Full-home interiors',
    category: 'Villa',
    image: '/catalogue/1078-interiors-hero.jpg',
    detailImage: '/catalogue/1078-interiors-detail.jpg',
    designNote:
      'Glass doors keep the walnut-toned shelves in view. Slim bands of light trace the walk-in wardrobe, while a desk tucked beside the window gives the room a place to work as well as dress.',
    featured: true,
    published: true,
  },
  {
    id: 'marble-feature-wall',
    title: 'Marble feature wall',
    location: 'Bengaluru',
    area: 'Living room',
    scope: 'A book-matched marble panel framed by green moulded panels, with a floating console.',
    category: 'Living',
    image: '/catalogue/living-marble-feature-wall.jpg',
    published: true,
  },
  {
    id: 'carved-pooja',
    title: 'Carved pooja unit',
    location: 'Bengaluru',
    area: 'Pooja space',
    scope: 'Carved pillars with elephant motifs and a frameless glass door.',
    category: 'Detail',
    image: '/catalogue/living-carved-pooja.jpg',
    published: true,
  },
  {
    id: 'lounge-bench',
    title: 'Lounge with built-in bench',
    location: 'Bengaluru',
    area: 'Lounge',
    scope: 'Arched niches, an orange storage bench and a bold geometric floor.',
    category: 'Living',
    image: '/catalogue/living-lounge-bench.jpg',
    published: true,
  },
  {
    id: 'l-shaped-island-kitchen',
    title: 'L-shaped kitchen with island',
    location: 'Bengaluru',
    area: 'Kitchen',
    scope: 'Counters on two walls, with an island that opens the kitchen to the dining area.',
    category: 'Kitchen',
    image: '/catalogue/kitchen-l-shaped-island.jpg',
    published: true,
  },
  {
    id: 'u-shaped-kitchen',
    title: 'U-shaped modular kitchen',
    location: 'Bengaluru',
    area: 'Kitchen',
    scope: 'Counters on three walls, with glass-front wall units and a stone-look backsplash.',
    category: 'Kitchen',
    image: '/catalogue/kitchen-u-shaped.jpg',
    published: true,
  },
  {
    id: 'blush-pink-kitchen',
    title: 'Blush-pink L-shaped kitchen',
    location: 'Bengaluru',
    area: 'Kitchen',
    scope: 'High-gloss shutters, black-framed lit glass units and a white counter top.',
    category: 'Kitchen',
    image: '/catalogue/gloss-blush-pink-kitchen.jpg',
    published: true,
  },
  {
    id: 'fluted-glass-wardrobe',
    title: 'Fluted-glass wardrobe',
    location: 'Bengaluru',
    area: 'Bedroom',
    scope: 'Grey laminate with gold-line detailing, amber fluted glass and a built-in dresser.',
    category: 'Wardrobe',
    image: '/catalogue/gloss-fluted-glass-wardrobe.jpg',
    published: true,
  },
  {
    id: 'master-bedroom-suite',
    title: 'Master bedroom suite',
    location: 'Bengaluru',
    area: 'Master bedroom',
    scope: 'A green upholstered headboard with brass lines, a marble-look backdrop and a floating bed base.',
    category: 'Bedroom',
    image: '/catalogue/feature-master-bedroom.jpg',
    published: true,
  },
  {
    id: 'bar-counter',
    title: 'Burr-wood bar counter',
    location: 'Bengaluru',
    area: 'Entertainment',
    scope: 'A burr-wood finish counter with fluted timber panels, an arched mirror and glass shelf columns.',
    category: 'Living',
    image: '/catalogue/feature-bar-counter.jpg',
    published: true,
  },
  {
    id: 'pooja-mandir',
    title: 'Pillared pooja mandir',
    location: 'Bengaluru',
    area: 'Pooja room',
    scope: 'A pillared mandir with a brass band, an arched back-lit panel and a patterned marble floor.',
    category: 'Detail',
    image: '/catalogue/feature-pooja-mandir.jpg',
    published: true,
  },
  {
    id: 'floor-ceiling-wardrobe',
    title: 'Floor-to-ceiling wardrobe',
    location: 'Bengaluru',
    area: 'Bedroom',
    scope: 'Handle-less full-height doors with an open display niche.',
    category: 'Wardrobe',
    image: '/catalogue/gloss-floor-ceiling-wardrobe.jpg',
    published: true,
  },
]

export const initialWorkItems: WorkItem[] = [
  { id: 'w-collage', title: 'Kitchen collection overview', caption: 'Highlights from the 2026–27 Design Catalogue', category: 'Kitchens', image: '/catalogue/cover-kitchen-collage.jpg', published: true },
  { id: 'w-1078-hero', title: '1078 Interiors · Walk-in glass wardrobe', caption: 'Judicial Layout, Bengaluru · 5,500 sq ft villa', category: 'Signature Villa', image: '/catalogue/1078-interiors-hero.jpg', published: true },
  { id: 'w-1078-detail', title: '1078 Interiors · Study & wardrobe corner', caption: 'Custom glass-front storage with integrated desk', category: 'Signature Villa', image: '/catalogue/1078-interiors-detail.jpg', published: true },
  { id: 'w-walk-in', title: 'Walk-in wardrobe with island', caption: 'Back-lit bronze glass shutters and centre drawer island', category: 'Wardrobes', image: '/catalogue/walk-in-wardrobe-island.jpg', published: true },
  { id: 'w-svc-full', title: 'Sculpted horse relief foyer', caption: 'Arched niches with warm wall sconces and marble floor', category: 'Living & Pooja', image: '/catalogue/service-full-home.jpg', published: true },
  { id: 'w-svc-kitchen', title: 'Warm ivory modular kitchen', caption: 'Tall appliance unit, black profile handles and stone backsplash', category: 'Kitchens', image: '/catalogue/service-modular-kitchen.jpg', published: true },
  { id: 'w-svc-living', title: 'Double-height living & TV wall', caption: 'Back-lit marble panels with timber ceiling beam', category: 'Living & Pooja', image: '/catalogue/service-living-dining.jpg', published: true },
  { id: 'w-svc-kids', title: "Unicorn-themed kids' bedroom", caption: 'Custom curved headboard and circular cove ceiling', category: 'Bedrooms & Study', image: '/catalogue/service-kids-bedroom.jpg', published: true },
  { id: 'w-svc-reno', title: 'Renovation & civil transformation', caption: 'Before and after structural, lighting and finish execution', category: 'Factory & Craft', image: '/catalogue/service-renovation-civil.jpg', published: true },
  { id: 'w-marble-wall', title: 'Marble feature wall', caption: 'Book-matched marble framed by forest-green moulding', category: 'Living & Pooja', image: '/catalogue/living-marble-feature-wall.jpg', published: true },
  { id: 'w-carved-pooja', title: 'Carved pooja unit', caption: 'Elephant-motif pillars with frameless glass door', category: 'Living & Pooja', image: '/catalogue/living-carved-pooja.jpg', published: true },
  { id: 'w-lounge', title: 'Lounge with built-in bench', caption: 'Arched mural niches, orange storage bench & geometric floor', category: 'Living & Pooja', image: '/catalogue/living-lounge-bench.jpg', published: true },
  { id: 'w-k-island', title: 'L-shaped kitchen with island', caption: 'Two-wall layout opening to the dining zone', category: 'Kitchens', image: '/catalogue/kitchen-l-shaped-island.jpg', published: true },
  { id: 'w-k-u', title: 'U-shaped kitchen', caption: 'Three-wall layout with lit glass-front wall units', category: 'Kitchens', image: '/catalogue/kitchen-u-shaped.jpg', published: true },
  { id: 'w-k-pastel', title: 'L-shaped pastel-blue kitchen', caption: 'High-gloss pastel shutters with dark granite top', category: 'Kitchens', image: '/catalogue/kitchen-l-shaped-pastel-blue.jpg', published: true },
  { id: 'w-k-straight', title: 'Straight run kitchen', caption: 'Compact single-wall run with glossy blue shutters', category: 'Kitchens', image: '/catalogue/kitchen-straight-blue.jpg', published: true },
  { id: 'w-k-blush', title: 'Blush-pink L-shaped kitchen', caption: 'High-gloss blush shutters and lit black-frame cabinets', category: 'Kitchens', image: '/catalogue/gloss-blush-pink-kitchen.jpg', published: true },
  { id: 'w-k-grey', title: 'Light-grey matte kitchen', caption: 'Matte grey shutters with sleek black profile handles', category: 'Kitchens', image: '/catalogue/gloss-light-grey-kitchen.jpg', published: true },
  { id: 'w-wardrobe-loft', title: 'Full-height wardrobe with loft', caption: 'Two-tone floor-to-ceiling storage fitted wall to wall', category: 'Wardrobes', image: '/catalogue/wardrobe-full-height-loft.jpg', published: true },
  { id: 'w-wardrobe-slide', title: 'Sliding wardrobes', caption: 'Space-saving gliding doors in warm wood and gloss', category: 'Wardrobes', image: '/catalogue/wardrobe-sliding.jpg', published: true },
  { id: 'w-wardrobe-hinge', title: 'Hinged wardrobes', caption: 'Classic swing doors in charcoal finish and glass', category: 'Wardrobes', image: '/catalogue/wardrobe-hinged.jpg', published: true },
  { id: 'w-wardrobe-corner', title: 'Walk-in & corner storage', caption: 'L-shaped corner layouts for generous bedrooms', category: 'Wardrobes', image: '/catalogue/wardrobe-walk-in-corner.jpg', published: true },
  { id: 'w-wardrobe-fluted', title: 'Fluted-glass wardrobe', caption: 'Amber fluted glass, gold-line laminate & built-in dresser', category: 'Wardrobes', image: '/catalogue/gloss-fluted-glass-wardrobe.jpg', published: true },
  { id: 'w-wardrobe-ftc', title: 'Floor-to-ceiling handle-less wardrobe', caption: 'Full-height matte doors with warm lit display niche', category: 'Wardrobes', image: '/catalogue/gloss-floor-ceiling-wardrobe.jpg', published: true },
  { id: 'w-kids-study', title: "Kids' study unit", caption: 'Floating desk with curved drawers in soft blue', category: 'Bedrooms & Study', image: '/catalogue/compact-kids-study.jpg', published: true },
  { id: 'w-wall-desk', title: 'Wall desk & shelf', caption: 'Minimal floating work surface and open walnut shelf', category: 'Bedrooms & Study', image: '/catalogue/compact-wall-desk.jpg', published: true },
  { id: 'w-dressing', title: 'Dressing unit', caption: 'Backlit oval mirror, fluted green panel & side shelves', category: 'Bedrooms & Study', image: '/catalogue/compact-dressing-unit.jpg', published: true },
  { id: 'w-vanity', title: 'Wash vanity', caption: 'Round mirror, vertical wood panelling & textured basin', category: 'Bedrooms & Study', image: '/catalogue/compact-wash-vanity.jpg', published: true },
  { id: 'w-tv-wall', title: 'Marble-panel TV wall', caption: 'Vertical marble-look panels over fluted backing', category: 'Living & Pooja', image: '/catalogue/feature-marble-tv-wall.jpg', published: true },
  { id: 'w-bar', title: 'Bar counter', caption: 'Burr-wood finish counter with arched mirror & glass columns', category: 'Living & Pooja', image: '/catalogue/feature-bar-counter.jpg', published: true },
  { id: 'w-master-bed', title: 'Master bedroom', caption: 'Green upholstered headboard with brass accents & marble wall', category: 'Bedrooms & Study', image: '/catalogue/feature-master-bedroom.jpg', published: true },
  { id: 'w-mandir', title: 'Pooja mandir', caption: 'Pillared mandir with brass band and back-lit arch', category: 'Living & Pooja', image: '/catalogue/feature-pooja-mandir.jpg', published: true },
  { id: 'w-peacock', title: 'Peacock & Krishna pooja backdrop', caption: 'Warm recessed lighting with curated shelving', category: 'Living & Pooja', image: '/catalogue/pooja-peacock-krishna.jpg', published: true },
  { id: 'w-green', title: 'Natural light & indoor greenery', caption: 'Rattan, wood, stone and living plants in every plan', category: 'Factory & Craft', image: '/catalogue/green-living-plants.jpg', published: true },
  { id: 'w-edge', title: 'Optimus OptiEdge 6.5 P edge bander', caption: 'In-house factory automatic edge banding line', category: 'Factory & Craft', image: '/catalogue/factory-edge-banding.jpg', published: true },
  { id: 'w-press', title: 'Jai Modula cold press', caption: 'Hydraulic pressing for flat laminate and veneer bonding', category: 'Factory & Craft', image: '/catalogue/factory-cold-press.jpg', published: true },
  { id: 'w-saw', title: 'Optimus panel saw & boring', caption: 'Precision panel cutting and automatic drilling', category: 'Factory & Craft', image: '/catalogue/factory-panel-saw.jpg', published: true },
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

export const catalogueAssets = [
  ...initialWorkItems.map(w => ({ label: w.title, category: w.category, path: w.image })),
  ...materialSwatches.map(m => ({ label: `${m.label} swatch`, category: 'Materials', path: m.image })),
]
