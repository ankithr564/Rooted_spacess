export type Service = { id: string; title: string; description: string; image: string; published: boolean }
export type Project = { id: string; title: string; location: string; area: string; scope: string; category: string; image: string; published: boolean }
export type Enquiry = { id: string; name: string; email: string; phone: string; property: string; service: string; budget: string; message: string; date: string; status: string }

const image = (id: string, width = 1100) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

export const initialServices: Service[] = [
  { id: 'full-home', title: 'Full-home interiors', description: 'A thoughtful start-to-finish approach, from civil changes and carpentry to the last considered detail.', image: image('photo-1600210492486-724fe5c67fb0'), published: true },
  { id: 'kitchens', title: 'Modular kitchens', description: 'Factory-made kitchens designed around the way you cook, gather and live.', image: image('photo-1600607687939-ce8a6c25118c'), published: true },
  { id: 'storage', title: 'Wardrobes & storage', description: 'Beautifully resolved storage, from everyday wardrobes to considered walk-ins.', image: image('photo-1616486338812-3dadae4b4ace'), published: true },
  { id: 'living', title: 'Living & dining', description: 'Warm, generous rooms for slow mornings, family time and evenings together.', image: image('photo-1600210491369-e753d80a41f3'), published: true },
  { id: 'bedrooms', title: 'Bedrooms & kids’ rooms', description: 'Restful, personal spaces with room to grow and details made to last.', image: image('photo-1611892440504-42a792e24d32'), published: true },
  { id: 'renovation', title: 'Renovation & civil work', description: 'Structural, plumbing and electrical changes led by engineering expertise.', image: image('photo-1600607687920-4e2a09cf159d'), published: true },
  { id: 'dining', title: 'Dining room interiors', description: 'Warm, connected spaces for meals and the moments around them.', image: image('photo-1616486029423-aaa4789e8c9a'), published: true },
  { id: 'master-bedroom', title: 'Master bedroom interiors', description: 'Restful material palettes, tailored storage and considered light.', image: image('photo-1616594039964-ae9021a400a0'), published: true },
  { id: 'kids-room', title: 'Kids’ room interiors', description: 'Flexible rooms for play, study and growing up.', image: image('photo-1617104678098-de229db51175'), published: true },
  { id: 'pooja', title: 'Pooja room design', description: 'A quiet place of ritual, expressed through thoughtful craft.', image: image('photo-1600607687939-ce8a6c25118c'), published: true },
  { id: 'electrical', title: 'Electrical & plumbing', description: 'Essential services coordinated with your layout and finishes.', image: image('photo-1600607687920-4e2a09cf159d'), published: true },
  { id: 'visualisation', title: '3D design & visualisation', description: 'See the space take shape before the making begins.', image: image('photo-1600210492486-724fe5c67fb0'), published: true },
  { id: 'carpentry', title: 'Custom carpentry & modular furniture', description: 'Made-to-measure pieces planned around the room and its routines.', image: image('photo-1616486338812-3dadae4b4ace'), published: true },
  { id: 'styling', title: 'Interior styling & finishing', description: 'The final layer of texture, art, lighting and thoughtful detail.', image: image('photo-1600210491369-e753d80a41f3'), published: true },
]

export const initialProjects: Project[] = [
  { id: '1078', title: '1078 Interiors', location: 'Judicial Layout, Bengaluru', area: '5,500 sq. ft.', scope: 'Full-home interiors', category: 'Villa', image: image('photo-1600607687920-4e2a09cf159d', 1600), published: true },
  { id: 'marble', title: 'A study in stone & green', location: 'Bengaluru', area: 'Living space', scope: 'Marble feature wall, moulded panels & floating console', category: 'Living', image: image('photo-1600210492486-724fe5c67fb0', 1400), published: true },
  { id: 'pooja', title: 'A quiet place of ritual', location: 'Bengaluru', area: 'Pooja room', scope: 'Carved pooja unit with elephant motifs and frameless glass', category: 'Detail', image: image('photo-1600607687939-ce8a6c25118c', 1400), published: true },
  { id: 'kitchen', title: 'Soft blush, clean lines', location: 'Bengaluru', area: 'Kitchen', scope: 'L-shaped kitchen with high-gloss shutters and white countertop', category: 'Kitchen', image: image('photo-1600607687939-ce8a6c25118c', 1400), published: true },
  { id: 'lounge', title: 'The gathered lounge', location: 'Bengaluru', area: 'Lounge', scope: 'Built-in bench, arched niches and geometric flooring', category: 'Living', image: image('photo-1600210491369-e753d80a41f3', 1400), published: true },
]

export const processSteps = [
  ['Enquiry & first call', 'Understand your home, budget and timeline.'], ['Site visit', 'Measure every room, window and relevant point.'], ['Engagement', 'Agree on scope and design fee in writing.'], ['Concept', 'Present two layout options and a mood board.'], ['Detailed design', 'Prepare 3D views and finalise materials and plants.'], ['Estimate', 'Receive an item-wise quotation with no hidden costs.'], ['Contract', 'Sign off on cost, timeline and payment stages.'], ['Drawings', 'Prepare working drawings and society permissions.'], ['Execution', 'Weekly photo reports and milestone-based payments.'], ['Handover', 'Clear the snag list, then keys, care guide and warranty.'],
]

export const sustainability = [
  ['Low-VOC finishes', 'Paints and adhesives selected with cleaner indoor air in mind.'], ['Responsible timber', 'FSC-certified or responsibly sourced wood where available.'], ['Natural textures', 'Stone, cane, jute and clay bring honest tactility.'], ['Efficient lighting', 'LED lighting and efficient fittings, planned from the start.'], ['Plants that fit', 'Indoor plants chosen for the light your home receives.'], ['Less waste', 'Factory-cut components and neat on-site assembly.'],
]
