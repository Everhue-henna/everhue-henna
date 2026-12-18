// ============================================================
//  EDIT THIS FILE to change stall details, prices and text.
// ============================================================

export const STALL = {
  name: 'EverHues Henna',
  tagline: 'Every hue tells a story',
  event: 'Charity Fest 2026',
  org: 'Icanio Technologies',
  // TODO: fill these in (leave '' to hide a line)
  date: 'Charity Fest 2026',
  venue: 'Icanio Technologies campus',
  timing: '',
  phone: '',          // e.g. '+91 98765 43210'
  instagram: '',      // e.g. 'everhues.henna'
  payment: 'Cash & UPI accepted',
};

// Each section's images are picked up automatically from
//   src/assets/gallery/<folder>/
// (run `npm run images` after dropping photos in raw-images/<folder>/)
export const SECTIONS = [
  {
    slug: 'finger',
    folder: 'finger',
    title: 'Finger Designs',
    short: 'Dainty finger art',
    price: '₹39',
    priceNote: 'per hand',
    prices: [
      { label: 'One hand', amount: '₹39' },
      { label: 'Both hands', amount: '₹79' },
    ],
    blurb:
      'Delicate vines, dots and rings that hug your fingers. Quick to apply, beautiful to show off — perfect if you are short on time.',
    mascots: ['hand', 'marigold'],
    color: '#c2552b',
  },
  {
    slug: 'tattoo',
    folder: 'tattoo',
    title: 'Tattoo & Minimal',
    short: 'Tattoos & minimalistic art',
    price: '₹49',
    priceNote: 'per design',
    prices: [{ label: 'Tattoo or minimal design', amount: '₹49' }],
    blurb:
      'Wear your favourite hero symbol as a healthy, temporary tattoo in 100% natural henna. Prefer something small and neat? Pick a minimalistic design, or get name and letter tattoos. Got your own idea? Bring it and we will customise it for you.',
    callout: { pre: 'Hi guys! Special for the', big: 'Marvel', post: 'fans 🦸' },
    highlights: ['Superhero symbols', 'Minimalistic', 'Names & letters'],
    mascots: ['hero', 'cone'],
    color: '#5b3fa0',
  },
  {
    slug: 'simple',
    folder: 'simple-75',
    title: 'Simple Designs',
    short: 'Light & lovely',
    price: '₹75',
    priceNote: 'per design',
    prices: [{ label: 'Simple design', amount: '₹75' }],
    blurb: 'Clean, simple patterns that look lovely and dry quickly. A great first henna.',
    mascots: ['elephant', 'hand'],
    color: '#2f7d6d',
  },
  {
    slug: 'elegant',
    folder: 'elegant-99',
    title: 'Little Elegant',
    short: 'A touch of grace',
    price: '₹99',
    priceNote: 'per design',
    prices: [{ label: 'Little elegant design', amount: '₹99' }],
    blurb: 'A step up — finer details and graceful flowing lines for a little extra elegance.',
    mascots: ['peacock', 'marigold'],
    color: '#1f6f8b',
  },
  {
    slug: 'graceful',
    folder: 'design-119',
    title: 'Graceful',
    short: 'More detail, more charm',
    price: '₹119',
    priceNote: 'per design',
    prices: [{ label: 'Graceful design', amount: '₹119' }],
    blurb: 'Richer patterns with more coverage and detail — designs, cartoons or images.',
    mascots: ['cone', 'elephant'],
    color: '#8a5a12',
  },
  {
    slug: 'rich',
    folder: 'design-149',
    title: 'Rich',
    short: 'Bold & beautiful',
    price: '₹149',
    priceNote: 'per design',
    prices: [{ label: 'Rich design', amount: '₹149' }],
    blurb: 'Bold, detailed henna that really stands out at the fest.',
    mascots: ['peacock', 'hand'],
    color: '#9b2f4f',
  },
  {
    slug: 'royal',
    folder: 'design-199',
    title: 'Royal',
    short: 'Our most detailed regular design',
    price: '₹199',
    priceNote: 'per design',
    prices: [{ label: 'Royal design', amount: '₹199' }],
    blurb: 'Our fullest regular design — intricate, rich and festive. Sit back, relax and let the art bloom.',
    mascots: ['elephant', 'marigold'],
    color: '#6b3a8a',
  },
  {
    slug: 'bridal',
    folder: 'bridal',
    title: 'Bridal Design',
    short: 'For the bride-to-be',
    price: '₹3499',
    priceNote: 'bridal',
    prices: [{ label: 'Bridal mehandi', amount: '₹3499' }],
    blurb:
      'Intricate, traditional bridal mehandi for your big day. Talk to us at the stall to plan your bridal look.',
    mascots: ['peacock', 'cone'],
    color: '#7a2e1d',
  },
  {
    slug: 'custom',
    folder: 'custom',
    title: 'Customisation',
    short: 'Your idea, our cone',
    price: 'As per design',
    priceNote: 'based on your idea',
    prices: [{ label: 'Custom work', amount: 'Priced by design' }],
    blurb:
      'Have a picture, a name or a little idea in mind? Show us and we will turn it into henna just for you. The price depends on the size and detail of your design.',
    mascots: ['hero', 'hand'],
    color: '#b8861b',
  },
];
