// ---------------------------------------------------------------
// EDIT THIS FILE to change business details, hours, or links.
// Nothing else needs to change. Redeploy after editing.
// ---------------------------------------------------------------

export const site = {
  name: "Itek Itek",
  legalName: "Itek Kita Sdn Bhd",
  tagline: "Let's take a quack!",
  descriptor: "Halal roast duck, Malaysian Chinese kitchen",
  description:
    "Itek Itek is a halal-certified roast duck restaurant at KL Gateway Mall, Kuala Lumpur. Order our signature roast duck dishes online.",

  phoneDisplay: "+60 12-698 7717",
  phoneE164: "+60126987717",
  whatsapp: "60126987717", // digits only, no +

  address: {
    unit: "LG1.11, KL Gateway Mall",
    street: "Jalan Kerinchi, Kampung Kerinchi",
    city: "59200 Kuala Lumpur",
    region: "Wilayah Persekutuan Kuala Lumpur",
    country: "Malaysia",
  },
  mapsQuery: "Itek Itek KL Gateway Mall, Jalan Kerinchi, 59200 Kuala Lumpur",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Itek+Itek+KL+Gateway+Mall+Jalan+Kerinchi+Kuala+Lumpur",

  // Order matters: Monday first.
  hours: [
    { day: "Monday", open: "8:00 am", close: "10:00 pm" },
    { day: "Tuesday", open: "8:00 am", close: "10:00 pm" },
    { day: "Wednesday", open: "8:00 am", close: "10:00 pm" },
    { day: "Thursday", open: "8:00 am", close: "10:00 pm" },
    { day: "Friday", open: "8:00 am", close: "10:00 pm" },
    { day: "Saturday", open: "10:00 am", close: "10:00 pm" },
    { day: "Sunday", open: "10:00 am", close: "10:00 pm" },
  ],

  social: {
    instagram: "https://www.instagram.com/itekitek_/",
    facebook: "https://www.facebook.com/itekduck",
  },

  // Online ordering (Oddle)
  orderUrl: "https://itekitek.oddle.me/en_MY",
} as const;

export const halalNumber = "MS 1500 2 083-10/2026";

export const signatures = [
  { name: "Roasted Duck", photo: "/food/whole-duck-hanging.jpg", desc: "Marinated overnight, roasted till the skin crackles. The dish Itek Itek is built on." },
  { name: "Roasted Duck Curry", photo: "/food/curry-duck-bowl.jpg", desc: "Our roast duck finished in a thick, fragrant curry. Only here." },
  { name: "Signature Curry Chee Cheong Fun", photo: "/food/curry-ccf.jpg", desc: "Silky rice rolls under curry, topped with roast duck. A KL fusion original." },
  { name: "Nasi Lemak Itik Gulai Lemak Cili Api", photo: "/food/gulai-itik-rice.jpg", desc: "Authentic gulai lemak cili api with Roast Duck is a perfect combination." },
];

export const videos = [
  { src: "/videos/review-family.mp4", poster: "/videos/review-family.jpg", label: "A family meal at Itek Itek" },
  { src: "/videos/review-jomkita.mp4", poster: "/videos/review-jomkita.jpg", label: "Jomkita tries Itek Itek" },
];

// Excerpts copied word for word from Itek Itek's Google reviews.
export const reviews = [
  { name: "Ahmad Azrai Ab Halim", text: "An absolute gem of a find! Food is sedap, it's very reasonably priced, and the variety is amazing." },
  { name: "Jessie Chan", text: "The FOOD is fantastic!" },
  { name: "SimRan Bhatt", text: "Love the restaurant atmosphere, the food was delicious and great hospitality." },
  { name: "Mohd Azizuddin Azree", text: "Neat packaging, large portions, all orders were correct, duck was tender, overall everything was delicious.", note: "translated from Malay" },
  { name: "Carmen Nomad Life", text: "Delicious and affordable food!! I had chicken with rice. I can 100% recommend it.", note: "translated from German" },
  { name: "Witra Widana", text: "Delicious food, clean place, Best.", note: "translated from Indonesian" },
];
