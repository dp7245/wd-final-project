import heroDosaImg from '../assets/images/hero_dosa_tawa_1796658056847.jpg';
import heroInteriorImg from '../assets/images/hero_cafe_interior_1796658058935.jpg';
import heroCoffeeImg from '../assets/images/hero_filter_coffee_1796658057879.jpg';
import cateringBannerImg from '../assets/images/catering_feast_banner_1796658059178.jpg';

export const BUSINESS_INFO = {
  name: 'Cafe Bengaluru',
  tagline: 'Taste of South',
  addressShort: 'Mahaveer Nagar, Raipur — 492001',
  addressFull: 'In Front of Udyog Bhawan, Mahaveer Nagar Chowk, Ring Road No. 1, Raipur (C.G.) — 492001',
  hours: 'Mon – Sun · 8:30 AM – 11:00 PM',
  phonePrimary: '+91 80855 12110',
  phoneSecondary: '0771-4004025',
  email: 'info@cafebengaluru.in',
  instagramHandle: '@cafebengaluru_raipur',
  instagramUrl: 'https://www.instagram.com/cafebengaluru_raipur/',
  mapsUrl: 'https://maps.app.goo.gl/6LFDbkXtdmDiDKwn7',
  logo: './images/real/cropped-Full-logo.png',
};

export const HERO_MEDIA = {
  dosaTawa: heroDosaImg,
  cafeInterior: heroInteriorImg,
  filterCoffee: heroCoffeeImg,
  cateringFeast: cateringBannerImg,
};

export const REAL_PHOTOS = {
  benneDosaPlate: './images/real/dosa.jpg',
  benneDosaClose: './images/real/unnamed-1.jpg',
  masalaDosaCoconutIdli: './images/real/2024-11-27.jpg',
  thatteIdliPlate: './images/real/unnamed-2.jpg',
  miniIdliGheePodi: './images/real/2023-11-03.jpg',
  openLiveKitchen: './images/real/IMG20231210203857.jpg',
  tirupatiEntrance: './images/real/2024-11-29.jpg',
  menuCover: './images/real/Page-1.png',
  menuPageIdli: './images/real/Page-2.png',
  menuPageDosa: './images/real/Page-3.png',
  menuPageBack: './images/real/Page-4.png',
};

export interface HeroSlide {
  id: number;
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 0,
    eyebrow: 'Mahaveer Nagar · Raipur',
    titlePrefix: 'An ',
    titleHighlight: 'Experience',
    titleSuffix: ' Worth Savouring',
    subtitle: 'Authentic Bengaluru darshini flavors in the heart of Raipur — open daily 8:30 AM to 11:00 PM.',
    image: heroDosaImg,
    imageAlt: 'Crisp golden Benne Masala Dosa with melting white butter and podi chutney',
    primaryCta: { label: 'Explore Menu', href: '#menu' },
    secondaryCta: { label: 'Visit Us', href: '#visit' },
  },
  {
    id: 1,
    eyebrow: 'Karnataka Heritage · Pure Veg',
    titlePrefix: 'Where ',
    titleHighlight: 'Bengaluru',
    titleSuffix: ' Meets Raipur',
    subtitle: 'Traditional Benne Masala Dosas, Ghee Podi Thatte Idli, and freshly brewed filter coffee crafted to order.',
    image: heroInteriorImg,
    imageAlt: 'Cafe Bengaluru modern heritage dining room and open tawa kitchen',
    primaryCta: { label: 'Our Story', href: '#heritage' },
    secondaryCta: { label: 'Catering', href: '#catering' },
  },
  {
    id: 2,
    eyebrow: 'Open Live Kitchen',
    titlePrefix: 'Crafted with ',
    titleHighlight: 'Warmth',
    titleSuffix: '',
    subtitle: 'Crisp golden dosas, fresh coconut chutneys, and frothy brass-davara filter coffee every single morning.',
    image: heroCoffeeImg,
    imageAlt: 'Frothy South Indian filter coffee poured into brass davara beside golden medu vada',
    primaryCta: { label: 'View Dishes', href: '#menu' },
    secondaryCta: { label: 'Get Directions', href: '#visit' },
  },
];

export const STATS_BAR = [
  { target: 48, display: '4.8★', label: 'Guest Rating in Raipur' },
  { target: 35, display: '35+', label: 'Authentic South Dishes' },
  { target: 100, display: '100%', label: 'Pure Vegetarian Kitchen' },
  { target: 365, display: 'Daily', label: '8:30 AM – 11:00 PM' },
];

export interface DifferenceCard {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  iconName: 'flame' | 'coffee' | 'leaf' | 'sparkles';
}

export const DIFFERENCE_CARDS: DifferenceCard[] = [
  {
    title: 'Open Live Kitchen',
    description: 'Watch fresh dosas crisping on the grand tawa with zero pre-cooked shortcuts.',
    image: REAL_PHOTOS.openLiveKitchen,
    imageAlt: 'Chef preparing dosas live on the large open kitchen griddle at Cafe Bengaluru',
    iconName: 'flame',
  },
  {
    title: 'Pure Nandini Ghee',
    description: 'Signature Benne Dosas and Podi Idlis finished with authentic Karnataka butter and pure ghee.',
    image: REAL_PHOTOS.miniIdliGheePodi,
    imageAlt: 'Twelve mini idlis with Nandini pure ghee and roasted podi masala on banana leaf',
    iconName: 'sparkles',
  },
  {
    title: 'Morning Pooja & Warmth',
    description: 'Every day opens with traditional Tirupati Balaji darshan, brass lamps, and heartfelt hospitality.',
    image: REAL_PHOTOS.tirupatiEntrance,
    imageAlt: 'Lord Tirupati idol with brass lamps and daily specials board at Cafe Bengaluru entrance',
    iconName: 'leaf',
  },
  {
    title: 'Estate Filter Coffee',
    description: 'Rich, velvety decoction brewed fresh and served steaming in classic davara tumblers.',
    image: heroCoffeeImg,
    imageAlt: 'Traditional South Indian filter coffee poured into a brass tumbler',
    iconName: 'coffee',
  },
];

export type MenuCategory =
  | 'All'
  | 'Benne & Set Dose'
  | 'Thatte & Special Idli'
  | 'Idli, Vade & Upma'
  | 'Uttapam & Rice'
  | 'Sweets & Beverages';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  price: string;
  description: string;
  jain?: boolean;
  mustTry?: boolean;
  photo?: string;
}

export const MENU_ITEMS: MenuItem[] = [
  // Benne & Set Dose
  {
    id: 'benne-masala-dose',
    name: 'Benne Masala Dose',
    category: 'Benne & Set Dose',
    price: '₹116',
    description: 'Crisp Bengaluru-style butter masala dosa served with sambar and fresh chutneys.',
    mustTry: true,
    photo: REAL_PHOTOS.masalaDosaCoconutIdli,
  },
  {
    id: 'open-benne-masala-dose',
    name: 'Open Benne Masala Dose',
    category: 'Benne & Set Dose',
    price: '₹126',
    description: 'Open-style spiced dosa generously topped with podi, potato palya, and melting white butter.',
    mustTry: true,
    photo: REAL_PHOTOS.benneDosaPlate,
  },
  {
    id: 'ghee-podi-masala-dose',
    name: 'Ghee Podi Masala Dose',
    category: 'Benne & Set Dose',
    price: '₹126',
    description: 'Golden crisp masala dosa layered with house-roasted gun powder podi and pure ghee.',
    jain: true,
    mustTry: true,
  },
  {
    id: 'ginnu-masala-dose',
    name: 'Ginnu Masala Dose',
    category: 'Benne & Set Dose',
    price: '₹139',
    description: 'Rich masala cheese dosa griddled to golden perfection.',
  },
  {
    id: 'plain-dose',
    name: 'Plain Dose',
    category: 'Benne & Set Dose',
    price: '₹69',
    description: 'Classic fermented rice-lentil crepe griddled crisp with coconut chutney and sambar.',
    jain: true,
  },
  {
    id: 'set-masala-dose',
    name: 'Set Masala Dose (2 pc)',
    category: 'Benne & Set Dose',
    price: '₹119',
    description: 'Bengaluru-style soft, spongy steamed-griddle set dosa paired with spiced potato masala.',
    mustTry: true,
  },
  {
    id: 'set-plain-dose',
    name: 'Set Plain Dose (2 pc)',
    category: 'Benne & Set Dose',
    price: '₹99',
    description: 'Two pillowy, airy Bengaluru-style set dosas served hot with sambar and chutney.',
    jain: true,
  },

  // Thatte & Special Idli
  {
    id: 'ghee-thatte-idli',
    name: 'Ghee Thatte Idli (1 pc)',
    category: 'Thatte & Special Idli',
    price: '₹85',
    description: 'Signature thick plate-sized soft idli finished with aromatic podi masala and pure ghee.',
    jain: true,
    mustTry: true,
    photo: REAL_PHOTOS.thatteIdliPlate,
  },
  {
    id: 'thatte-idli-plain',
    name: 'Thatte Idli Plain (1 pc)',
    category: 'Thatte & Special Idli',
    price: '₹69',
    description: 'Fluffy, cloud-soft Karnataka-style thick plate idli served on banana leaf.',
    jain: true,
  },
  {
    id: 'special-coconut-shell-idli',
    name: 'Special Coconut Shell Idli (1 pc)',
    category: 'Thatte & Special Idli',
    price: '₹69',
    description: 'House signature idli steamed inside a natural coconut shell and topped with ghee podi.',
    jain: true,
    mustTry: true,
    photo: REAL_PHOTOS.masalaDosaCoconutIdli,
  },
  {
    id: 'special-charcoal-idli',
    name: 'Special Charcoal Idli (2 pc)',
    category: 'Thatte & Special Idli',
    price: '₹89',
    description: 'Striking activated-charcoal idlis dusted with fiery podi spice and tempered chutney.',
    jain: true,
  },

  // Idli, Vade & Upma
  {
    id: 'ghee-podi-mini-idli',
    name: 'Ghee Podi Mini Idli (12 pc)',
    category: 'Idli, Vade & Upma',
    price: '₹89',
    description: 'Twelve bite-sized button idlis tossed in Nandini pure ghee and house podi masala.',
    jain: true,
    mustTry: true,
    photo: REAL_PHOTOS.miniIdliGheePodi,
  },
  {
    id: 'ghee-podi-idli',
    name: 'Ghee Podi Idli (2 pc)',
    category: 'Idli, Vade & Upma',
    price: '₹69',
    description: 'Steamed classic idlis coated in fragrant roasted lentil podi and warm ghee.',
    jain: true,
    mustTry: true,
  },
  {
    id: 'idli-sambhar',
    name: 'Idli Sambhar (2 pc)',
    category: 'Idli, Vade & Upma',
    price: '₹47',
    description: 'Steamed fluffy idlis served with piping hot sambar and fresh coconut chutney (Dip ₹57).',
    jain: true,
  },
  {
    id: 'vada-sambhar',
    name: 'Vada Sambhar',
    category: 'Idli, Vade & Upma',
    price: '₹69',
    description: 'Crispy golden urad dal medu vadas served with sambar and chutneys (Dip ₹79).',
    jain: true,
  },
  {
    id: 'idli-vada-mix',
    name: 'Idli Vada Mix',
    category: 'Idli, Vade & Upma',
    price: '₹69',
    description: 'The timeless darshini pairing of soft steamed idli and crunchy medu vada (Dip ₹79).',
    jain: true,
  },
  {
    id: 'upma',
    name: 'Kharabath / Upma',
    category: 'Idli, Vade & Upma',
    price: '₹64',
    description: 'Savory roasted semolina tempered with mustard, curry leaves, and roasted cashews.',
    mustTry: true,
  },

  // Uttapam & Rice
  {
    id: 'onion-uttapam',
    name: 'Onion Uttapam',
    category: 'Uttapam & Rice',
    price: '₹119',
    description: 'Thick, golden savory pancake studded with caramelized onions and green chillies.',
    mustTry: true,
  },
  {
    id: 'tomato-uttapam',
    name: 'Tomato Uttapam',
    category: 'Uttapam & Rice',
    price: '₹119',
    description: 'Juicy ripe tomatoes and herbs griddled into fermented uttapam batter.',
    jain: true,
  },
  {
    id: 'mix-uttapam',
    name: 'Mix Uttapam',
    category: 'Uttapam & Rice',
    price: '₹119',
    description: 'Hearty medley of fresh vegetables griddled crisp on the tawa.',
  },
  {
    id: 'tomato-rice',
    name: 'Tomato Rice',
    category: 'Uttapam & Rice',
    price: '₹109',
    description: 'Spiced South Indian tomato bath served warm with cooling raita.',
    mustTry: true,
  },
  {
    id: 'lemon-rice',
    name: 'Lemon Rice',
    category: 'Uttapam & Rice',
    price: '₹109',
    description: 'Zesty Chitranna tempered with curry leaves, peanuts, and turmeric, served with raita.',
  },
  {
    id: 'curd-rice',
    name: 'Curd Rice',
    category: 'Uttapam & Rice',
    price: '₹109',
    description: 'Comforting creamy thayir sadam finished with a fragrant mustard-curry leaf tadka.',
    jain: true,
  },
  {
    id: 'veg-biryani',
    name: 'South Veg Biryani',
    category: 'Uttapam & Rice',
    price: '₹149',
    description: 'Fragrant spiced vegetable rice cooked with whole South Indian spices and raita.',
    mustTry: true,
  },

  // Sweets & Beverages
  {
    id: 'filter-coffee',
    name: 'Filter Coffee',
    category: 'Sweets & Beverages',
    price: '₹33',
    description: 'Freshly brewed chicory-arabica decoction frothed high in traditional brass tumbler.',
    mustTry: true,
    photo: heroCoffeeImg,
  },
  {
    id: 'kesar-badam-lassi',
    name: 'Kesar Badam Lassi',
    category: 'Sweets & Beverages',
    price: '₹62',
    description: 'Chilled, creamy yogurt blend infused with saffron strands and crushed almonds.',
    mustTry: true,
  },
  {
    id: 'buttermilk',
    name: 'Spiced Butter Milk (Chaach)',
    category: 'Sweets & Beverages',
    price: '₹43',
    description: 'Refreshing spiced buttermilk tempered with ginger, coriander, and roasted cumin.',
  },
  {
    id: 'payasam',
    name: 'Payasam',
    category: 'Sweets & Beverages',
    price: '₹60',
    description: 'Slow-simmered traditional festive milk pudding with roasted cashews and cardamom.',
    mustTry: true,
  },
  {
    id: 'pineapple-rava-keshri',
    name: 'Pineapple Rava Keshri',
    category: 'Sweets & Beverages',
    price: '₹62',
    description: 'Classic Karnataka Kesari Bath infused with sweet pineapple, ghee, and saffron.',
  },
  {
    id: 'melting-paan',
    name: 'Melting Paan',
    category: 'Sweets & Beverages',
    price: '₹38',
    description: 'Signature chilled sweet betel-leaf digestive crafted to finish your meal.',
    mustTry: true,
  },
];

export interface GalleryPhoto {
  src: string;
  caption: string;
  category: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    src: REAL_PHOTOS.benneDosaPlate,
    caption: 'Open Benne Masala Dosa with melting white butter & podi',
    category: 'Signature Dosa',
  },
  {
    src: REAL_PHOTOS.openLiveKitchen,
    caption: 'Live open tawa kitchen in Mahaveer Nagar, Raipur',
    category: 'Open Kitchen',
  },
  {
    src: REAL_PHOTOS.masalaDosaCoconutIdli,
    caption: 'Crispy Benne Masala Dosa & Special Coconut Shell Idli',
    category: 'Signature Plates',
  },
  {
    src: REAL_PHOTOS.miniIdliGheePodi,
    caption: '12-piece Ghee Podi Mini Idli with Nandini Pure Ghee',
    category: 'Idli Specials',
  },
  {
    src: REAL_PHOTOS.thatteIdliPlate,
    caption: 'Cloud-soft Thatte Idli served on fresh banana leaf',
    category: 'Morning Tiffin',
  },
  {
    src: REAL_PHOTOS.tirupatiEntrance,
    caption: 'Lord Tirupati Balaji darshan & daily chalkboard specials',
    category: 'Ambiance',
  },
  {
    src: REAL_PHOTOS.benneDosaClose,
    caption: 'Freshly griddled Open Benne Dosa with three house chutneys',
    category: 'Benne Dose',
  },
  {
    src: heroDosaImg,
    caption: 'Golden cast-iron Benne Masala Dosa with sambar & coffee',
    category: 'Signature Dosa',
  },
  {
    src: heroCoffeeImg,
    caption: 'Steaming brass-davara South Indian Filter Coffee & Medu Vada',
    category: 'Beverages',
  },
  {
    src: heroInteriorImg,
    caption: 'Warm teakwood dining space & emerald heritage palette',
    category: 'Dining Hall',
  },
];

export const MENU_CARD_PAGES: GalleryPhoto[] = [
  { src: REAL_PHOTOS.menuCover, caption: 'Cafe Bengaluru Official Menu — Cover', category: 'Menu Cover' },
  { src: REAL_PHOTOS.menuPageIdli, caption: 'Thatte Idli, Special Idli, Vade & Upma Menu', category: 'Page 1' },
  { src: REAL_PHOTOS.menuPageDosa, caption: 'Benne Dose, Set Dose, Uttapam, Rice & Beverages', category: 'Page 2' },
  { src: REAL_PHOTOS.menuPageBack, caption: 'Cafe Bengaluru Mahaveer Nagar Address & Contact', category: 'Back Cover' },
];

export const MARQUEE_ITEMS = [
  'Open Benne Masala Dose',
  'Ghee Podi Thatte Idli',
  'Special Coconut Shell Idli',
  'Estate Filter Coffee',
  'Ghee Podi Mini Idli',
  'Pineapple Rava Keshri',
  'Mahaveer Nagar · Raipur',
];

export const STORY_TABS = [
  {
    id: 'vision',
    label: 'Our Vision',
    paragraphs: [
      'Cafe Bengaluru was born to bring the true soul of Bengaluru’s iconic darshini culture to Raipur—celebrating crisp benne dosas, cloud-soft thatte idlis, and aromatic filter coffee without compromise.',
      'Located right opposite Udyog Bhawan at Mahaveer Nagar Chowk, our kitchen honours honest, fresh South Indian vegetarian cooking prepared live before every guest.',
    ],
  },
  {
    id: 'craft',
    label: 'The Craft',
    paragraphs: [
      'Every morning begins with traditional prayers at our Lord Tirupati Balaji shrine, followed by freshly fermented batters, house-roasted gun powder podis, and three distinct freshly ground chutneys.',
      'From pure Nandini ghee drizzled over 12-piece mini idlis to specialty steamed Coconut Shell and Charcoal Idlis, each plate balances heritage taste with quick, hygienic service.',
    ],
  },
  {
    id: 'experience',
    label: 'The Experience',
    paragraphs: [
      'Designed as a welcoming neighborhood gathering space for families, students, and morning breakfast regulars across Raipur, our open-kitchen counter keeps energy high and wait times crisp.',
      'Whether you stop in at 8:30 AM for piping-hot filter coffee or gather at night for Set Masala Dosa and Pineapple Rava Keshri, every meal feels warm and memorable.',
    ],
  },
];

export const EXPERIENCE_FEATURES = [
  {
    title: 'Live Open Tawa Kitchen',
    subtitle: 'Dosai poured and crisped fresh to order right in view of the dining room.',
  },
  {
    title: 'Pure Nandini Ghee & White Butter',
    subtitle: 'Authentic Karnataka-style benne richness in every dosa and podi idli.',
  },
  {
    title: 'Jain-Friendly Selections',
    subtitle: 'Over a dozen classic idli, dosa, and rice favourites prepared Jain-style on request.',
  },
  {
    title: 'Freshly Brewed Filter Coffee',
    subtitle: 'Aromatic South Indian decoction served steaming for just ₹33.',
  },
];

export const CATERING_CARDS = [
  {
    title: 'Weddings & Muhurthams',
    description: 'Full banana-leaf South Indian tiffin spreads, live benne dosa counters, and traditional payasam.',
    accent: 'Bespoke Feast Menus',
  },
  {
    title: 'Corporate & Office Tiffins',
    description: 'Punctual bulk boxes of Thatte Idli, Medu Vada, Set Dosa, and hot filter coffee flasks across Raipur.',
    accent: 'On-Time Bulk Delivery',
  },
  {
    title: 'Housewarmings & Pujas',
    description: '100% pure vegetarian, sattvic and Jain-friendly catering curated for auspicious family mornings.',
    accent: 'Jain Options Available',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'The place is good to have an authentic morning South Indian breakfast. I had benne dosa twice, it was that good—plus payasam, pineapple halwa and lassi. Every morning the owner does the pooja at the entrance and hygiene is maintained very well.',
    author: 'Jay Sahu',
    role: 'Local Guide · Google Maps',
  },
  {
    quote:
      'True South Indian restaurant with great options across the menu—one of the best South Indian spots in Raipur. Even on a crowded Sunday, the service is very quick and the food taste is top notch.',
    author: 'Rajesh Sinha',
    role: 'Local Guide · Google Maps',
  },
  {
    quote:
      'They serve real authentic South Indian food—their specialty is Ghee Podi Masala Dosa and Ghee Podi Idli, and they also have flavorful rice options. Became popular quickly among Raipur foodies.',
    author: 'Nilesh Patel',
    role: 'Regular Guest · Raipur',
  },
];
