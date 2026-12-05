export type DishCategory = 'all' | 'chicken' | 'mutton' | 'biryani' | 'seafood';

export type DietaryType = 'non-veg' | 'egg' | 'veg';

export interface SignatureDish {
  id: string;
  name: string;
  tamilName: string;
  category: Exclude<DishCategory, 'all'>;
  dietary: DietaryType;
  priceInr: number;
  spiceLevel: 'Mild' | 'Medium' | 'Fiery';
  regionNote: string;
  description: string;
  image: string;
  imageAlt: string;
  pairing: string;
}

export interface ExperiencePillar {
  id: string;
  number: string;
  title: string;
  tamilTitle: string;
  subtitle: string;
  description: string;
  detail: string;
  image: string;
  imageAlt: string;
}

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
  iconKey: 'recipe' | 'fresh' | 'ingredients' | 'spices' | 'family' | 'hospitality';
}

export type GalleryCategory =
  | 'all'
  | 'chicken'
  | 'mutton'
  | 'biryani'
  | 'seafood'
  | 'banana-leaf'
  | 'ambience';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  caption: string;
  image: string;
  imageAlt: string;
  layoutSpan: 'wide' | 'tall' | 'standard';
}

export interface TestimonialItem {
  id: string;
  guestName: string;
  city: string;
  diningContext: string;
  rating: number;
  quote: string;
  orderedDish: string;
}

export const RESTAURANT_INFO = {
  brandName: 'Pasi Virundhu',
  tamilBrand: 'பசி விருந்து',
  addressLine1: '42 Luz Church Road, Mylapore',
  addressLine2: 'Chennai, Tamil Nadu 600004',
  landmark: '200 metres east of Sri Kapaleeshwarar Temple tank',
  phoneDisplay: '+91 44 2498 7120',
  phoneHref: 'tel:+914424987120',
  whatsappNumber: '914424987120',
  email: 'reservations@pasivirundhu.in',
  lunchHours: '12:00 PM – 3:30 PM',
  dinnerHours: '6:30 PM – 10:45 PM',
  daysOpen: 'Open Tuesday to Sunday (Closed Mondays for Spice Roasting & Prep)',
  coordinates: '13.0338° N, 80.2687° E',
  mapsExternalUrl:
    'https://www.google.com/maps/search/?api=1&query=Luz+Church+Road+Mylapore+Chennai+600004',
};

export const IMAGES = {
  heroFeast: '/src/assets/images/hero_banana_leaf_feast_1795168067017.jpg',
  storyKitchen: '/src/assets/images/story_chettinad_kitchen_1795168066824.jpg',
  chettinadChicken: '/src/assets/images/dish_chettinad_chicken_1795168067061.jpg',
  muttonChukka: '/src/assets/images/dish_mutton_chukka_1795168067547.jpg',
  chickenBiryani: '/src/assets/images/dish_chicken_biryani_1795168066872.jpg',
  muttonBiryani: '/src/assets/images/dish_mutton_biryani_1795168067459.jpg',
  countryChicken: '/src/assets/images/dish_country_chicken_1795168066975.jpg',
  pepperChicken: '/src/assets/images/dish_pepper_chicken_1795168066623.jpg',
  fishFry: '/src/assets/images/dish_fish_fry_1795168067151.jpg',
  nattuKozhiBiryani: '/src/assets/images/dish_nattu_kozhi_biryani_1795168067026.jpg',
  prawnMasala: '/src/assets/images/dish_prawn_masala_1795168067227.jpg',
  eggKothuParotta: '/src/assets/images/dish_egg_kothu_parotta_1795168066406.jpg',
  brassVessels: '/src/assets/images/experience_brass_vessels_1795168066792.jpg',
  diningAmbience: '/src/assets/images/gallery_dining_ambience_1795168064937.jpg',
};

export const SIGNATURE_DISHES: SignatureDish[] = [
  {
    id: 'chettinad-chicken-curry',
    name: 'Chettinad Chicken Curry',
    tamilName: 'செட்டிநாடு கோழி குழம்பு',
    category: 'chicken',
    dietary: 'non-veg',
    priceInr: 340,
    spiceLevel: 'Medium',
    regionNote: 'Karaikudi Kitchen · Clay Pot',
    description:
      'Tender bone-in chicken simmered in a stone-ground paste of roasted coriander seeds, kalpasi, star anise, dried Guntur chillies, and shallots.',
    image: IMAGES.chettinadChicken,
    imageAlt: 'Chettinad Chicken Curry simmering in a dark clay pot with crisp curry leaves',
    pairing: 'Best with flaky Bun Parotta or steamed Ponni rice',
  },
  {
    id: 'mutton-chukka',
    name: 'Mutton Chukka',
    tamilName: 'மட்டன் சுக்கா',
    category: 'mutton',
    dietary: 'non-veg',
    priceInr: 440,
    spiceLevel: 'Fiery',
    regionNote: 'Karaikudi Slow Roast · Brass Uruli',
    description:
      'Succulent boneless goat shoulder slow-braised and pan-roasted dry with caramelized pearl onions, crushed Tellicherry black pepper, and curry leaves.',
    image: IMAGES.muttonChukka,
    imageAlt: 'Karaikudi Mutton Chukka dry roast served on banana leaf in a hammered brass uruli',
    pairing: 'Pairs with Rasam Sadam or Ceylon Parotta',
  },
  {
    id: 'chicken-biryani',
    name: 'Chicken Biryani',
    tamilName: 'சீரக சம்பா கோழி பிரியாணி',
    category: 'biryani',
    dietary: 'non-veg',
    priceInr: 360,
    spiceLevel: 'Medium',
    regionNote: 'Seeraga Samba · Copper Handi',
    description:
      'Aromatic short-grain seeraga samba rice layered with marinated chicken, fresh mint, cold-pressed gingelly oil, and farm ghee, finished on wood embers.',
    image: IMAGES.chickenBiryani,
    imageAlt: 'Traditional Tamil Nadu Seeraga Samba Chicken Biryani in a copper handi with raita',
    pairing: 'Served with smoked brinjal thokku & onion pachadi',
  },
  {
    id: 'mutton-biryani',
    name: 'Mutton Biryani',
    tamilName: 'திண்டுக்கல் மட்டன் பிரியாணி',
    category: 'biryani',
    dietary: 'non-veg',
    priceInr: 460,
    spiceLevel: 'Medium',
    regionNote: 'Dindigul Dum Style · Banana Leaf',
    description:
      'Prime young goat cuts cooked down with freshly ground green chillies, curd, and whole spices until every grain of seeraga samba absorbs the rich stock.',
    image: IMAGES.muttonBiryani,
    imageAlt: 'Dindigul Mutton Biryani served on a fresh banana leaf with brass katori sides',
    pairing: 'Includes Ennai Kathirikkai & chilled curd pachadi',
  },
  {
    id: 'country-chicken-curry',
    name: 'Country Chicken Curry',
    tamilName: 'நாட்டுக்கோழி குழம்பு',
    category: 'chicken',
    dietary: 'non-veg',
    priceInr: 390,
    spiceLevel: 'Medium',
    regionNote: 'Earthenware Pot · Home Style',
    description:
      'Free-range country chicken slow-cooked in a rustic mud pot with cold-pressed sesame oil, whole garlic cloves, fennel, and fragrant home-roasted turmeric.',
    image: IMAGES.countryChicken,
    imageAlt: 'Country Chicken Curry in a black earthenware mud pot with whole garlic cloves',
    pairing: 'Traditional favourite over hot steamed rice or Idiyappam',
  },
  {
    id: 'pepper-chicken',
    name: 'Pepper Chicken',
    tamilName: 'மிளகு கோழி வறுவல்',
    category: 'chicken',
    dietary: 'non-veg',
    priceInr: 330,
    spiceLevel: 'Fiery',
    regionNote: 'Cast-Iron Tawa · Tellicherry Pepper',
    description:
      'Pan-seared chicken morsels glazed in freshly cracked Tellicherry black peppercorns, roasted cumin, crushed garlic, and golden pearl shallots.',
    image: IMAGES.pepperChicken,
    imageAlt: 'Milagu Kozhi Varuval Pepper Chicken Fry in a cast-iron skillet',
    pairing: 'Ideal starter before biryani or with Dosai',
  },
  {
    id: 'fish-fry',
    name: 'Fish Fry',
    tamilName: 'வஞ்சரம் மீன் வறுவல்',
    category: 'seafood',
    dietary: 'non-veg',
    priceInr: 420,
    spiceLevel: 'Medium',
    regionNote: 'Rameswaram Coast · Iron Tawa',
    description:
      'Thick-cut coastal seer fish (Vanjaram) steaks marinated overnight in turmeric, red chilli, shallots, and tamarind, seared crisp on seasoned cast iron.',
    image: IMAGES.fishFry,
    imageAlt: 'Two crisp tawa-seared Vanjaram fish steaks on banana leaf with lime wedges',
    pairing: 'Finished with fresh lime & pickled pearl onions',
  },
  {
    id: 'nattu-kozhi-biryani',
    name: 'Nattu Kozhi Biryani',
    tamilName: 'நாட்டுக்கோழி பிரியாணி',
    category: 'biryani',
    dietary: 'non-veg',
    priceInr: 410,
    spiceLevel: 'Medium',
    regionNote: 'Kongu Heritage · Brass Degchi',
    description:
      'Heritage country chicken simmered with shallots, stone-ground spices, and short-grain seeraga samba rice, crowned with ghee-roasted cashews.',
    image: IMAGES.nattuKozhiBiryani,
    imageAlt: 'Nattu Kozhi Biryani garnished with roasted cashews in an antique brass degchi',
    pairing: 'Served with country chicken salna & raita',
  },
  {
    id: 'prawn-masala',
    name: 'Prawn Masala',
    tamilName: 'இறால் தொக்கு',
    category: 'seafood',
    dietary: 'non-veg',
    priceInr: 480,
    spiceLevel: 'Medium',
    regionNote: 'Coastal Thokku · Brass Bowl',
    description:
      'Plump coastal tiger prawns folded into a slow-reduced tomato and shallot thokku tempered with mustard seeds, fenugreek, and fresh curry leaves.',
    image: IMAGES.prawnMasala,
    imageAlt: 'Eral Thokku Prawn Masala served in a shallow antique brass bowl on banana leaf',
    pairing: 'Magnificent with Kal Dosai or steamed rice',
  },
  {
    id: 'egg-kothu-parotta',
    name: 'Egg Kothu Parotta',
    tamilName: 'முட்டை கொத்து பரோட்டா',
    category: 'chicken',
    dietary: 'egg',
    priceInr: 240,
    spiceLevel: 'Medium',
    regionNote: 'Madurai Griddle · Evening Classic',
    description:
      'Hand-flaked layered parotta rhythmically minced on a hot iron griddle with farm eggs, sautéed shallots, curry leaves, and rich chicken salna.',
    image: IMAGES.eggKothuParotta,
    imageAlt: 'Steaming hot Egg Kothu Parotta served on a green banana leaf with chicken salna',
    pairing: 'Served with traditional Chettinad salna & onion raita',
  },
];

export const EXPERIENCE_PILLARS: ExperiencePillar[] = [
  {
    id: 'banana-leaf',
    number: '01',
    title: 'Banana Leaf Meals',
    tamilTitle: 'வாழை இலை விருந்து',
    subtitle: 'Harvested daily & laid to custom etiquette',
    description:
      'Every feast begins with a broad, freshly washed Vazhai Ilai placed with its narrow tip to the left. As hot seeraga samba rice, nattu kozhi kulambu, and ghee meet the leaf, natural polyphenols release a gentle herbal aroma found nowhere else.',
    detail: 'Course order follows traditional Tamil virundhu rhythm — from salted starters to soothing moru-moru curd rice.',
    image: IMAGES.heroFeast,
    imageAlt: 'Grand non-vegetarian banana leaf feast spread across a carved teak table',
  },
  {
    id: 'brass-vessels',
    number: '02',
    title: 'Traditional Brass Serving Vessels',
    tamilTitle: 'பித்தளை மற்றும் மண்பாண்டங்கள்',
    subtitle: 'Hand-hammered Urulis, Katoris & Davara Tumblers',
    description:
      'Curries arrive at your table in seasoned eeyachombu, hammered brass urulis, and tin-lined katoris that retain gentle warmth throughout your meal without metallic sharpness.',
    detail: 'Filter degree coffee and spiced buttermilk are poured in classic brass davara tumblers.',
    image: IMAGES.brassVessels,
    imageAlt: 'Antique brass uruli vessels, katori bowls, davara coffee tumbler, and whole spices beside a banana leaf',
  },
  {
    id: 'chettinad-spices',
    number: '03',
    title: 'Authentic Chettinad Spices',
    tamilTitle: 'காரைக்குடி மசாலா பொடிகள்',
    subtitle: 'Sun-dried in small batches & stone-ground each morning',
    description:
      'We source black stone flower (kalpasi), kapok buds (marathi mokku), Tellicherry pepper, and Virudhunagar coriander directly from heritage farms, roasting each spice separately over slow flame.',
    detail: 'Zero commercial curry powders or artificial food colours ever enter our pantry.',
    image: IMAGES.storyKitchen,
    imageAlt: 'Hand-grinding whole Chettinad spices in a granite stone mortar beside clay pots',
  },
  {
    id: 'cooking-methods',
    number: '04',
    title: 'Traditional Cooking Methods',
    tamilTitle: 'விறகு அடுப்பு சமையல்',
    subtitle: 'Earthenware Clay Pots & Seasoned Cast-Iron Tawas',
    description:
      'Country chicken curries and fish gravies simmer in porous earthenware chattis that balance acidity naturally, while mutton chukka and vanjaram fish are seared on thick cast-iron tawas.',
    detail: 'Cold-pressed gingelly oil and pure cow ghee anchor every tempering.',
    image: IMAGES.diningAmbience,
    imageAlt: 'Heritage Karaikudi dining room with carved teak pillars, brass lamps, and Athangudi tiles',
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: '01',
    title: 'Authentic Traditional Recipes',
    description:
      'Generational Karaikudi and Madurai kitchen manuscripts preserved faithfully without shortcuts or fusion dilution.',
    iconKey: 'recipe',
  },
  {
    number: '02',
    title: 'Freshly Prepared Food',
    description:
      'Every gravy base, masala paste, and parotta dough is prepared fresh each morning for lunch and evening service.',
    iconKey: 'fresh',
  },
  {
    number: '03',
    title: 'Quality Ingredients',
    description:
      'Traceable free-range country chicken, tender pasture-raised goat cuts, daily coastal catch, and cold-pressed oils.',
    iconKey: 'ingredients',
  },
  {
    number: '04',
    title: 'Rich South Indian Spices',
    description:
      'Whole spices sun-cured and ground on granite ammi stones so essential oils bloom evenly across every simmer.',
    iconKey: 'spices',
  },
  {
    number: '05',
    title: 'Family-Friendly Dining',
    description:
      'Spacious carved-teak dining tables, gentle spice customization for children and elders, and calm courtyard seating.',
    iconKey: 'family',
  },
  {
    number: '06',
    title: 'Traditional Hospitality',
    description:
      'Attentive, unhurried Virundhu service rooted in the Tamil proverb "Unnai Pola Virundhinar Illai" — honouring every guest.',
    iconKey: 'hospitality',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-feast',
    title: 'Sunday Non-Veg Virundhu Leaf',
    category: 'banana-leaf',
    categoryLabel: 'Banana Leaf Meals',
    caption: 'Complete banana leaf spread featuring mutton biryani, chukka, fish fry, and parotta',
    image: IMAGES.heroFeast,
    imageAlt: 'Full non-vegetarian banana leaf feast with brass oil lamps',
    layoutSpan: 'wide',
  },
  {
    id: 'gal-mutton-chukka',
    title: 'Karaikudi Mutton Chukka',
    category: 'mutton',
    categoryLabel: 'Mutton Specialities',
    caption: 'Slow-roasted goat cubes with caramelized shallots and crushed pepper in brass uruli',
    image: IMAGES.muttonChukka,
    imageAlt: 'Mutton Chukka served on banana leaf in hammered brass bowl',
    layoutSpan: 'standard',
  },
  {
    id: 'gal-chicken-biryani',
    title: 'Copper Handi Chicken Biryani',
    category: 'biryani',
    categoryLabel: 'Traditional Biryani',
    caption: 'Fragrant seeraga samba rice dum-cooked with bone-in chicken and fresh mint',
    image: IMAGES.chickenBiryani,
    imageAlt: 'Seeraga Samba Chicken Biryani in copper handi',
    layoutSpan: 'standard',
  },
  {
    id: 'gal-fish-fry',
    title: 'Vanjaram Tawa Roast',
    category: 'seafood',
    categoryLabel: 'Fish & Seafood',
    caption: 'Coastal kingfish steaks seared crisp with hand-ground turmeric chilli paste',
    image: IMAGES.fishFry,
    imageAlt: 'Vanjaram fish fry on green banana leaf with lime',
    layoutSpan: 'standard',
  },
  {
    id: 'gal-prawn-masala',
    title: 'Coastal Eral Thokku',
    category: 'seafood',
    categoryLabel: 'Fish & Seafood',
    caption: 'Tiger prawns simmered in slow-reduced tomato and curry-leaf masala',
    image: IMAGES.prawnMasala,
    imageAlt: 'Prawn Masala in shallow brass dish on banana leaf',
    layoutSpan: 'standard',
  },
  {
    id: 'gal-chettinad-chicken',
    title: 'Clay Pot Chettinad Chicken',
    category: 'chicken',
    categoryLabel: 'Chicken Dishes',
    caption: 'Deep roasted spice gravy finished with whole Guntur chilli and crisp curry leaves',
    image: IMAGES.chettinadChicken,
    imageAlt: 'Chettinad Chicken Curry in earthenware clay pot',
    layoutSpan: 'standard',
  },
  {
    id: 'gal-pepper-chicken',
    title: 'Iron Skillet Pepper Chicken',
    category: 'chicken',
    categoryLabel: 'Chicken Dishes',
    caption: 'Glazed chicken morsels tossed with Tellicherry peppercorns and pearl onions',
    image: IMAGES.pepperChicken,
    imageAlt: 'Pepper Chicken Fry in seasoned cast-iron skillet',
    layoutSpan: 'standard',
  },
  {
    id: 'gal-mutton-biryani',
    title: 'Dindigul Mutton Biryani',
    category: 'biryani',
    categoryLabel: 'Traditional Biryani',
    caption: 'Short-grain dum biryani served over fresh leaf with brinjal thokku',
    image: IMAGES.muttonBiryani,
    imageAlt: 'Dindigul Mutton Biryani on brass thali and banana leaf',
    layoutSpan: 'standard',
  },
  {
    id: 'gal-ambience',
    title: 'Karaikudi Courtyard Dining Hall',
    category: 'ambience',
    categoryLabel: 'Restaurant Ambience',
    caption: 'Athangudi heritage tiles, Burma teak columns, and warm brass hanging lamps',
    image: IMAGES.diningAmbience,
    imageAlt: 'Traditional South Indian dining hall interior with carved wood pillars and banana leaf settings',
    layoutSpan: 'wide',
  },
];

export const SAMPLE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rev-1',
    guestName: 'Meenakshi Sundaram',
    city: 'Adyar, Chennai',
    diningContext: 'Sunday Family Lunch · Party of 6',
    rating: 5,
    quote:
      'The aroma the moment the hot nattu kozhi kulambu touched the banana leaf took me straight back to my grandmother’s kitchen in Devakottai. Nothing felt rushed or overly oily — just clean, deep roasted spices.',
    orderedDish: 'Country Chicken Curry & Mutton Chukka',
  },
  {
    id: 'rev-2',
    guestName: 'Karthikeyan Balasubramanian',
    city: 'Coimbatore',
    diningContext: 'Business Dinner · Party of 4',
    rating: 5,
    quote:
      'Rare to find genuine seeraga samba mutton biryani where the meat stays fall-off-the-bone tender and the spices linger gently without burning the palate. Paired with the Vanjaram tawa fry, it was memorable.',
    orderedDish: 'Mutton Biryani & Fish Fry',
  },
  {
    id: 'rev-3',
    guestName: 'Divya Raghavan',
    city: 'Bengaluru (Visiting Chennai)',
    diningContext: 'Evening Dinner · Couple',
    rating: 5,
    quote:
      'The Athangudi tile courtyard and brass vessels set such a calm, dignified mood for a family dinner. Our server patiently explained the spice profile of every dish and kept our leaves well replenished.',
    orderedDish: 'Prawn Masala & Egg Kothu Parotta',
  },
];
