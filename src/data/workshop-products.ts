import type { Product } from './product-types'

export const workshopProducts: readonly Product[] = [
  {
    id: 'hydraulic-garage-jack',
    previousIds: ['t830022-hydraulic-garage-jack', 't83502-hydraulic-garage-jack'],
    name: 'Hydraulic Garage Jacks',
    category: 'Lifting Equipment',
    specification: 'Three models with different lift ranges',
    description: 'Wheeled hydraulic jacks for raising vehicles during wheel changes or servicing. Dust shields and seals help keep dirt out of the pump. Compare the lift ranges below to check clearance and reach.',
    variants: [
      {
        model: 'T830025',
        specifications: {
          Capacity: '3 ton',
          'Lift range': '130–465 mm',
          'Product dimensions': '572 × 328 × 175 mm',
          Weight: '27.4 kg net / 28.9 kg gross',
          Option: 'Foot-operated attachment',
        },
      },
      {
        model: 'T830022',
        specifications: {
          Capacity: '3 ton',
          'Lift range': '140–500 mm',
          'Product dimensions': '660 × 342 × 180 mm',
          Weight: '35 kg net / 36.3 kg gross',
        },
      },
      {
        model: 'T83502',
        specifications: {
          'Lift range': '145–500 mm',
          'Product dimensions': '685 × 346 × 180 mm',
          Weight: '36 kg net / 37.3 kg gross',
        },
      },
    ],
    image: {
      path: 'images/products/t830022-hydraulic-garage-jack.jpg',
      alt: 'Red T830022 wheeled hydraulic garage jack',
      representative: true,
    },
    additionalImages: [
      {
        path: 'images/catalogue/garage-jacks.jpg',
        alt: 'Hydraulic garage jack range sheet showing the T830025, T830022 and T83502',
        catalogueSheet: true,
      },
    ],
  },
  {
    id: 'chain-block',
    name: 'Manual Chain Pulley Blocks',
    category: 'Lifting Equipment',
    specification: '0.5 to 10 ton',
    description: 'Lift and lower heavy parts or equipment by pulling a chain by hand. The range spans 0.5 to 10 ton with a 2.5 m or 3 m lift, and the photo shows the 2-ton TRC9020.',
    variants: [
      {
        model: 'TRC9005',
        specifications: {
          Designation: 'HS0.5', Capacity: '0.5 ton', 'Lift height': '2.5 m',
          Headroom: '240 mm', 'Chain pull at full load': '260 N', 'Load chains': '1',
          Weight: '8.7 kg net / 8.9 kg gross', 'Package dimensions': '250 × 180 × 140 mm',
        },
      },
      {
        model: 'TRC9010',
        specifications: {
          Designation: 'HS1', Capacity: '1 ton', 'Lift height': '2.5 m',
          Headroom: '300 mm', 'Chain pull at full load': '330 N', 'Load chains': '1',
          Weight: '9.1 kg net / 9.3 kg gross', 'Package dimensions': '250 × 180 × 140 mm',
        },
      },
      {
        model: 'TRC9015',
        specifications: {
          Designation: 'HS1.5', Capacity: '1.5 ton', 'Lift height': '2.5 m',
          Headroom: '360 mm', 'Chain pull at full load': '370 N', 'Load chains': '1',
          Weight: '15.1 kg net / 15.5 kg gross', 'Package dimensions': '300 × 220 × 160 mm',
        },
      },
      {
        model: 'TRC9020',
        specifications: {
          Designation: 'HS2', Capacity: '2 ton', 'Lift height': '2.5 m',
          Headroom: '380 mm', 'Chain pull at full load': '330 N', 'Load chains': '2',
          Weight: '12.3 kg net / 12.6 kg gross', 'Package dimensions': '280 × 190 × 140 mm',
        },
      },
      {
        model: 'TRC9030',
        specifications: {
          Designation: 'HS3', Capacity: '3 ton', 'Lift height': '3 m',
          Headroom: '470 mm', 'Chain pull at full load': '390 N', 'Load chains': '2',
          Weight: '21.5 kg net / 22 kg gross', 'Package dimensions': '310 × 220 × 160 mm',
        },
      },
      {
        model: 'TRC9050',
        specifications: {
          Designation: 'HS5', Capacity: '5 ton', 'Lift height': '3 m',
          Headroom: '600 mm', 'Chain pull at full load': '420 N', 'Load chains': '2',
          Weight: '35 kg net / 35.5 kg gross', 'Package dimensions': '390 × 270 × 200 mm',
        },
      },
      {
        model: 'TRC9100',
        specifications: {
          Designation: 'HS10', Capacity: '10 ton', 'Lift height': '3 m',
          Headroom: '730 mm', 'Chain pull at full load': '450 N', 'Load chains': '4',
          Weight: '65 kg net / 70 kg gross', 'Package dimensions': '580 × 430 × 250 mm',
        },
      },
    ],
    image: {
      path: 'images/products/trc9020-chain-block.jpg',
      alt: 'Red TRC9020 manual chain pulley block',
      representative: true,
    },
    additionalImages: [
      {
        path: 'images/catalogue/chain-blocks.jpg',
        alt: 'Manual chain block range sheet with model specifications from 0.5 to 10 ton',
        catalogueSheet: true,
      },
    ],
  },
  {
    id: 'double-locking-jack-stand',
    name: 'Big Red Double-Locking Jack Stands',
    brand: 'Big Red',
    category: 'Lifting Equipment',
    specification: '2, 3, 6 and 12 ton',
    description: 'Ratchet-adjustable stands used in pairs to support one end of a raised vehicle during servicing.',
    variants: [
      { model: 'T42002C', specifications: { 'Rated capacity': '2 ton', 'Height range': '275–420 mm' } },
      { model: 'T43002C', specifications: { 'Rated capacity': '3 ton', 'Height range': '285–425 mm' } },
      { model: 'T46002C', specifications: { 'Rated capacity': '6 ton', 'Height range': '393–593 mm' } },
      { model: 'T412002C', specifications: { 'Rated capacity': '12 ton', 'Height range': '465–715 mm' } },
    ],
    image: {
      path: 'images/catalogue/jack-stands.jpg',
      alt: 'Big Red double-locking jack stand sheet with four models in the specifications table',
      catalogueSheet: true,
    },
  },
  {
    id: 'transmission-jacks',
    previousIds: ['tel06011-transmission-jack', 'tel08011-transmission-jack', 'tel15011-transmission-jack'],
    name: 'Upright Transmission Jacks',
    category: 'Lifting Equipment',
    specification: '0.6, 0.8 and 1.5 ton',
    description: 'Wheeled hydraulic jacks for supporting and positioning transmissions during removal and installation.',
    variants: [
      {
        model: 'TEL06011',
        specifications: {
          Capacity: '0.6 ton', 'Height range': '1,135–1,975 mm',
          Weight: '34 kg net / 37 kg gross', 'Package dimensions': '1,145 × 340 × 250 mm',
        },
      },
      {
        model: 'TEL08011',
        specifications: {
          Capacity: '0.8 ton', 'Height range': '845–1,840 mm',
          Weight: '46 kg net / 49 kg gross', 'Package dimensions': '875 × 390 × 260 mm',
        },
      },
      {
        model: 'TEL15011',
        specifications: {
          Capacity: '1.5 ton', 'Height range': '1,130–1,915 mm',
          Weight: '55.5 kg net / 59 kg gross', 'Package dimensions': '1,175 × 320 × 260 mm',
        },
      },
    ],
    image: {
      path: 'images/products/tel06011-transmission-jack.jpg',
      alt: 'Red TEL06011 transmission jack on a wheeled base',
      representative: true,
    },
    additionalImages: [
      {
        path: 'images/catalogue/transmission-jacks.jpg',
        alt: 'Transmission jack range sheet showing the TEL06011, TEL08011 and TEL15011',
        catalogueSheet: true,
      },
    ],
  },
  {
    id: 'engine-cranes',
    name: 'Hydraulic Engine Cranes',
    category: 'Lifting Equipment',
    specification: '1 and 2 ton · foldable GS models',
    description: 'Wheeled cranes for lifting engines out of vehicles and lowering them into place during installation. The 1-ton models are T31002CX (75–1,950 mm) and foldable T31002CX-GS (160–2,040 mm), and the 2-ton models are T32002CX (25–2,140 mm) and foldable T32002CX-GS (25–2,240 mm).',
    variants: [
      { model: 'T31002CX', specifications: { Capacity: '1 ton', 'Lifting range': '75–1,950 mm' } },
      {
        model: 'T31002CX-GS',
        specifications: { Capacity: '1 ton', 'Lifting range': '160–2,040 mm', Design: 'Foldable' },
      },
      { model: 'T32002CX', specifications: { Capacity: '2 ton', 'Lifting range': '25–2,140 mm' } },
      {
        model: 'T32002CX-GS',
        specifications: { Capacity: '2 ton', 'Lifting range': '25–2,240 mm', Design: 'Foldable' },
      },
    ],
    image: {
      path: 'images/catalogue/engine-cranes.jpg',
      alt: 'Engine crane catalogue sheet showing four red hydraulic cranes, including the foldable GS models',
      catalogueSheet: true,
    },
  },
  {
    id: 'motorcycle-support-stand',
    previousIds: ['trf45502-motorcycle-support-stand'],
    name: 'Front and Rear Motorcycle Support Stands',
    category: 'Lifting Equipment',
    specification: '100 kg per model',
    description: 'Raise and support the front or rear of a motorcycle for cleaning or maintenance. Both models are rated for 100 kg, with an adjustment range of 210 to 290 mm for the front TRF45501 and 270 to 365 mm for the rear TRF45502.',
    variants: [
      {
        model: 'TRF45501',
        specifications: {
          Position: 'Front', Capacity: '100 kg', 'Adjustment range': '210–290 mm',
          'Wheel size and material': '61.5 mm / polypropylene (PP)',
          Weight: '2.8 kg net / 2.9 kg gross', 'Package dimensions': '800 × 480 × 400 mm',
        },
      },
      {
        model: 'TRF45502',
        specifications: {
          Position: 'Rear', Capacity: '100 kg', 'Adjustment range': '270–365 mm',
          'Wheel size and material': '77.5 mm / polypropylene (PP)',
          Weight: '4.85 kg net / 4.9 kg gross', 'Package dimensions': '880 × 570 × 430 mm',
        },
      },
    ],
    image: {
      path: 'images/catalogue/motorcycle-stands.jpg',
      alt: 'Catalogue sheet showing the TRF45501 front and TRF45502 rear motorcycle stands',
      catalogueSheet: true,
    },
  },
  {
    id: 't10104-scissor-jack',
    name: 'T10104 Scissor Jack',
    model: 'T10104',
    category: 'Lifting Equipment',
    specification: '1 ton',
    description: 'Hand-cranked scissor jack for raising one corner of a vehicle during a wheel change.',
    specifications: { 'Rated capacity': '1 ton', 'Height range': '81–328 mm' },
    image: {
      path: 'images/products/t10104-scissor-jack.jpg',
      alt: 'Red T10104 scissor jack with a manual crank',
    },
  },
  {
    id: 'trwd0600-booster-cables',
    name: 'TRWD0600 Battery Booster Cables',
    model: 'TRWD0600',
    category: 'Battery Accessories',
    specification: '3 m · 600 A cable rating',
    description: 'Helps jump-start a vehicle with a weak battery by supplying power from another battery.',
    specifications: {
      'Cable rating': '600 A',
      Length: '3 m',
      'Outside diameter': '11 mm',
      'Cable marking': '0.3 × 130 × OD 11 mm',
    },
    image: {
      path: 'images/products/trwd0600-booster-cables.jpg',
      alt: 'Red and black battery booster cables with clamp ends',
    },
  },
  {
    id: 'ty10003-shop-press',
    name: 'Big Red Hydraulic Shop Presses',
    brand: 'Big Red',
    category: 'Workshop Equipment',
    specification: '10 and 12 ton',
    description: 'Steel-frame hydraulic presses for fitting and removing bearings, bushings and U-joints. Both models have a 175 mm stroke and a 0–340 mm working range.',
    variants: [
      {
        model: 'TY10003',
        specifications: {
          Capacity: '10 ton', Stroke: '175 mm', 'Working range': '0–340 mm',
          Weight: '46.5 kg net / 48 kg gross', 'Package dimensions': '775 × 550 × 180 mm',
        },
      },
      {
        model: 'TY12001',
        specifications: {
          Capacity: '12 ton', Stroke: '175 mm', 'Working range': '0–340 mm',
          Weight: '56 kg net / 58 kg gross', 'Package dimensions': '795 × 420 × 180 mm',
        },
      },
    ],
    image: {
      path: 'images/products/ty10003-shop-press.jpg',
      alt: 'Red Big Red TY10003 hydraulic shop press with a pressure gauge',
      representative: true,
    },
    additionalImages: [
      {
        path: 'images/catalogue/shop-presses.jpg',
        alt: 'Big Red hydraulic shop press sheet with TY10003 and TY12001 specifications',
        catalogueSheet: true,
      },
    ],
  },
  {
    id: 'plastic-car-creepers',
    previousIds: ['trh6802-2-plastic-car-creeper'],
    name: 'Big Red Plastic Car Creepers',
    brand: 'Big Red',
    category: 'Workshop Equipment',
    specification: '36 and 40 in',
    description: 'Wheeled boards with padded headrests that let you lie down and roll under a vehicle for inspection or repairs. The black TRH6803 is 36 inches long and the red TRH6802-2 is 40 inches long.',
    variants: [
      { model: 'TRH6803', specifications: { Length: '36 in', Colour: 'Black' } },
      { model: 'TRH6802-2', specifications: { Length: '40 in', Colour: 'Red' } },
    ],
    image: {
      path: 'images/catalogue/creepers.jpg',
      alt: 'Big Red sheet showing the black TRH6803 and red TRH6802-2 plastic car creepers',
      catalogueSheet: true,
    },
  },
  {
    id: 'tryd-inverter-welders',
    previousIds: [
      'tryd-mma140-welder', 'tryd-mma-inverter-welders', 'tryd-mma180-welder',
      'tryd-mig175-welder', 'tryd-mig-mag-welders',
    ],
    name: 'Big Red MMA and MIG/MAG Inverter Welders',
    brand: 'Big Red',
    category: 'Welding Equipment',
    specification: 'Single phase · 220 V',
    description: 'Join metal pieces together for repairs or fabrication. The TRYD-MMA140, TRYD-MMA160 and TRYD-MMA180 are MMA stick welders, while the TRYD-MIG175 and TRYD-MIG205 support MIG/MAG and MMA welding.',
    specifications: {
      'Mains supply': '220 V / 50–60 Hz',
      'Input-voltage tolerance': '220 V ±15%',
      'No-load voltage': '65 ±5 V',
    },
    variants: [
      { model: 'TRYD-MMA140', specifications: { Process: 'MMA', Weight: '4.4 kg net / 5.4 kg gross' } },
      { model: 'TRYD-MMA160', specifications: { Process: 'MMA', Weight: '4.6 kg net / 5.6 kg gross' } },
      { model: 'TRYD-MMA180', specifications: { Process: 'MMA', Weight: '4.8 kg net / 5.8 kg gross' } },
      { model: 'TRYD-MIG175', specifications: { Process: 'MIG/MAG and MMA', Weight: '10 kg net / 11 kg gross' } },
      { model: 'TRYD-MIG205', specifications: { Process: 'MIG/MAG and MMA', Weight: '10 kg net / 11 kg gross' } },
    ],
    image: {
      path: 'images/catalogue/big-red-welders.jpg',
      alt: 'Big Red welder sheet with three MMA inverter models above two MIG/MAG models',
      catalogueSheet: true,
    },
  },
  {
    id: 'manual-grease-guns',
    previousIds: ['trsx467-grease-gun', 'trsx488n-grease-gun', 'trsx479-grease-gun', 'trsx460-grease-gun', 'trsx220-grease-gun'],
    name: 'Manual Grease Guns',
    category: 'Lubrication Equipment',
    specification: 'Lever, pistol-grip and mini designs',
    description: 'Pump grease into fittings to lubricate moving parts on vehicles and machinery. The range includes 400 cc lever and pistol-grip models, a dual-piston lever design and the 120 cc TRSX220 mini pistol-grip model.',
    variants: [
      {
        model: 'TRSX467',
        specifications: {
          Handle: 'Lever', Capacity: '400 cc', 'Maximum working pressure': '1,000 psi',
          'Burst pressure': '2,000 psi', 'Minimum delivery': '0.5 oz per 40 strokes',
        },
      },
      {
        model: 'TRSX488N',
        specifications: {
          Handle: 'Extendable pistol grip', Capacity: '400 cc', 'Maximum working pressure': '3,600 psi',
          'Burst pressure': '8,000 psi', 'Minimum delivery': '0.8 oz per 40 strokes',
        },
      },
      {
        model: 'TRSX460',
        specifications: {
          Handle: 'Lever', Capacity: '400 cc', 'Maximum working pressure': '4,500 psi',
          'Burst pressure': '10,000 psi', 'Minimum delivery': '1 oz per 40 strokes',
        },
      },
      {
        model: 'TRSX478',
        specifications: {
          Handle: 'Lever', Capacity: '400 cc', 'Maximum working pressure': '3,600 psi',
          'Burst pressure': '6,000 psi', 'Minimum delivery': '3 oz per 40 strokes',
        },
      },
      {
        model: 'TRSX220',
        specifications: {
          Handle: 'Mini pistol grip', Capacity: '120 cc', 'Maximum working pressure': '2,900 psi',
          'Burst pressure': '4,000 psi', 'Minimum delivery': '0.5 oz per 40 strokes',
        },
      },
    ],
    features: [
      'TRSX467 has a selector for volume or pressure and an air vent.',
      'TRSX488N has an extendable handle for one- or two-handed operation.',
      'TRSX220 has a two-direction outlet.',
    ],
    image: {
      path: 'images/catalogue/grease-guns.jpg',
      alt: 'Manual grease gun range sheet with lever and pistol-grip designs',
      catalogueSheet: true,
    },
  },
]
