// All visible wording, in English, Malay and Simplified Chinese.
// When you change one language, change the other two as well.

export const langs = ["en", "ms", "zh"] as const;
export type Lang = (typeof langs)[number];

export const htmlLang: Record<Lang, string> = { en: "en-MY", ms: "ms-MY", zh: "zh-Hans" };
export const langNames: Record<Lang, string> = { en: "EN", ms: "BM", zh: "中文" };

export const href = (lang: Lang, path: string) => (lang === "en" ? path : `/${lang}${path}`);

const en = {
  meta: {
    title: "Halal Roast Duck at KL Gateway Mall",
    description: "Itek Itek serves halal-certified roast duck at KL Gateway Mall, Kuala Lumpur. You can order our signature dishes online.",
    media: "Read how a family recipe led to Itek Itek's halal roast duck, then watch food reviewers try it and see what our guests say.",
    contact: "Message Itek Itek on WhatsApp, call us or visit us at KL Gateway Mall, Kuala Lumpur.",
    order: "You can order Itek Itek roast duck dishes online. We offer delivery and pick-up.",
    careers: "Itek Itek is always open to hiring new staff. Call or email us to ask about working at KL Gateway Mall.",
  },
  skip: "Skip to content",
  nav: { story: "Our story", signatures: "Signatures", menu: "Menu", media: "Media", careers: "Careers", contact: "Contact us", order: "Order online", language: "Language" },
  hero: {
    title: "Halal roast duck for everyone",
    body: "We roast our duck fresh throughout the day using a recipe more than 30 years old. Each serving brings you crisp skin and succulent meat.",
    photo: "Whole roast duck over glowing charcoal",
    halal: "Malaysia halal certification logo",
    certText: "JAKIM halal certified",
    certLink: "View halal certificate",
  },
  signatures: "Our signatures",
  popular: "Most popular",
  fullMenu: "View full menu (PDF)",
  dishes: [
    {
      name: "Roasted Duck",
      headline: "Over 30 Years of Heritage, Perfected in Every Bite.",
      paragraphs: [
        "Crafted from a treasured recipe passed down for over 30 years, our signature duck is carefully marinated for 24 hours, allowing the flavours to penetrate deep into the meat. Each duck undergoes a meticulous skin-drying process before being freshly roasted daily to achieve its beautiful golden-brown, crispy skin.",
        "With every bite, discover the irresistible contrast of crispy skin, tender juicy meat and rich, aromatic flavours.",
        "More than just a roast duck, it is a taste of tradition, dedication and love — best enjoyed together with the people who matter most.",
      ],
    },
    {
      name: "Roasted Duck Curry",
      headline: "An Unexpected Combination, An Unforgettable Taste.",
      paragraphs: [
        "A rare and innovative creation that brings together authentic Chinese roast duck and the vibrant flavours of Malaysian curry.",
        "Our specially developed homemade curry recipe is carefully crafted to complement the rich, savoury flavours of our signature roast duck. Every spice and ingredient is thoughtfully balanced, finished with a refreshing touch of lime.",
        "From the very first bite, the succulent roast duck and aromatic curry awaken your palate, refresh your taste buds and stimulate your appetite, leaving you craving another mouthful.",
        "A truly distinctive creation by ITEK ITEK — a combination you never knew you needed until you tasted it.",
      ],
    },
    {
      name: "Signature Curry Roast Duck Flat Rice Noodle",
      headline: "A Bowl of Comfort with an Extraordinary Twist.",
      paragraphs: [
        "Inspired by our signature roast duck curry, we bring together silky-smooth flat rice noodle, succulent roast duck and our specially crafted aromatic curry.",
        "The soft, delicate rice noodles absorb the richness of the curry, while every slice of roast duck adds a burst of savoury goodness. Finished with crispy golden toppings, every mouthful delivers a delightful balance of flavours and textures.",
        "Familiar yet extraordinary, comforting yet exciting — a delicious innovation that brings the best of Chinese and Malaysian flavours into one satisfying bowl.",
      ],
    },
    {
      name: "Nasi Lemak Itik Gulai Lemak Cili Api",
      headline: "A Recipe from Nenek, Reimagined for Generations.",
      paragraphs: [
        "Behind this extraordinary dish lies a treasured traditional gulai lemak cili api recipe dating back to the 1950s, generously shared with us by a nenek.",
        "Inspired by its authentic flavours, our founder envisioned pairing this traditional Malay recipe with our signature Chinese roast duck. The result was a surprisingly harmonious combination that celebrates the richness of Malaysia's diverse culinary heritage.",
        "The creamy coconut milk, fiery bird's eye chillies and savoury roast duck create an irresistible explosion of flavours. Paired with fragrant nasi lemak, crispy anchovies, peanuts, egg, cucumber and sambal, every bite is rich, comforting and deeply satisfying.",
        "Two culinary traditions, one extraordinary dish — a true expression of ITEK ITEK's belief that Two Are Better Than One.",
      ],
    },
  ],
  reviews: { title: "Customer reviews", stars: "5 out of 5 stars", link: "Google review", rating: "Rated {score} out of 5 on Google" },
  story: {
    photo: "Inside our restaurant at KL Gateway Mall",
    title: "Our story",
    paragraphs: [
      "Many people ask us, why is our brand called ITEK ITEK?",
      "The answer is simple. ITEK ITEK is built on the belief that 2 are better than 1.",
      "The name \"ITEK ITEK\" represents two ducks walking side by side. It symbolizes togetherness, family, friendship, teamwork, partnership, and community. In life, none of us are meant to walk alone.",
      "When one is tired, the other encourages.\nWhen one is weak, the other supports.\nWhen life gets heavy, we carry it together.",
      "That's why our brand message is *\"Two Are Better Than One.\"*",
      "At ITEK ITEK, we believe food is more than just eating. Food brings people together. It creates conversations, strengthens relationships, and creates memories around the dining table.",
      "Our vision is to build Malaysia's most trusted halal roast duck brand, bringing people together through authentic food, strong values, and meaningful experiences.",
      "Our mission is to serve great halal roast duck, build a culture of teamwork and excellence, and create a business that benefits our customers, team members, partners, and future generations.",
      "Because at ITEK ITEK, food is meant to be shared, and everything is better together.",
    ],
  },
  visit: { title: "Visit us", photo: "Our restaurant at KL Gateway Mall", whatsapp: "WhatsApp us", directions: "Directions", map: "Map to Itek Itek at KL Gateway Mall" },
  media: {
    title: "In the media",
    read: "Read the article",
    videos: "Watch the reviews",
    videoLabels: ["A family meal at Itek Itek", "Jomkita tries Itek Itek", "A tasting at KL Gateway Mall", "A visit and Wednesday offer"],
    promos: "Our videos",
    promoLabels: ["Itek Itek duck mascots, part 1", "Itek Itek duck mascots, part 2"],
    press: [{ date: "June 2023", summary: "Malay friends told founder Mandy Tong how hard they found it to get halal roast duck, so she turned to her mother's recipe from a Pudu market stall. Claudia Khaw tells the story of our earlier Damansara Jaya restaurant and its aim of bringing all Malaysians to one table." }],
  },
  careers: { title: "Join our team", body: "We welcome applications from people who would like to join our team, and we consider new applicants throughout the year. Please send your resume to us by email. You are also welcome to call us about current openings.", apply: "Send your resume", subject: "Job application", teamPhoto: "Itek Itek team members celebrating a birthday", call: "Call", email: "Email", photo: "Itek Itek staff packing meal sets", valuesTitle: "Our core values", valuesIntro: "Our four values spell ITEK, and we look for them in everyone who joins the team.", values: [{"word": "Intuitive", "text": "Notice what customers and colleagues need, and act early."}, {"word": "Teamwork", "text": "Help one another and share the workload."}, {"word": "Excellent", "text": "Keep a high standard in food, service and hygiene."}, {"word": "Kick Start With Joy", "text": "Begin each day in good spirits, and smile and laugh more."}], whyTitle: "Why join us", why: [{"title": "Structured training", "text": "You start with orientation and halal training, then learn your station with a senior team member over your first four weeks."}, {"title": "Room to grow", "text": "As we open more outlets, reliable and skilled team members receive priority for new opportunities."}, {"title": "Statutory benefits", "text": "We pay salaries monthly, contribute to EPF, SOCSO and EIS, and provide leave under the Employment Act 1955."}, {"title": "A supportive team", "text": "Your outlet manager and HR representative are there to help if difficulties affect your work."}] },
  bento: { title: "Corporate bento", body: "We prepare bento sets for offices, meetings, training sessions and events, from RM16.80 per pack. The minimum order is 15 packs, and we deliver across the Klang Valley with charges that vary by location. Send us your date, number of packs and bento numbers on WhatsApp.", order: "Order on WhatsApp", view: "View bento menu", alt: "Itek Itek corporate bento menu, from RM16.80 per pack", message: "Hello Itek Itek, I would like to order corporate bento.", photos: ["Staff serving rice into bento sets", "Rows of bento sets being prepared", "Packed bento sets ready for delivery"] },
  contact: {
    title: "Contact us",
    lead: "Choose a topic below to send us a message on WhatsApp.",
    visit: "Visit or call",
    enquiries: [
      { label: "General question", message: "Hello Itek Itek, I have a question." },
      { label: "Share feedback", message: "Hello Itek Itek, I would like to share some feedback." },
      { label: "Media and partnerships", message: "Hello Itek Itek, I have a media or partnership enquiry." },
    ],
  },
  order: { title: "Order online", open: "Open full-screen e-shop", frame: "Itek Itek e-shop" },
  footer: {
    blurb: "We serve halal roast duck to Malaysians from all backgrounds. Our table welcomes families, friends and colleagues who enjoy sharing a meal.",
    find: "Find us",
    directions: "Get directions",
    hours: "Opening hours",
    certified: "Itek Itek is a halal-certified restaurant.",
  },
  days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
};

export type Dict = typeof en;

const ms: Dict = {
  meta: {
    title: "Itik Panggang Halal di KL Gateway Mall",
    description: "Itek Itek menghidangkan itik panggang yang disahkan halal di KL Gateway Mall, Kuala Lumpur. Anda boleh memesan hidangan istimewa kami secara dalam talian.",
    media: "Baca bagaimana resipi keluarga membawa kepada itik panggang halal Itek Itek, tonton pengulas makanan mencubanya dan lihat kata pelanggan kami.",
    contact: "Hantar mesej kepada Itek Itek di WhatsApp, hubungi kami atau kunjungi kami di KL Gateway Mall, Kuala Lumpur.",
    order: "Anda boleh memesan hidangan itik panggang Itek Itek secara dalam talian. Kami menawarkan penghantaran dan ambil sendiri.",
    careers: "Itek Itek sentiasa mengalu-alukan pekerja baharu. Hubungi atau e-mel kami untuk bertanya tentang kerja di KL Gateway Mall.",
  },
  skip: "Langkau ke kandungan",
  nav: { story: "Kisah kami", signatures: "Istimewa", menu: "Menu", media: "Media", careers: "Kerjaya", contact: "Hubungi kami", order: "Pesan online", language: "Bahasa" },
  hero: {
    title: "Itik panggang halal untuk semua",
    body: "Kami memanggang itik segar sepanjang hari menggunakan resipi yang berusia lebih 30 tahun. Setiap hidangan memberikan anda kulit yang rangup dan isi yang berjus.",
    photo: "Seekor itik panggang di atas bara arang",
    halal: "Logo pensijilan halal Malaysia",
    certText: "Disahkan halal oleh JAKIM",
    certLink: "Lihat sijil halal",
  },
  signatures: "Hidangan istimewa",
  popular: "Paling popular",
  fullMenu: "Lihat menu penuh (PDF, Inggeris dan Cina)",
  dishes: [
    {
      name: "Itik Panggang",
      headline: "Warisan Lebih 30 Tahun, Disempurnakan dalam Setiap Gigitan.",
      paragraphs: [
        "Dihasilkan daripada resipi berharga yang diwarisi lebih 30 tahun, itik istimewa kami diperap dengan teliti selama 24 jam supaya perisanya meresap jauh ke dalam daging. Setiap itik melalui proses pengeringan kulit yang rapi sebelum dipanggang segar setiap hari sehingga kulitnya garing dan berwarna perang keemasan.",
        "Dalam setiap gigitan, nikmati gabungan kulit yang garing, daging yang lembut dan berjus serta perisa yang kaya dan harum.",
        "Lebih daripada sekadar itik panggang, ia membawa rasa tradisi, dedikasi dan kasih sayang — paling nikmat dikongsi bersama insan yang paling bermakna.",
      ],
    },
    {
      name: "Kari Itik Panggang",
      headline: "Gabungan yang Tidak Disangka, Rasa yang Sukar Dilupakan.",
      paragraphs: [
        "Sebuah ciptaan unik dan inovatif yang menggabungkan itik panggang Cina yang asli dengan perisa kari Malaysia yang rancak.",
        "Resipi kari buatan sendiri kami dibangunkan khas untuk melengkapkan perisa itik panggang istimewa kami yang kaya dan lazat. Setiap rempah dan bahan diimbangkan dengan teliti, lalu disudahi dengan sentuhan limau nipis yang menyegarkan.",
        "Sejak gigitan pertama, itik panggang yang berjus dan kari yang harum membangkitkan deria rasa dan menambah selera, membuatkan anda mahu sesuap lagi.",
        "Ciptaan tersendiri daripada ITEK ITEK — gabungan yang anda tidak sangka anda perlukan sehingga anda merasainya.",
      ],
    },
    {
      name: "Mi Beras Leper Kari Itik Panggang Istimewa",
      headline: "Semangkuk Keselesaan dengan Kelainan yang Luar Biasa.",
      paragraphs: [
        "Diilhamkan oleh kari itik panggang istimewa kami, kami menggabungkan mi beras leper yang lembut dan licin, itik panggang yang berjus serta kari harum hasil resipi khas kami.",
        "Mi beras yang lembut menyerap kepekatan kari, manakala setiap hirisan itik panggang menambah kelazatan. Disudahi dengan hiasan rangup keemasan, setiap suapan menawarkan keseimbangan perisa dan tekstur yang menyenangkan.",
        "Biasa tetapi luar biasa, menenangkan tetapi mengujakan — inovasi lazat yang membawa perisa terbaik Cina dan Malaysia ke dalam semangkuk hidangan yang memuaskan.",
      ],
    },
    {
      name: "Nasi Lemak Itik Gulai Lemak Cili Api",
      headline: "Resipi Daripada Nenek, Ditafsir Semula untuk Generasi Seterusnya.",
      paragraphs: [
        "Di sebalik hidangan istimewa ini terdapat resipi tradisional gulai lemak cili api yang berharga sejak tahun 1950-an, yang dikongsi dengan murah hati oleh seorang nenek.",
        "Terilham oleh perisa aslinya, pengasas kami membayangkan resipi tradisional Melayu ini digandingkan dengan itik panggang Cina istimewa kami. Hasilnya ialah gabungan yang serasi di luar jangkaan, yang meraikan kekayaan warisan masakan Malaysia yang pelbagai.",
        "Santan yang berkrim, cili api yang pedas dan itik panggang yang lazat menghasilkan letusan perisa yang menggoda. Dihidangkan bersama nasi lemak yang wangi, ikan bilis rangup, kacang tanah, telur, timun dan sambal, setiap gigitan terasa kaya, menyelerakan dan amat memuaskan.",
        "Dua tradisi masakan, satu hidangan luar biasa — gambaran sebenar pegangan ITEK ITEK bahawa Berdua Lebih Baik daripada Seorang.",
      ],
    },
  ],
  reviews: { title: "Ulasan pelanggan", stars: "5 daripada 5 bintang", link: "Ulasan Google", rating: "Dinilai {score} daripada 5 di Google" },
  story: {
    photo: "Ruang dalam restoran kami di KL Gateway Mall",
    title: "Kisah kami",
    paragraphs: [
      "Ramai yang bertanya kepada kami, mengapa jenama kami dinamakan ITEK ITEK?",
      "Jawapannya mudah. ITEK ITEK dibina atas kepercayaan bahawa 2 lebih baik daripada 1.",
      "Nama \"ITEK ITEK\" mewakili dua ekor itik yang berjalan seiringan. Ia melambangkan kebersamaan, keluarga, persahabatan, kerja berpasukan, perkongsian dan komuniti. Dalam hidup ini, tiada seorang pun daripada kita ditakdirkan untuk berjalan sendirian.",
      "Apabila seorang letih, yang lain memberi semangat.\nApabila seorang lemah, yang lain menyokong.\nApabila hidup terasa berat, kita memikulnya bersama.",
      "Sebab itulah mesej jenama kami ialah *\"Berdua Lebih Baik Daripada Seorang.\"*",
      "Di ITEK ITEK, kami percaya makanan bukan sekadar untuk dimakan. Makanan menyatukan orang. Ia mencetuskan perbualan, mengeratkan hubungan dan mencipta kenangan di meja makan.",
      "Visi kami ialah membina jenama itik panggang halal yang paling dipercayai di Malaysia, yang menyatukan orang ramai melalui makanan asli, nilai yang teguh dan pengalaman yang bermakna.",
      "Misi kami ialah menghidangkan itik panggang halal yang hebat, membina budaya kerja berpasukan dan kecemerlangan, serta mewujudkan perniagaan yang memberi manfaat kepada pelanggan, ahli pasukan, rakan kongsi dan generasi akan datang.",
      "Kerana di ITEK ITEK, makanan adalah untuk dikongsi, dan segalanya lebih baik apabila bersama.",
    ],
  },
  visit: { title: "Kunjungi kami", photo: "Restoran kami di KL Gateway Mall", whatsapp: "WhatsApp kami", directions: "Arah perjalanan", map: "Peta ke Itek Itek di KL Gateway Mall" },
  media: {
    title: "Liputan media",
    read: "Baca artikel (Bahasa Inggeris)",
    videos: "Tonton ulasan",
    videoLabels: ["Santapan keluarga di Itek Itek", "Jomkita mencuba Itek Itek", "Sesi mencuba di KL Gateway Mall", "Lawatan dan promosi hari Rabu"],
    promos: "Video kami",
    promoLabels: ["Maskot itik Itek Itek, bahagian 1", "Maskot itik Itek Itek, bahagian 2"],
    press: [{ date: "Jun 2023", summary: "Rakan-rakan Melayu memberitahu pengasas Mandy Tong betapa sukarnya mencari itik panggang halal, lalu beliau menggunakan resipi ibunya dari gerai di Pasar Pudu. Claudia Khaw menceritakan kisah restoran terdahulu kami di Damansara Jaya dan hasratnya menyatukan semua rakyat Malaysia di satu meja." }],
  },
  careers: { title: "Sertai pasukan kami", body: "Kami mengalu-alukan permohonan daripada mereka yang ingin menyertai pasukan kami, dan kami mempertimbangkan pemohon baharu sepanjang tahun. Sila hantar resume anda kepada kami melalui e-mel. Anda juga boleh menghubungi kami untuk bertanya tentang kekosongan semasa.", apply: "Hantar resume anda", subject: "Permohonan kerja", teamPhoto: "Pasukan Itek Itek meraikan hari lahir", call: "Telefon", email: "E-mel", photo: "Kakitangan Itek Itek menyediakan set makanan", valuesTitle: "Nilai teras kami", valuesIntro: "Empat nilai kami membentuk perkataan ITEK, dan kami mencarinya dalam setiap orang yang menyertai pasukan.", values: [{"word": "Intuitive", "text": "Peka terhadap keperluan pelanggan dan rakan sekerja, dan bertindak awal."}, {"word": "Teamwork", "text": "Saling membantu dan berkongsi beban kerja."}, {"word": "Excellent", "text": "Menjaga standard yang tinggi dalam makanan, layanan dan kebersihan."}, {"word": "Kick Start With Joy", "text": "Memulakan setiap hari dengan ceria, dan lebih banyak senyum dan ketawa."}], whyTitle: "Mengapa sertai kami", why: [{"title": "Latihan tersusun", "text": "Anda bermula dengan orientasi dan latihan halal, kemudian mempelajari stesen anda bersama ahli pasukan kanan sepanjang empat minggu pertama."}, {"title": "Peluang berkembang", "text": "Apabila kami membuka lebih banyak cawangan, ahli pasukan yang mahir dan boleh diharap diberi keutamaan untuk peluang baharu."}, {"title": "Faedah berkanun", "text": "Kami membayar gaji setiap bulan, mencarum KWSP, PERKESO dan SIP, serta memberi cuti mengikut Akta Kerja 1955."}, {"title": "Pasukan yang menyokong", "text": "Pengurus cawangan dan wakil HR sedia membantu jika anda menghadapi kesukaran yang menjejaskan kerja."}] },
  bento: { title: "Bento korporat", body: "Kami menyediakan set bento untuk pejabat, mesyuarat, sesi latihan dan majlis, bermula RM16.80 sepek. Pesanan minimum ialah 15 pek, dan kami menghantar ke seluruh Lembah Klang dengan caj mengikut lokasi. Hantar tarikh, jumlah pek dan nombor bento pilihan anda melalui WhatsApp.", order: "Pesan melalui WhatsApp", view: "Lihat menu bento (Bahasa Inggeris)", alt: "Menu bento korporat Itek Itek, bermula RM16.80 sepek", message: "Helo Itek Itek, saya ingin memesan bento korporat.", photos: ["Kakitangan mengisi nasi ke dalam set bento", "Deretan set bento yang sedang disediakan", "Set bento yang sudah dibungkus untuk dihantar"] },
  contact: {
    title: "Hubungi kami",
    lead: "Pilih topik di bawah untuk menghantar mesej kepada kami di WhatsApp.",
    visit: "Kunjungi atau telefon",
    enquiries: [
      { label: "Pertanyaan umum", message: "Helo Itek Itek, saya ada soalan." },
      { label: "Kongsi maklum balas", message: "Helo Itek Itek, saya ingin berkongsi maklum balas." },
      { label: "Media dan kerjasama", message: "Helo Itek Itek, saya ada pertanyaan tentang media atau kerjasama." },
    ],
  },
  order: { title: "Pesan online", open: "Buka e-kedai skrin penuh", frame: "E-kedai Itek Itek" },
  footer: {
    blurb: "Kami menghidangkan itik panggang halal kepada rakyat Malaysia daripada semua latar belakang. Meja kami mengalu-alukan keluarga, rakan dan rakan sekerja yang gemar makan bersama.",
    find: "Cari kami",
    directions: "Dapatkan arah",
    hours: "Waktu operasi",
    certified: "Itek Itek ialah restoran yang disahkan halal.",
  },
  days: ["Isn", "Sel", "Rab", "Kha", "Jum", "Sab", "Ahd"],
};

const zh: Dict = {
  meta: {
    title: "KL Gateway Mall 清真烧鸭",
    description: "Itek Itek 在吉隆坡 KL Gateway Mall 供应清真认证烧鸭。您可以在线订购我们的招牌菜。",
    media: "了解家传配方如何成就 Itek Itek 清真烧鸭，观看美食评论者试吃，并查看顾客评价。",
    contact: "通过 WhatsApp 联系 Itek Itek、致电我们，或亲临吉隆坡 KL Gateway Mall。",
    order: "您可以在线订购 Itek Itek 烧鸭菜肴，我们提供外送和自取服务。",
    careers: "Itek Itek 长期招聘新员工。欢迎致电或发送电邮，了解在 KL Gateway Mall 的工作机会。",
  },
  skip: "跳到正文",
  nav: { story: "品牌故事", signatures: "招牌菜", menu: "菜单", media: "媒体报道", careers: "招聘", contact: "联系我们", order: "在线订购", language: "语言" },
  hero: {
    title: "人人可享的清真烧鸭",
    body: "我们沿用超过30年的配方，全天新鲜烧制鸭肉。每一份都皮脆肉嫩。",
    photo: "炭火上的整只烧鸭",
    halal: "马来西亚清真认证标志",
    certText: "JAKIM 清真认证",
    certLink: "查看清真证书",
  },
  signatures: "招牌菜",
  popular: "最受欢迎",
  fullMenu: "查看完整菜单（PDF，中英对照）",
  dishes: [
    {
      name: "烧鸭",
      headline: "逾 30 年传承，每一口都恰到好处。",
      paragraphs: [
        "我们的招牌烧鸭源自传承逾 30 年的珍贵配方，经过 24 小时精心腌制，让味道深深渗入肉中。每只鸭都经过细致的风干处理，再每日新鲜烧制，成就金黄香脆的外皮。",
        "每一口，都能尝到香脆外皮与鲜嫩多汁鸭肉的诱人对比，以及浓郁的香气。",
        "它不只是一只烧鸭，更是传统、用心与爱的味道——最适合与最重要的人一起分享。",
      ],
    },
    {
      name: "咖喱烧鸭",
      headline: "意想不到的组合，令人难忘的滋味。",
      paragraphs: [
        "一道少见的创新佳肴，将地道中式烧鸭与马来西亚咖喱的浓郁风味结合在一起。",
        "我们特别研制的自家咖喱配方，用来衬托招牌烧鸭的醇厚咸香。每一种香料和食材都经过用心调配，最后以清新的青柠点缀。",
        "从第一口开始，多汁的烧鸭与香浓的咖喱便唤醒味蕾、打开胃口，让人忍不住再来一口。",
        "ITEK ITEK 的独特创作——尝过之后，您才知道原来少不了它。",
      ],
    },
    {
      name: "招牌咖喱烧鸭长粉",
      headline: "一碗暖心美味，带来非凡惊喜。",
      paragraphs: [
        "以我们的招牌咖喱烧鸭为灵感，我们将滑嫩的长粉、多汁的烧鸭和特制香浓咖喱结合在一起。",
        "柔软细滑的长粉吸满咖喱的浓郁滋味，每一片烧鸭都增添咸香。再撒上金黄酥脆的配料，每一口都有丰富而均衡的味道与口感。",
        "熟悉又不平凡，暖心又带来惊喜——一道美味的创新，把中式与马来西亚风味的精华盛进一碗。",
      ],
    },
    {
      name: "小辣椒椰浆鸭配椰浆饭",
      headline: "来自 Nenek 的食谱，为世代重新演绎。",
      paragraphs: [
        "这道非凡佳肴的背后，是一份可追溯至 1950 年代的传统 gulai lemak cili api（黄姜小辣椒椰浆咖喱）珍贵食谱，由一位 nenek（马来奶奶）慷慨分享给我们。",
        "受其地道风味启发，我们的创办人构想将这道传统马来食谱与招牌中式烧鸭搭配。成果出奇地和谐，展现了马来西亚多元饮食传统的丰富内涵。",
        "香滑的椰浆、火辣的小辣椒与咸香的烧鸭，带来令人难以抗拒的味觉冲击。配上芳香的椰浆饭、香脆江鱼仔、花生、鸡蛋、黄瓜和参巴酱，每一口都浓郁、暖心又满足。",
        "两种饮食传统，一道非凡佳肴——真切体现了 ITEK ITEK 的信念：两个总比一个好。",
      ],
    },
  ],
  reviews: { title: "顾客评价", stars: "五星评价", link: "Google 评价", rating: "Google 评分 {score}（满分 5 分）" },
  story: {
    photo: "我们位于 KL Gateway Mall 的餐厅内部",
    title: "品牌故事",
    paragraphs: [
      "很多人问我们，为什么我们的品牌叫 ITEK ITEK？",
      "答案很简单。ITEK ITEK 建立在一个信念之上：两个总比一个好。",
      "“ITEK ITEK”这个名字代表两只并肩同行的鸭子，象征团结、家庭、友情、团队合作、伙伴关系和社区。人生路上，没有人应该独自前行。",
      "当一个人累了，另一个给予鼓励。\n当一个人软弱时，另一个给予支持。\n当生活沉重时，我们一起分担。",
      "因此，我们的品牌理念是*“两个总比一个好”*。",
      "在 ITEK ITEK，我们相信食物不只是用来吃的。食物让人相聚，打开话匣子，增进感情，并在餐桌上留下回忆。",
      "我们的愿景是打造马来西亚最值得信赖的清真烧鸭品牌，通过地道美食、坚定的价值观和有意义的体验，让人们相聚在一起。",
      "我们的使命是呈献美味的清真烧鸭，建立团队合作与追求卓越的文化，并打造一个让顾客、团队成员、合作伙伴和后代都受益的事业。",
      "因为在 ITEK ITEK，美食值得分享，一切在一起会更好。",
    ],
  },
  visit: { title: "欢迎光临", photo: "我们位于 KL Gateway Mall 的餐厅", whatsapp: "WhatsApp 联系", directions: "路线导航", map: "前往 KL Gateway Mall Itek Itek 的地图" },
  media: {
    title: "媒体报道",
    read: "阅读原文（英文）",
    videos: "观看食评",
    videoLabels: ["一家人在 Itek Itek 用餐", "Jomkita 试吃 Itek Itek", "KL Gateway Mall 试吃", "到访与星期三优惠"],
    promos: "品牌视频",
    promoLabels: ["Itek Itek 鸭子吉祥物（一）", "Itek Itek 鸭子吉祥物（二）"],
    press: [{ date: "2023年6月", summary: "马来朋友告诉创办人 Mandy Tong，清真烧鸭很难找到，于是她沿用母亲在半山芭（Pudu）巴刹摊位的配方。Claudia Khaw 讲述了我们早前在 Damansara Jaya 的餐厅，以及让各族马来西亚人同桌用餐的心愿。" }],
  },
  careers: { title: "加入我们的团队", body: "我们欢迎有意加入团队的人士应聘，全年接受新的申请。请通过电子邮件将您的简历发送给我们。您也可以致电查询目前的空缺。", apply: "发送简历", subject: "求职申请", teamPhoto: "Itek Itek 团队成员一起庆祝生日", call: "电话", email: "电邮", photo: "Itek Itek 员工正在打包套餐", valuesTitle: "核心价值", valuesIntro: "我们的四项价值观组成 ITEK，我们希望每位新成员都能体现它们。", values: [{"word": "Intuitive", "text": "敏锐察觉顾客和同事的需要，并及早行动。"}, {"word": "Teamwork", "text": "互相帮助，分担工作。"}, {"word": "Excellent", "text": "在食物、服务和卫生上保持高标准。"}, {"word": "Kick Start With Joy", "text": "以愉快的心情开始每一天，多微笑、多欢笑。"}], whyTitle: "为什么加入我们", why: [{"title": "系统化培训", "text": "您将先参加入职介绍和清真培训，然后在最初四周跟随资深同事学习岗位技能。"}, {"title": "成长空间", "text": "随着我们开设更多分店，可靠且熟练的团队成员将优先获得新机会。"}, {"title": "法定福利", "text": "我们按月发薪，缴纳 EPF、SOCSO 和 EIS，并依照《1955 年雇佣法令》提供假期。"}, {"title": "互相支持的团队", "text": "如果遇到影响工作的困难，分店经理和人力资源代表会为您提供帮助。"}] },
  bento: { title: "企业便当", body: "我们为办公室、会议、培训和活动准备便当套餐，每份 RM16.80 起。最低订购量为 15 份，配送范围覆盖巴生谷，运费视地点而定。请通过 WhatsApp 发送日期、份数和便当编号给我们。", order: "通过 WhatsApp 订购", view: "查看便当菜单（英文）", alt: "Itek Itek 企业便当菜单，每份 RM16.80 起", message: "您好 Itek Itek，我想订购企业便当。", photos: ["员工正在为便当盛饭", "正在准备中的一排排便当", "打包完毕、准备配送的便当"] },
  contact: {
    title: "联系我们",
    lead: "请选择以下主题，通过 WhatsApp 给我们发送信息。",
    visit: "到店或致电",
    enquiries: [
      { label: "一般咨询", message: "您好 Itek Itek，我有一个问题想咨询。" },
      { label: "意见反馈", message: "您好 Itek Itek，我想分享一些意见。" },
      { label: "媒体与合作", message: "您好 Itek Itek，我想洽谈媒体或合作事宜。" },
    ],
  },
  order: { title: "在线订购", open: "全屏打开网店", frame: "Itek Itek 网店" },
  footer: {
    blurb: "我们为各族马来西亚人供应清真烧鸭，欢迎家人、朋友和同事前来同桌用餐。",
    find: "地址",
    directions: "查看路线",
    hours: "营业时间",
    certified: "Itek Itek 是清真认证餐厅。",
  },
  days: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
};

export const dict: Record<Lang, Dict> = { en, ms, zh };
