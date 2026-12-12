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
    "Itek Itek is a halal-certified roast duck restaurant at KL Gateway Mall, Kuala Lumpur. Signature roast duck, curry roast duck, Hainan kampung chicken, wanton mee and nasi lemak, made for every Malaysian family.",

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

  // Set once you have a domain, e.g. "https://itekitek.com"
  url: "",

  // Online ordering (Oddle)
  orderUrl: "https://itekitek.oddle.me/en_MY",

  // Downloadable PDF menu
  menuPdf: "/menu/itek-itek-menu.pdf",

  // Optional: paste a Web3Forms access key (free, 2 min at web3forms.com)
  // to make the feedback and takeaway forms send real emails.
  formAccessKey: "",
} as const;

// Mascot poses extracted from the brand pack.
export const mascot = {
  highFive: "/mascot/high-five.png",
  duo: "/mascot/duo.png",
  banner: "/mascot/banner.png",
  paddling: "/mascot/paddling.png",
};

// Real food photography, used on the home page poster and hero.
export const food = {
  hero: "/food/whole-duck-hanging.jpg",
  curryDuckBowl: "/food/curry-duck-bowl.jpg",
  curryDuckPour: "/food/curry-duck-pour.jpg",
  teochewDuckSliced: "/food/teochew-duck-sliced.jpg",
  teochewDuckWhole: "/food/teochew-duck-whole.jpg",
  valueSetC: "/food/value-set-c.jpg",
  curryCcf: "/food/curry-ccf.jpg",
  gulaiItikRice: "/food/gulai-itik-rice.jpg",
};

export const fullAddress = [
  site.address.unit,
  site.address.street,
  site.address.city,
  site.address.country,
].join(", ");
