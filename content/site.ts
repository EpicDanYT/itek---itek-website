// ---------------------------------------------------------------
// EDIT THIS FILE to change business details, hours, or links.
// Nothing else needs to change. Redeploy after editing.
// ---------------------------------------------------------------

export const site = {
  name: "Itek Itek",
  legalName: "Itek Kita Sdn Bhd",
  tagline: "Let's take a quack!",

  phoneDisplay: "+60 12-698 7717",
  phoneE164: "+60126987717",
  whatsapp: "60126987717", // digits only, no +
  email: "itekkita@gmail.com",

  address: {
    unit: "LG1.11, KL Gateway Mall",
    street: "Jalan Kerinchi, Kampung Kerinchi",
    city: "59200 Kuala Lumpur",
    region: "Wilayah Persekutuan Kuala Lumpur",
    country: "Malaysia",
  },
  mapsQuery: "Itek Itek KL Gateway Mall, Jalan Kerinchi, 59200 Kuala Lumpur",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Itek+Itek+KL+Gateway+Mall&query_place_id=ChIJSddROFlJzDER22EVXq9F8Es",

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
    tiktok: "https://www.tiktok.com/@itek.itik",
  },

  // Online ordering (Oddle)
  orderUrl: "https://itekitek.oddle.me/en_MY",
} as const;

// Taken from the JAKIM certificate. Replace both when it is renewed (valid until 15 December 2028).
export const halalNumber = "JAKIM.700-2/3/2 083-10/2026";
export const halalCertificate = "/halal/itek-itek-halal-certificate.jpg";

// Corporate bento orders use their own WhatsApp number, as printed on the poster.
export const bento = {
  poster: "/bento/itek-itek-bento-menu.jpg",
  whatsapp: "60179711160",
  phoneDisplay: "017-971 1160",
  photos: ["/bento/bento-serving.jpg", "/bento/bento-prep.jpg", "/bento/bento-packed.jpg"],
} as const;

export const menuPdf = "/menu/itek-itek-menu.pdf";

// Dish photos, in the same order as `dishes` in content/i18n.ts.
export const signaturePhotos = [
  "/food/roasted-duck-platter.jpg",
  "/food/curry-roast-duck.jpg",
  "/food/curry-ccf.jpg",
  "/food/nasi-lemak-green.jpg",
];

// Food reviewers. Labels are in content/i18n.ts, in the same order.
export const videos = [
  { src: "/videos/review-family.mp4", poster: "/videos/review-family.jpg" },
  { src: "/videos/review-jomkita.mp4", poster: "/videos/review-jomkita.jpg" },
  { src: "/videos/review-tasting.mp4", poster: "/videos/review-tasting.jpg" },
  { src: "/videos/review-promo.mp4", poster: "/videos/review-promo.jpg" },
];

// The restaurant's own promotional clips.
export const promos = [
  { src: "/videos/promo-ducks-1.mp4", poster: "/videos/promo-ducks-1.jpg" },
  { src: "/videos/promo-ducks-2.mp4", poster: "/videos/promo-ducks-2.jpg" },
];

// Overall score on the Google listing. Check it now and then, and update it here.
export const googleRating = "4.4";

// Excerpts copied word for word from Itek Itek's Google reviews.
export const reviews = [
  { name: "Ahmad Azrai Ab Halim", text: "An absolute gem of a find! Food is sedap, it's very reasonably priced, and the variety is amazing." },
  { name: "Jessie Chan", text: "The FOOD is fantastic!" },
  { name: "SimRan Bhatt", text: "Love the restaurant atmosphere, the food was delicious and great hospitality." },
  { name: "Mohd Azizuddin Azree", text: "Neat packaging, large portions, all orders were correct, duck was tender, overall everything was delicious." },
  { name: "Andrew Koay", text: "Food is good as usual!" },
  { name: "Witra Widana", text: "Delicious food, clean place, Best." },
];

// Press coverage shown on the Media page. Dates and summaries are in content/i18n.ts.
export const press = [
  {
    outlet: "Vulcan Post",
    photo: "/food/press-gulai-duck.jpg",
    title: "In the spirit of muhibbah, she started a halal roast duck restaurant to cater to all M'sians",
    url: "https://vulcanpost.com/831232/itek-itik-malaysia-halal-roast-duck-restaurant-petaling-jaya/",
  },
];
