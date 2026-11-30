import type { Product } from './product-types'

export const clientProducts: readonly Product[] = [
  {
    id: 'janatics-pneumatic-products',
    previousIds: ['janatics-frlc', 'janatics-pneumatic-cylinders', 'janatics-hand-lever-valve'],
    name: 'Janatics Pneumatic Products',
    brand: 'Janatics',
    brandLogo: 'images/catalogue/janatics-logo.jpg',
    category: 'Pneumatic Tools & Components',
    description: 'These components help control compressed air and use it to move parts in machinery. The range includes air filter, regulator and lubricator combinations (FRLC), pneumatic cylinders, hand-lever valves, fittings, an air blow gun and coiled hoses.',
    image: {
      path: 'images/products/janatics-pneumatic-products.jpg',
      alt: 'Janatics pneumatic components, including fittings, valves, a cylinder, an FRLC, a blow gun and coiled hoses',
      catalogueSheet: true,
    },
    additionalImages: [
      { path: 'images/products/janatics-frlc.jpg', alt: 'Janatics FRLC with a pressure gauge and two bowls' },
      { path: 'images/products/janatics-pneumatic-cylinders.jpg', alt: 'Silver Janatics pneumatic cylinder with blue bands' },
      { path: 'images/products/janatics-hand-lever-valve.jpg', alt: 'Janatics pneumatic valve with a black hand lever' },
    ],
  },
  {
    id: 'ingco-cordless-battery-wrenches',
    name: 'INGCO Cordless Battery Wrenches',
    brand: 'INGCO',
    category: 'Workshop Equipment',
    description: 'A cordless impact wrench with a brushless motor for loosening and tightening nuts and bolts. The photo shows the wrench with batteries, a charger, sockets and a case.',
    image: {
      path: 'images/products/ingco-cordless-battery-wrenches.jpg',
      alt: 'Yellow INGCO cordless wrench pictured with batteries, a charger, sockets and a case',
      representative: true,
    },
  },
  {
    id: 'pilot-paint-spray-guns',
    name: 'Pilot Paint Spray Guns',
    brand: 'Pilot',
    category: 'Workshop Equipment',
    description: 'Sprays paint onto surfaces for jobs such as painting or refinishing panels.',
    image: {
      path: 'images/products/pilot-paint-spray-guns.jpg',
      alt: 'Pilot paint spray gun with a metal cup',
      representative: true,
    },
  },
  {
    id: 'pilot-gas-welding-torch',
    name: 'Pilot Gas Welding Torch',
    brand: 'Pilot',
    category: 'Welding Equipment',
    description: 'Uses a gas flame to heat and join pieces of metal.',
    image: {
      path: 'images/products/pilot-gas-welding-torch.jpg',
      alt: 'Pilot gas welding torch in its packaging',
    },
  },
  {
    id: 'pilot-gas-cutting-torch',
    name: 'Pilot Gas Cutting Torch',
    brand: 'Pilot',
    category: 'Cutting Equipment',
    description: 'A handheld torch for cutting metal, such as trimming a steel part to size.',
    image: {
      path: 'images/products/pilot-gas-cutting-torch.jpg',
      alt: 'Pilot gas cutting torch with a black handle',
    },
  },
  {
    id: 'cargo-air-impact-wrenches',
    previousIds: ['cargo-cit-144', 'cargo-cit-244'],
    name: 'CARGO Air Composite Impact Wrenches',
    brand: 'CARGO',
    category: 'Pneumatic Tools & Components',
    specification: '3/8″ and 1/2″ square drives',
    description: 'These air-powered impact wrenches use a twin-hammer mechanism to loosen and tighten nuts and bolts. The CIT-144 has a 3/8-inch square drive and 620 N·m maximum torque, and the CIT-244 has a 1/2-inch square drive and 1,180 N·m maximum torque.',
    variants: [
      {
        model: 'CIT-144',
        specifications: {
          'Square drive': '3/8″',
          'Bolt size': '14 mm',
          'Maximum torque': '620 N·m',
          'Free speed': '10,000 rpm',
          'Air hose diameter': '10 mm',
          Weight: '1.5 kg',
          'Air inlet': '1/4″',
        },
      },
      {
        model: 'CIT-244',
        specifications: {
          'Square drive': '1/2″',
          'Bolt size': '18 mm',
          'Maximum torque': '1,180 N·m',
          'Free speed': '8,500 rpm',
          'Air hose diameter': '12 mm',
          Weight: '2.5 kg',
          'Air inlet': '1/4″',
        },
      },
    ],
    image: {
      path: 'images/catalogue/cargo-impact-wrenches.jpg',
      alt: 'CARGO sheet comparing the CIT-144 and CIT-244 air impact wrenches',
      catalogueSheet: true,
    },
  },
  {
    id: 'pneumatic-rivet-gun',
    name: 'Pneumatic Rivet Gun',
    category: 'Pneumatic Tools & Components',
    description: 'Uses compressed air to install rivets that fasten pieces of material together.',
    image: {
      path: 'images/products/pneumatic-rivet-gun.jpg',
      alt: 'Yellow and black pneumatic rivet gun',
    },
  },
  {
    id: 'hand-rivet-gun',
    name: 'Hand Rivet Gun',
    category: 'Hand Tools',
    description: 'Fastens pieces of material together with rivets by squeezing the handles.',
    image: {
      path: 'images/products/hand-rivet-gun.jpg',
      alt: 'Green and black hand rivet gun pictured beside rivets and gloves',
    },
  },
]
