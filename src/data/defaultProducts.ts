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
    image: '/src/assets/images/dish_nattu_kozhi_biryani_1795168067026.jpg',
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
    image: '/src/assets/images/dish_mutton_biryani_1795168067459.jpg',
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
    image: '/src/assets/images/dish_pepper_chicken_1795168066623.jpg',
    imageAlt: 'Crispy spiced Chicken 65 with fried curry leaves in cast-iron pan',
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
    image: '/src/assets/images/dish_chicken_biryani_1795168066872.jpg',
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
    image: '/src/assets/images/dish_chettinad_chicken_1795168067061.jpg',
    imageAlt: 'Homestyle chapathis on banana leaf paired with clay pot chicken curry',
    pairing: 'Complete single meal combo — 4 chapathis + hearty chicken curry',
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
    image: '',
    imageAlt: 'Traditional South Indian Coconut Milk Rice',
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
    image: '',
    imageAlt: 'Crispy South Indian Cauliflower Pakoda',
    pairing: 'Great crunchy companion for Coconut Milk Rice or Biryani',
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
    image: '',
    imageAlt: 'Traditional South Indian ghee Bread Halwa garnished with cashews',
    pairing: 'Essential sweet finish to any Pasi Virundhu biryani meal',
  },
];
