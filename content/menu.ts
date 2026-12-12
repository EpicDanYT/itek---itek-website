// ---------------------------------------------------------------
// EDIT THIS FILE to change the menu. Prices are in RM.
// `rec: true` marks a chef's recommendation (shows a duck mark).
// For whole/half/quarter items use `sizes` instead of `price`.
// ---------------------------------------------------------------

export type MenuItem = {
  name: string;
  price?: number | string;
  sizes?: { label: string; price: number | string }[];
  note?: string;
  rec?: boolean;
  hot?: number | string;
  cold?: number | string;
};

export type MenuSection = {
  id: string;
  title: string;
  blurb?: string;
  items: MenuItem[];
  layout?: "default" | "drinks" | "sets";
};

const cut = (w: string, h: string, qt: string, qb: string) => [
  { label: "Whole", price: w },
  { label: "Half", price: h },
  { label: "Quarter top", price: qt },
  { label: "Quarter bottom", price: qb },
];

export const menu: MenuSection[] = [
  {
    id: "duck",
    title: "Duck",
    blurb: "The reason we exist. Roasted to order, halal-certified.",
    items: [
      { name: "Roasted Duck", sizes: cut("88", "46", "24", "26"), rec: true },
      { name: "Roasted Duck Curry", sizes: cut("96", "58", "28", "32"), rec: true },
      {
        name: "Gulai Roasted Duck",
        sizes: [
          { label: "Half", price: "58" },
          { label: "Quarter top", price: "28" },
          { label: "Quarter bottom", price: "32" },
        ],
        rec: true,
      },
      { name: "Teochew Braised Duck", sizes: cut("84", "44", "24", "26"), rec: true },
    ],
  },
  {
    id: "chicken",
    title: "Chicken",
    items: [
      { name: "Hainan Kampung Chicken", sizes: cut("66", "36", "16", "18"), rec: true },
      { name: "Premium Soy Sauce Kampung Chicken", sizes: cut("68", "38", "16.50", "18.50"), rec: true },
      { name: "Roasted Crispy Chicken", sizes: cut("66", "38", "16", "18"), rec: true },
    ],
  },
  {
    id: "rice",
    title: "Rice",
    items: [
      { name: "Roast Duck Rice", price: 18.8, rec: true },
      { name: "Gulai Itik Rice", price: 18.8, rec: true },
      { name: "Curry Roast Duck Rice", price: 18.5, rec: true },
      { name: "Thai Basil Roast Duck Rice", price: 16.8 },
      { name: "Hainan Kampung Chicken Rice", price: 16.8, rec: true },
      { name: "Roasted Chicken Rice", price: 16.8, rec: true },
      { name: "Smoked Drumstick Chicken Rice", price: 16.5, rec: true },
      { name: "Chicken Chop Rice", price: 15.8, rec: true },
    ],
  },
  {
    id: "noodles",
    title: "Noodles",
    items: [
      { name: "Roast Duck Wanton Mee", note: "Dry", price: 18.5, rec: true },
      { name: "Roast Duck Dry Curry Wanton Mee", price: 18.5, rec: true },
      { name: "BBQ Chicken Wanton Mee", note: "Dry", price: 15.8, rec: true },
      { name: "Roasted Chicken Wanton Mee", note: "Dry", price: 16.5 },
      { name: "Hainan Kampung Chicken Wanton Mee", note: "Dry", price: 16.5 },
      { name: "Signature Curry Chee Cheong Fun", price: 18.8, rec: true },
    ],
  },
  {
    id: "sets",
    title: "Value sets",
    layout: "sets",
    items: [
      {
        name: "Single Value Set A",
        note: "Roasted curry duck rice, 3 fried wanton, radish pickle, lettuce with oyster sauce, soup of the day, red sugar peanut mochi, ice lemon tea or sirup selasi",
        price: 26.8,
        rec: true,
      },
      {
        name: "Single Value Set B",
        note: "Roasted duck rice, deep-fried chicken skin, Teochew salted vegetable, bean sprouts, soup of the day, sago gula melaka pudding, ice lemon tea or sirup selasi",
        price: 25.8,
        rec: true,
      },
      {
        name: "Single Value Set C",
        note: "Hainan kampung chicken rice or roasted chicken rice, braised egg, Ipoh bean sprouts, deep-fried wanton, soup of the day, sago gula melaka pudding, jasmine tea or sirup selasi",
        price: 24.8,
        rec: true,
      },
      {
        name: "Set Couple",
        note: "Roasted duck rice + roasted duck wanton mee. Free sago gula melaka pudding.",
        price: 36.6,
        rec: true,
      },
      {
        name: "Set Bestie",
        note: "Roasted duck rice + signature curry chee cheong fun. Free sago gula melaka pudding.",
        price: 36.6,
        rec: true,
      },
      {
        name: "Set Buddy",
        note: "Roasted duck rice + Hainan kampung chicken rice. Free sago gula melaka pudding.",
        price: 34.8,
        rec: true,
      },
    ],
  },
  {
    id: "family",
    title: "Weekend family sets",
    blurb: "Available Saturday and Sunday.",
    layout: "sets",
    items: [
      {
        name: "Family Set 1",
        note: "Half roast duck, quarter Hainan chicken, lettuce, 4 nasi minyak, soup of the day, sirup or ice lemon tea, red sugar mochi",
        price: "94.90",
        rec: true,
      },
      {
        name: "Family Set 2",
        note: "Half roast duck, half roast duck curry, bean sprouts, deep-fried chicken skin, 4 nasi minyak, soup of the day, sirup or ice lemon tea, sago gula melaka pudding",
        price: "139.90",
      },
      {
        name: "Family Set 3",
        note: "Whole roast duck, half premium soy sauce chicken, lettuce, braised tofu pok, salted egg lotus root, 4 nasi minyak, soup of the day, sirup or ice lemon tea, sago gula melaka pudding",
        price: "175.50",
      },
    ],
  },
  {
    id: "breakfast",
    title: "Breakfast & tea time",
    blurb: "Weekdays from 8 am.",
    items: [
      { name: "Breaky Set A", note: "Nasi lemak chicken chop + kopi or teh", price: 15.8, rec: true },
      { name: "Breaky Set B", note: "Ipoh curry chee cheong fun + kopi or teh", price: 13.8, rec: true },
      { name: "Breaky Set C", note: "Hainan kaya butter bread + half-boiled kampung egg + kopi or teh", price: 9.8, rec: true },
      { name: "Half Boiled Kampung Egg", price: 3.8, rec: true },
      { name: "Toasted Egg Mayo Sandwich", price: 4.5, rec: true },
      { name: "Hainan Kaya Butter Bread", price: 3.8, rec: true },
      { name: "Nasi Lemak Panas", price: 5.5, rec: true },
      { name: "Nasi Lemak Chicken Chop", price: 9.5, rec: true },
      { name: "Nasi Lemak Itik Gulai Lemak Cili Api", price: 16.5 },
      { name: "Chee Cheong Fun Roast Duck", price: 6.8 },
      { name: "Chee Cheong Fun BBQ Chicken", price: 6 },
      { name: "Chee Cheong Fun Prawn", price: 8, rec: true },
      { name: "Ipoh Curry Chee Cheong Fun", price: 10.5, rec: true },
    ],
  },
  {
    id: "sides",
    title: "Sides",
    items: [
      { name: "Deep Fried Chicken Skin", price: 6.5, rec: true },
      { name: "Deep Fried Lotus Root with Salted Egg", price: 10.5, rec: true },
      { name: "Lettuce with Oyster Sauce", price: 8.5, rec: true },
      { name: "Bean Sprouts", price: 8.5, rec: true },
      { name: "Braised Egg", price: 6.5, rec: true },
      { name: "Braised Tofu Pok", price: 6.8 },
      { name: "Braised Chicken Feet", price: 10.5, rec: true },
      { name: "Salted Vegetable, Teochew style", price: 9.5, rec: true },
      { name: "Wanton Soup", price: 5.8 },
      { name: "Trio Roasted Duck Bun", price: 16.8, rec: true },
      { name: "Lemongrass Fish Ball", price: 8.8, rec: true },
      { name: "Nasi Minyak", price: 2.8 },
      { name: "Nasi Putih", price: 2.5 },
      { name: "Nasi Lemak", price: 2.8 },
      { name: "Wanton Mee, plain", price: 4.8 },
      { name: "Chee Cheong Fun, plain", price: 2.5 },
    ],
  },
  {
    id: "desserts",
    title: "Desserts",
    items: [
      { name: "Golden Nian Gao Ball", price: 6.3, rec: true },
      { name: "Red Sugar Mochi", price: 8, rec: true },
      { name: "Sago Gula Melaka Pudding", price: 4.8, rec: true },
      { name: "Peanut Sesame Ball", price: 5.5, rec: true },
    ],
  },
  {
    id: "drinks",
    title: "Drinks",
    layout: "drinks",
    items: [
      { name: "Hainan Kopi", hot: 4.5, cold: 5.8, rec: true },
      { name: "Hainan Kopi C", hot: 4.5, cold: 5.8 },
      { name: "Hainan Kopi O", hot: 4.3, cold: 5.5 },
      { name: "Teh Tarik", hot: 4.5, cold: 5.8, rec: true },
      { name: "Teh C", hot: 4.5, cold: 5.8 },
      { name: "Teh O", hot: 4.3, cold: 5.5 },
      { name: "Chocolate", hot: 4.5, cold: 5.8, rec: true },
      { name: "Soya Milk", hot: 5.9, cold: 7.5, rec: true },
      { name: "Soya Milk Ginger", hot: 6.9, cold: 8.5 },
      { name: "Lemon Tea", hot: 3.8, cold: 4.8 },
      { name: "Sirup Selasi", cold: 4.5 },
      { name: "Chrysanthemum Tea", cold: 4.2, rec: true },
      { name: "Jasmine Tea", cold: 4.2 },
      { name: "Red Date (Jujube)", hot: 4.8, rec: true },
      { name: "Ginger Tea", hot: 4.8 },
      { name: "Mocha", cold: 8.5 },
      { name: "Kopi Glass Jelly", cold: 8.5, rec: true },
      { name: "Chrysanthemum Peach Soda", cold: 6.8, rec: true },
      { name: "Jasmine Passion Soda", cold: 6.8 },
      { name: "Peach Soda", cold: 6.5, rec: true },
      { name: "Passion Soda", cold: 6.5, rec: true },
      { name: "Filtered Water (refill)", cold: 2.5 },
    ],
  },
];

export const signatures = [
  { name: "Roasted Duck", desc: "Marinated overnight, roasted till the skin crackles. The dish Itek Itek is built on.", price: "from RM24" },
  { name: "Roasted Duck Curry", desc: "Our roast duck finished in a thick, fragrant curry. Only here.", price: "from RM28" },
  { name: "Signature Curry Chee Cheong Fun", desc: "Silky rice rolls under curry, topped with roast duck. A KL fusion original.", price: "RM18.80" },
  { name: "Nasi Lemak Itik Gulai Lemak Cili Api", desc: "Authentic gulai lemak cili api with Roast Duck is a perfect combination.", price: "RM16.50" },
];
