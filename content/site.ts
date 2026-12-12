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
  { name: "Roasted Duck", photo: "/food/whole-duck-hanging.jpg", desc: "Our house speciality: a Chinese classic, marinated overnight and roasted until the skin is crisp." },
  { name: "Roasted Duck Curry", photo: "/food/curry-duck-bowl.jpg", desc: "Roast duck in our own Malaysian-style curry, fragrant and refreshing with a gentle note of lime." },
  { name: "Signature Curry Roast Duck Flat Rice Noodle", photo: "/food/curry-ccf.jpg", desc: "Silky flat rice noodles with our signature curry and roast duck, a pairing unique to Itek Itek." },
  { name: "Nasi Lemak Itik Gulai Lemak Cili Api", photo: "/food/gulai-itik-rice.jpg", desc: "Roast duck in authentic gulai lemak cili api, rich in flavour and made for rice." },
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
  { name: "Mohd Azizuddin Azree", text: "Neat packaging, large portions, all orders were correct, duck was tender, overall everything was delicious." },
  { name: "Andrew Koay", text: "Food is good as usual!" },
  { name: "Witra Widana", text: "Delicious food, clean place, Best." },
];
