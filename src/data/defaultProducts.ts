export interface ProductSeed {
  id: string;
  name: string;
  tamilName: string;
  category: 'veg' | 'chicken' | 'biryani' | 'combo' | 'mutton' | 'seafood';
  dietary: 'non-veg' | 'egg' | 'veg';
  priceInr: number;
  spiceLevel: 'Mild' | 'Medium' | 'Fiery';
  regionNote: string;
  description: string;
  image: string;
  imageAlt: string;
  pairing: string;
}

export const DEFAULT_PRODUCTS: ProductSeed[] = [
  {
    id: 'chicken-biryani',
    name: 'Chicken Biryani',
    tamilName: 'சிக்கன் பிரியாணி',
    category: 'biryani',
    dietary: 'non-veg',
    priceInr: 169,
    spiceLevel: 'Medium',
    regionNote: 'Non-Veg · Freshly Dum-Cooked',
    description:
      'Aromatic Tamil Nadu style chicken biryani layered with tender marinated chicken, whole spices, mint, and pure ghee, packed hot with onion raita and brinjal thokku.',
    image: '/src/assets/images/chickenbriyanii.jpg',
    imageAlt: 'Traditional Tamil Nadu Chicken Biryani served hot with onion raita',
    pairing: 'Served with brinjal thokku & chilled onion raita',
  },
  {
    id: '65-biryani',
    name: '65 Biryani',
    tamilName: '65 பிரியாணி',
    category: 'biryani',
    dietary: 'non-veg',
    priceInr: 189,
    spiceLevel: 'Medium',
    regionNote: 'Non-Veg · Cloud Kitchen Special',
    description:
      'Fragrant spiced biryani rice topped with crisp, juicy South Indian Chicken 65 morsels tossed in curry leaves and roasted spices.',
    image: '/src/assets/images/65briyaniimage.PNG',
    imageAlt: 'Hot 65 Biryani served on a fresh green banana leaf with raita',
    pairing: 'Includes crisp Chicken 65 topping, salna & raita',
  },
  {
    id: 'chicken-65',
    name: 'Chicken 65',
    tamilName: 'சிக்கன் 65',
    category: 'chicken',
    dietary: 'non-veg',
    priceInr: 90,
    spiceLevel: 'Fiery',
    regionNote: 'Non-Veg · Crispy Starter',
    description:
      'Classic South Indian boneless chicken marinated in ginger-garlic, red chillies, and curd, fried crisp with fragrant curry leaves.',
    image: '/src/assets/images/chicken65img.jpg',
    imageAlt: 'Crispy spiced Chicken 65 with fried curry leaves in cast-iron pan',
    pairing: 'Ideal side with Biryani or Coconut Milk Rice',
  },
  {
    id: 'chicken-pakoda',
    name: 'Chicken Pakoda',
    tamilName: 'சிக்கன் பக்கோடா',
    category: 'chicken',
    dietary: 'non-veg',
    priceInr: 90,
    spiceLevel: 'Medium',
    regionNote: 'Non-Veg · Crispy Starter',
    description:
      'Crunchy, golden-fried boneless chicken bites coated in spiced gram flour, rice flour, ginger-garlic, and crisp curry leaves.',
    image: '/src/assets/images/chickenpakodaaimage.JPEG',
    imageAlt: 'Crispy South Indian Chicken Pakoda with fried curry leaves',
    pairing: 'Ideal side with Biryani or Coconut Milk Rice',
  },
  {
    id: 'egg-biryani',
    name: 'Egg Biryani',
    tamilName: 'முட்டை பிரியாணி',
    category: 'biryani',
    dietary: 'egg',
    priceInr: 100,
    spiceLevel: 'Medium',
    regionNote: 'Non-Veg · Dum Style',
    description:
      'Flavourful dum-cooked biryani rice simmered with caramelized onions, mint, and masala-coated boiled farm eggs.',
    image: '/src/assets/images/eggbriyniiiii.jpg',
    imageAlt: 'Aromatic Egg Biryani in a copper handi with raita and brinjal thokku',
    pairing: 'Served with traditional brinjal thokku & onion raita',
  },
  {
    id: 'chapathi-chicken-curry',
    name: '4 pcs Chapathi with Chicken Curry',
    tamilName: '4 சப்பாத்தி & சிக்கன் குழம்பு',
    category: 'combo',
    dietary: 'non-veg',
    priceInr: 100,
    spiceLevel: 'Medium',
    regionNote: 'Non-Veg Combo · Freshly Made',
    description:
      'Four soft, whole-wheat homestyle chapathis paired with rich, slow-simmered Tamil Nadu chicken curry cooked with fresh curry leaves and roasted spices.',
    image: '/src/assets/images/4pcschapatichickencurry.PNG',
    imageAlt: 'Homestyle chapathis on banana leaf paired with clay pot chicken curry',
    pairing: 'Complete single meal combo — 4 chapathis + hearty chicken curry',
  },
  {
    id: 'chicken-biryani-65-halwa-combo',
    name: 'Chicken Biryani + Chicken 65 + Bread Halwa Combo',
    tamilName: 'சிக்கன் பிரியாணி + சிக்கன் 65 + பிரெட் அல்வா காம்போ',
    category: 'combo',
    dietary: 'non-veg',
    priceInr: 249,
    spiceLevel: 'Medium',
    regionNote: 'Non-Veg Combo · Value Feast',
    description:
      'Complete Pasi Virundhu combo — aromatic Chicken Biryani paired with crispy spiced Chicken 65 and rich ghee Bread Halwa, packed with brinjal thokku & onion raita.',
    image: '/src/assets/images/Chicken Biryani + Chicken 65 + Bread Halwa Combo.png',
    imageAlt: 'Chicken Biryani, crispy Chicken 65, and golden Bread Halwa combo on banana leaf',
    pairing: 'Complete meal combo with brinjal thokku & onion raita',
  },
  {
    id: 'coconut-milk-rice',
    name: 'Coconut Milk Rice',
    tamilName: 'தேங்காய் பால் சாதம்',
    category: 'veg',
    dietary: 'veg',
    priceInr: 120,
    spiceLevel: 'Mild',
    regionNote: 'Veg · Aromatic Classic',
    description:
      'Silky steamed rice cooked gently in fresh first-press coconut milk, whole green cardamom, cloves, bay leaf, and crisp ghee-fried cashews.',
    image: '/src/assets/images/cocountmilkriceimage.jpg',
    imageAlt: 'Traditional South Indian Coconut Milk Rice in a hammered brass bowl on banana leaf',
    pairing: 'Pairs delightfully with Cauliflower Pakoda or Chicken Curry',
  },
  {
    id: 'cauliflower-pakoda',
    name: 'Cauliflower Pakoda',
    tamilName: 'காலிஃபிளவர் பக்கோடா',
    category: 'veg',
    dietary: 'veg',
    priceInr: 40,
    spiceLevel: 'Medium',
    regionNote: 'Veg · Crispy Snack',
    description:
      'Crunchy spiced cauliflower florets coated in gram flour, rice flour, fennel, and ginger-garlic, fried golden with crisp curry leaves.',
    image: '/src/assets/images/Cauliflower Pakoda.jpg',
    imageAlt: 'Crispy South Indian Cauliflower Pakoda with fried curry leaves on banana leaf',
    pairing: 'Great crunchy companion for Coconut Milk Rice or Biryani',
  },
  {
    id: 'curd-rice',
    name: 'Curd Rice',
    tamilName: 'தயிர் சாதம்',
    category: 'veg',
    dietary: 'veg',
    priceInr: 70,
    spiceLevel: 'Mild',
    regionNote: 'Veg · Cooling Classic',
    description:
      'Creamy, comforting South Indian curd rice tempered with mustard seeds, curry leaves, green chillies, ginger, and fresh pomegranate.',
    image: '/src/assets/images/curdriceimage.jpg',
    pairing: 'Pairs well with Cauliflower Pakoda or Chicken 65',
  },
  {
    id: 'tomato-rice',
    name: 'Tomato Rice',
    tamilName: 'தக்காளி சாதம்',
    category: 'veg',
    dietary: 'veg',
    priceInr: 80,
    spiceLevel: 'Medium',
    regionNote: 'Veg · Tangy Rice Variety',
    description:
      'Fragrant basmati rice cooked with ripe country tomatoes, caramelized onions, whole spices, and fresh coriander.',
    image: '/src/assets/images/tomatorice.jpg',
    imageAlt: 'Spiced South Indian Tomato Rice with curry leaves',
    pairing: 'Served with onion raita',
  },
  {
    id: 'tamarind-rice',
    name: 'Tamarind Rice',
    tamilName: 'புளி சாதம்',
    category: 'veg',
    dietary: 'veg',
    priceInr: 80,
    spiceLevel: 'Medium',
    regionNote: 'Veg · Temple-Style Puliyodarai',
    description:
      'Authentic Tamil Nadu puliyodarai tossed with slow-simmered tamarind pulikachal, roasted peanuts, sesame oil, and crisp curry leaves.',
    image: '/src/assets/images/tamarindrice.jpg',
    pairing: 'Great with Cauliflower Pakoda or Chicken Pakoda',
  },
  {
    id: 'coconut-rice',
    name: 'Coconut Rice',
    tamilName: 'தேங்காய் சாதம்',
    category: 'veg',
    dietary: 'veg',
    priceInr: 80,
    spiceLevel: 'Mild',
    regionNote: 'Veg · Aromatic Rice Variety',
    description:
      'Fluffy steamed rice tossed with freshly grated coconut, roasted cashews, urad dal, mustard seeds, and fragrant curry leaves.',
    image: '/src/assets/images/cocountmilkriceimage.jpg',
    imageAlt: 'South Indian Coconut Rice garnished with cashews and curry leaves',
    pairing: 'Pairs delightfully with Chicken 65 or Cauliflower Pakoda',
  },
  {
    id: 'bread-halwa',
    name: 'Bread Halwa',
    tamilName: 'பிரெட் அல்வா',
    category: 'veg',
    dietary: 'veg',
    priceInr: 40,
    spiceLevel: 'Mild',
    regionNote: 'Veg · Signature Sweet',
    description:
      'Rich, melt-in-the-mouth South Indian biryani-style Bread Halwa slow-cooked in pure ghee, milk, cardamom, and roasted cashews.',
    image: '/src/assets/images/breadhalwa.jpg',
    imageAlt: 'Traditional South Indian ghee Bread Halwa garnished with cashews in brass katori',
    pairing: 'Essential sweet finish to any Pasi Virundhu biryani meal',
  },
];
