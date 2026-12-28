export const IMAGES = {
  hero: '/src/assets/images/hero_roast_ritual_1798467591249.jpg',
  roasting: '/src/assets/images/craft_roasting_beans_1798467590003.jpg',
  latte: '/src/assets/images/coffee_latte_studio_1798467592183.jpg',
  espresso: '/src/assets/images/coffee_espresso_studio_1798467591228.jpg',
  nonCoffee: '/src/assets/images/noncoffee_drinks_studio_1798467592137.jpg',
  dessert: '/src/assets/images/dessert_pastry_studio_1798467591909.jpg',
};

export const MENU_CATEGORIES = ['All', 'Coffee Hot', 'Non Coffee', 'Dessert'];

export const SIZE_OPTIONS = [
  { id: 'regular', label: 'Regular', volume: '240 ml', priceDelta: 0 },
  { id: 'medium', label: 'Medium', volume: '340 ml', priceDelta: 30 },
  { id: 'large', label: 'Large', volume: '440 ml', priceDelta: 60 },
];

export const MILK_OPTIONS = [
  { id: 'whole', label: 'Whole Milk', note: 'Creamy farm-fresh dairy', priceDelta: 0 },
  { id: 'oat', label: 'Oat Milk', note: 'Velvety plant-based pour', priceDelta: 40 },
  { id: 'almond', label: 'Almond Milk', note: 'Light nutty sweetness', priceDelta: 40 },
  { id: 'soy', label: 'Soy Milk', note: 'Balanced dairy-free body', priceDelta: 30 },
];

export const EXTRA_ADDON = {
  id: 'extra-boost',
  label: 'Extra Espresso Shot / Whipped Cream',
  note: 'Single-origin ristretto shot or hand-whipped vanilla cream',
  priceDelta: 50,
};

export const MENU_ITEMS = [
  // Coffee Hot (5)
  {
    id: 'americano',
    name: 'Americano',
    category: 'Coffee Hot',
    price: 160,
    shortDescription: 'Double ristretto lengthened with hot filtered water for a crisp, cocoa-toned cup.',
    description:
      'Pulled from our house Chikmagalur medium-dark roast and poured gently over 92°C filtered water to preserve golden crema and roasted hazelnut aromatics.',
    image: IMAGES.espresso,
    imageClass: 'object-[76%_54%] scale-[1.55] origin-[76%_54%]',
    notes: 'Roasted hazelnut · Dark cocoa · Clean finish',
    prepTime: '3 min',
    featured: false,
    isDrink: true,
    hasMilkOption: true,
  },
  {
    id: 'espresso',
    name: 'Espresso',
    category: 'Coffee Hot',
    price: 140,
    shortDescription: 'Concentrated single-origin shot with syrupy body and lingering toasted caramel.',
    description:
      'Extracted under 9 bars of pressure from freshly ground Arabica beans sourced in Bababudangiri. Expect bright citrus upfront melting into bittersweet chocolate.',
    image: IMAGES.espresso,
    imageClass: 'object-[30%_60%] scale-[1.65] origin-[30%_60%]',
    notes: 'Toasted caramel · Orange peel · Velvet crema',
    prepTime: '2 min',
    featured: false,
    isDrink: true,
    hasMilkOption: true,
  },
  {
    id: 'double-espresso',
    name: 'Double Espresso',
    category: 'Coffee Hot',
    price: 180,
    shortDescription: 'Full-bodied twin shot engineered for bold aroma and balanced sweetness.',
    description:
      'Eighteen grams of finely dialed house blend yielding a rich 38-gram extraction. Complex dark fruit notes anchored by roasted almond and molasses.',
    image: IMAGES.espresso,
    imageClass: 'object-[50%_58%] scale-[1.08] origin-center',
    notes: 'Molasses · Roasted almond · Dense crema',
    prepTime: '2 min',
    featured: false,
    isDrink: true,
    hasMilkOption: true,
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    category: 'Coffee Hot',
    price: 210,
    shortDescription: 'Equal thirds espresso, steamed milk, and airy microfoam finished with rosetta art.',
    description:
      'Our signature morning ritual. Velvety steamed milk complements our chocolate-forward espresso, creating natural sweetness without requiring added sugar.',
    image: IMAGES.latte,
    imageClass: 'object-center scale-100',
    notes: 'Sweet cream · Milk chocolate · Silky foam',
    prepTime: '4 min',
    featured: true,
    isDrink: true,
    hasMilkOption: true,
  },
  {
    id: 'latte',
    name: 'Latte',
    category: 'Coffee Hot',
    price: 230,
    shortDescription: 'Smooth double espresso folded into generously steamed microfoam milk.',
    description:
      'Designed for slow mornings. Silky textured milk softens the acidity of our Coorg single-origin roast into a comforting cup rich with biscuit and vanilla warmth.',
    image: IMAGES.latte,
    imageClass: 'object-[50%_42%] scale-[1.28] origin-[50%_42%]',
    notes: 'Warm biscuit · Vanilla · Smooth body',
    prepTime: '4 min',
    featured: false,
    isDrink: true,
    hasMilkOption: true,
  },

  // Non Coffee (5)
  {
    id: 'hot-chocolate',
    name: 'Hot Chocolate',
    category: 'Non Coffee',
    price: 220,
    shortDescription: 'Melted Idukki dark couverture whisked with steamed milk and dusted cocoa.',
    description:
      'Crafted from real 64% single-origin Kerala chocolate melted slowly into silky milk and topped with fine Dutch cocoa shavings for deep, velvety richness.',
    image: IMAGES.nonCoffee,
    imageClass: 'object-[22%_70%] scale-[2.05] origin-[22%_70%]',
    notes: '64% dark cacao · Sea salt hint · Thick pour',
    prepTime: '4 min',
    featured: true,
    isDrink: true,
    hasMilkOption: true,
  },
  {
    id: 'milkshake',
    name: 'Milkshake',
    category: 'Non Coffee',
    price: 250,
    shortDescription: 'House-spun classic thickshake blended with artisanal gelato and chilled milk.',
    description:
      'Whipped to order with slow-churned cream base and a delicate caramelized malt finish. Served ice-cold in tall fluted glassware.',
    image: IMAGES.nonCoffee,
    imageClass: 'object-[52%_54%] scale-[1.65] origin-[52%_54%]',
    notes: 'Chilled cream · Caramelized malt · Thick sip',
    prepTime: '4 min',
    featured: false,
    isDrink: true,
    hasMilkOption: true,
  },
  {
    id: 'smoothie',
    name: 'Smoothie',
    category: 'Non Coffee',
    price: 260,
    shortDescription: 'Orchard fruit blended smooth with cultured yogurt and raw wildflower honey.',
    description:
      'Bright, refreshing, and naturally sweetened. Blended with seasonal banana, citrus zest, and thick hung curd for a cool afternoon lift.',
    image: IMAGES.nonCoffee,
    imageClass: 'object-[66%_52%] scale-[1.45] origin-[66%_52%]',
    notes: 'Orchard citrus · Cultured yogurt · Honeyed',
    prepTime: '4 min',
    featured: false,
    isDrink: true,
    hasMilkOption: true,
  },
  {
    id: 'lemonade',
    name: 'Lemonade',
    category: 'Non Coffee',
    price: 160,
    shortDescription: 'Hand-pressed gondhoraj lemon over crushed ice with fresh garden mint leaves.',
    description:
      'A crisp palate cleanser built from freshly squeezed lemons, fragrant mint sprigs, raw cane syrup, and gently sparkling chilled water.',
    image: IMAGES.nonCoffee,
    imageClass: 'object-[79%_50%] scale-[1.85] origin-[79%_50%]',
    notes: 'Fresh lemon · Garden mint · Crisp sparkle',
    prepTime: '2 min',
    featured: false,
    isDrink: true,
    hasMilkOption: false,
  },
  {
    id: 'vanilla-milkshake',
    name: 'Vanilla Milkshake',
    category: 'Non Coffee',
    price: 240,
    shortDescription: 'Madagascar vanilla bean gelato spun thick and topped with whipped cream.',
    description:
      'Speckled with real vanilla pods for aromatic floral depth, blended cold with velvety milk and finished with a cloud of unsweetened cream.',
    image: IMAGES.nonCoffee,
    imageClass: 'object-[53%_45%] scale-[1.85] origin-[53%_45%]',
    notes: 'Vanilla bean · Sweet cream · Silky chill',
    prepTime: '4 min',
    featured: false,
    isDrink: true,
    hasMilkOption: true,
  },

  // Dessert (5)
  {
    id: 'donut',
    name: 'Donut',
    category: 'Dessert',
    price: 150,
    shortDescription: 'Brioche ring fried golden every morning and dipped in vanilla bean glaze.',
    description:
      'Feather-light sourdough-leavened brioche dough rested overnight, finished with a crackly translucent glaze perfumed with fresh vanilla extract.',
    image: IMAGES.dessert,
    imageClass: 'object-[74%_49%] scale-[1.85] origin-[74%_49%]',
    notes: 'Sourdough brioche · Vanilla glaze · Airy crumb',
    prepTime: 'Ready',
    featured: false,
    isDrink: false,
    hasMilkOption: false,
  },
  {
    id: 'cookie',
    name: 'Cookie',
    category: 'Dessert',
    price: 140,
    shortDescription: 'Brown-butter sea salt cookie loaded with molten dark chocolate chunks.',
    description:
      'Crisp caramelized edges giving way to a soft, chewy center studded with 70% dark couverture pools and a whisper of flaky Maldon sea salt.',
    image: IMAGES.dessert,
    imageClass: 'object-[52%_68%] scale-[2.05] origin-[52%_68%]',
    notes: 'Brown butter · Dark chunks · Flaky salt',
    prepTime: 'Ready',
    featured: false,
    isDrink: false,
    hasMilkOption: false,
  },
  {
    id: 'cupcake',
    name: 'Cupcake',
    category: 'Dessert',
    price: 170,
    shortDescription: 'Moist espresso-vanilla sponge crowned with silky mascarpone buttercream.',
    description:
      'Baked fresh in small trays each morning using cultured butter, balanced sweetness, and a light dusting of cocoa powder to pair alongside black coffee.',
    image: IMAGES.dessert,
    imageClass: 'object-[50%_52%] scale-[1.1] origin-center',
    notes: 'Mascarpone swirl · Soft sponge · Light cocoa',
    prepTime: 'Ready',
    featured: false,
    isDrink: false,
    hasMilkOption: false,
  },
  {
    id: 'lemon-pie',
    name: 'Lemon Pie',
    category: 'Dessert',
    price: 220,
    shortDescription: 'Tangy slow-cooked lemon curd nestled inside a crisp toasted almond crust.',
    description:
      'Bright citrus acidity cuts cleanly through buttery shortcrust pastry, finished with delicately piped toasted meringue for contrast.',
    image: IMAGES.dessert,
    imageClass: 'object-[42%_60%] scale-[1.25] origin-[42%_60%]',
    notes: 'Citrus curd · Almond crust · Balanced tartness',
    prepTime: 'Ready',
    featured: false,
    isDrink: false,
    hasMilkOption: false,
  },
  {
    id: 'croissant',
    name: 'Croissant',
    category: 'Dessert',
    price: 190,
    shortDescription: '27-layer laminated pastry baked golden with Normandy-style cultured butter.',
    description:
      'Cold-fermented for 48 hours so every honeycomb layer shatters delicately at first bite. Served gently warmed on request.',
    image: IMAGES.dessert,
    imageClass: 'object-[26%_45%] scale-[1.85] origin-[26%_45%]',
    notes: 'Cultured butter · Honeycomb crumb · Flaky',
    prepTime: 'Ready',
    featured: true,
    isDrink: false,
    hasMilkOption: false,
  },
];

export const LOCATIONS = [
  {
    id: 'pune',
    city: 'Pune',
    neighborhood: 'Koregaon Park — Flagship Roastery',
    address: 'Lane 6, North Main Road, Koregaon Park, Pune 411001',
    hours: 'Mon – Sun · 7:30 AM – 10:30 PM',
    phone: '+91 20 4851 2290',
    email: 'pune@roastandritual.in',
    seats: '48 seats · Courtyard & Roastery Bar',
    amenities: ['Roastery Bar', 'High-Speed Wi-Fi', 'Outdoor Seating', 'Power Outlets'],
    description:
      'Our sunlit flagship house featuring our 12 kg cast-iron drum roaster, tasting bar, and quiet shaded courtyard lined with olive planters.',
    image: IMAGES.hero,
  },
  {
    id: 'mumbai',
    city: 'Mumbai',
    neighborhood: 'Bandra West — Pali Hill',
    address: '14th Road, Off Pali Naka, Bandra West, Mumbai 400050',
    hours: 'Mon – Sun · 8:00 AM – 11:00 PM',
    phone: '+91 22 4963 7810',
    email: 'mumbai@roastandritual.in',
    seats: '34 seats · Espresso Counter & Study Nook',
    amenities: ['Pour-Over Bar', 'High-Speed Wi-Fi', 'Pet Friendly', 'Bakery Counter'],
    description:
      'An intimate travertine-and-oak corner cafe designed for morning espresso walks, long afternoon reads, and freshly laminated croissants.',
    image: IMAGES.roasting,
  },
  {
    id: 'bengaluru',
    city: 'Bengaluru',
    neighborhood: 'Indiranagar — 12th Main',
    address: '718, 12th Main Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038',
    hours: 'Mon – Sun · 7:00 AM – 10:30 PM',
    phone: '+91 80 4126 5540',
    email: 'bengaluru@roastandritual.in',
    seats: '56 seats · Work Tables & Brew Lab',
    amenities: ['Brew Lab', 'High-Speed Wi-Fi', 'Quiet Work Zone', 'Parking Available'],
    description:
      'Our spacious southern hub celebrating Chikmagalur and Coorg micro-lots, complete with dedicated acoustic work tables and weekend cupping sessions.',
    image: IMAGES.latte,
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Ananya Kulkarni',
    role: 'Architect',
    city: 'Pune',
    quote:
      'The Koregaon Park roastery has become my morning constant. Their cappuccino has genuine natural sweetness, and the croissant arrives warm with crisp layers every single time.',
  },
  {
    id: 't2',
    name: 'Rohan Deshmukh',
    role: 'Product Designer',
    city: 'Mumbai',
    quote:
      'Rare to find a cafe where the hot chocolate rivals the espresso. Calm lighting, reliable Wi-Fi, and staff who actually remember how you take your double shot.',
  },
  {
    id: 't3',
    name: 'Meera Nair',
    role: 'Food Writer',
    city: 'Bengaluru',
    quote:
      'Roast & Ritual treats Indian estates with remarkable precision. The oat milk latte is balanced without overpowering the nutty Chikmagalur roast notes.',
  },
];

export const CRAFT_PILLARS = [
  {
    number: '01',
    title: 'Direct Estate Sourcing',
    description:
      'We partner directly with family-run shade-grown farms across Chikmagalur, Coorg, and Bababudangiri, paying above fair-trade premiums for ripe hand-picked cherries.',
  },
  {
    number: '02',
    title: 'Small-Batch Roasting',
    description:
      'Every Monday and Thursday our roasters profile 12 kg batches to highlight natural cocoa, toasted nut, and stone-fruit notes—never scorched, never rushed.',
  },
  {
    number: '03',
    title: 'Fresh Daily Bakehouse',
    description:
      'Our pastry team laminates dough over 48 hours and bakes in staggered morning trays so every croissant, cookie, and lemon pie pairs effortlessly with your cup.',
  },
];

export const GALLERY_IMAGES = [
  {
    src: IMAGES.hero,
    alt: 'Roast & Ritual sunlit coffee bar and pour-over counter',
    caption: 'Flagship Travertine Counter — Koregaon Park',
  },
  {
    src: IMAGES.roasting,
    alt: 'Freshly roasted single-origin coffee beans cooling in steel drum',
    caption: 'Small-Batch Cooling Tray — Monday Roast',
  },
  {
    src: IMAGES.latte,
    alt: 'Velvety cappuccino served in speckled handmade ceramic cup',
    caption: 'Handcrafted Microfoam & Stoneware',
  },
  {
    src: IMAGES.dessert,
    alt: 'Golden butter croissant, dark chocolate cookie, and glazed donut',
    caption: 'Morning Bakehouse Table — Baked at 6:30 AM',
  },
];

export const PICKUP_SLOTS = [
  'ASAP (10–15 mins)',
  'In 30 minutes',
  'In 45 minutes',
  'In 1 hour',
  'Today, 5:00 PM',
  'Today, 6:30 PM',
];

export const FAQS = [
  {
    id: 'f1',
    question: 'Do you offer plant-based milk alternatives?',
    answer:
      'Yes. Every hot coffee and select non-coffee drinks can be customized with Oat Milk (+₹40), Almond Milk (+₹40), or Soy Milk (+₹30) directly on the product details page.',
  },
  {
    id: 'f2',
    question: 'Where do you source your coffee beans?',
    answer:
      'All our espresso and pour-over blends are sourced directly from high-altitude, shade-grown estates in Chikmagalur, Coorg, and Bababudangiri in Karnataka.',
  },
  {
    id: 'f3',
    question: 'Can I book your coffee bar for corporate events or private gatherings?',
    answer:
      'Certainly. Our mobile espresso cart and curated pastry trays cater events for 25 to 250 guests across Pune, Mumbai, and Bengaluru. Use the inquiry form on this page for a custom quote.',
  },
  {
    id: 'f4',
    question: 'How does Order Ahead pickup work?',
    answer:
      'Add your drinks and pastries to the cart, select your preferred branch and pickup window on the Checkout page, and place your order. Your freshly prepared items will be waiting at the pickup counter.',
  },
  {
    id: 'f5',
    question: 'Are your desserts baked in-house daily?',
    answer:
      'Yes. Every croissant, donut, cookie, cupcake, and lemon pie is baked fresh each morning without artificial preservatives. Best enjoyed alongside a hot espresso or flat pour.',
  },
];

export function formatINR(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}
