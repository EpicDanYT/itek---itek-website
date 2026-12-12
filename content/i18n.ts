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
    { name: "Roasted Duck", desc: "We marinate this Chinese classic overnight and roast it until the skin turns crisp. It remains the centre of our kitchen." },
    { name: "Roasted Duck Curry", desc: "We prepare our own Malaysian-style curry sauce for this roast duck. A measure of lime gives it a fragrant, refreshing finish." },
    { name: "Signature Curry Roast Duck Flat Rice Noodle", desc: "We serve silky flat rice noodles with our signature curry and roast duck. Our kitchen created this pairing for Itek Itek." },
    { name: "Nasi Lemak Itik Gulai Lemak Cili Api", desc: "We pair our roast duck with an authentic gulai lemak cili api sauce. Its rich, savoury flavour goes well with extra rice." },
  ],
  reviews: { title: "Customer reviews", stars: "5 out of 5 stars", link: "Google review", rating: "Rated {score} out of 5 on Google" },
  story: {
    photo: "Inside our restaurant at KL Gateway Mall",
    title: "Our story",
    paragraphs: [
      "We named our restaurant ITEK ITEK because two are better than one. Two ducks walking side by side remind us of family, friendship and teamwork, where people encourage one another and share the load. We bring that spirit to every meal we serve.",
      "Our vision is to build Malaysia's most trusted halal roast duck brand. We work towards it with authentic food, high standards and care for our customers, team members and partners.",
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
  careers: { title: "Join our team", body: "We welcome applications from people who would like to join our team, and we consider new applicants throughout the year. Please send your resume to us by email. You are also welcome to call us about current openings.", apply: "Send your resume", subject: "Job application", teamPhoto: "Itek Itek team members celebrating a birthday", call: "Call", email: "Email", photo: "Itek Itek staff packing meal sets" },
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
    { name: "Itik Panggang", desc: "Kami memerap hidangan klasik Cina ini semalaman dan memanggangnya sehingga kulitnya rangup. Ia kekal sebagai tunjang dapur kami." },
    { name: "Kari Itik Panggang", desc: "Kami memasak sendiri kuah kari gaya Malaysia untuk itik panggang ini. Sedikit limau nipis memberikan rasa yang wangi dan menyegarkan." },
    { name: "Mi Beras Leper Kari Itik Panggang Istimewa", desc: "Kami menghidangkan mi beras leper yang lembut bersama kari istimewa dan itik panggang. Dapur kami mencipta gandingan ini khas untuk Itek Itek." },
    { name: "Nasi Lemak Itik Gulai Lemak Cili Api", desc: "Kami menggandingkan itik panggang dengan kuah gulai lemak cili api yang asli. Rasanya yang pekat dan berlemak membuat anda mahu tambah nasi." },
  ],
  reviews: { title: "Ulasan pelanggan", stars: "5 daripada 5 bintang", link: "Ulasan Google", rating: "Dinilai {score} daripada 5 di Google" },
  story: {
    photo: "Ruang dalam restoran kami di KL Gateway Mall",
    title: "Kisah kami",
    paragraphs: [
      "Kami menamakan restoran ini ITEK ITEK kerana berdua lebih baik daripada seorang. Dua ekor itik yang berjalan seiringan mengingatkan kami kepada keluarga, persahabatan dan kerja berpasukan, apabila kita saling memberi semangat dan berkongsi beban. Kami membawa semangat itu dalam setiap hidangan.",
      "Visi kami ialah membina jenama itik panggang halal yang paling dipercayai di Malaysia. Kami berusaha mencapainya melalui makanan yang asli, standard yang tinggi serta keprihatinan terhadap pelanggan, pasukan dan rakan kongsi kami.",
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
  careers: { title: "Sertai pasukan kami", body: "Kami mengalu-alukan permohonan daripada mereka yang ingin menyertai pasukan kami, dan kami mempertimbangkan pemohon baharu sepanjang tahun. Sila hantar resume anda kepada kami melalui e-mel. Anda juga boleh menghubungi kami untuk bertanya tentang kekosongan semasa.", apply: "Hantar resume anda", subject: "Permohonan kerja", teamPhoto: "Pasukan Itek Itek meraikan hari lahir", call: "Telefon", email: "E-mel", photo: "Kakitangan Itek Itek menyediakan set makanan" },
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
    { name: "烧鸭", desc: "我们将这道经典中式佳肴腌制过夜，再烧至外皮香脆。它始终是我们厨房的主角。" },
    { name: "咖喱烧鸭", desc: "我们为这道烧鸭自制马来西亚风味咖喱酱，再加入青柠，香气清新开胃。" },
    { name: "招牌咖喱烧鸭长粉", desc: "滑嫩的长粉搭配招牌咖喱和烧鸭。这是我们厨房为 Itek Itek 创作的组合。" },
    { name: "小辣椒椰浆鸭配椰浆饭", desc: "我们以地道的 gulai lemak cili api（黄姜小辣椒椰浆汁）搭配烧鸭。酱汁浓郁下饭，让人忍不住添饭。" },
  ],
  reviews: { title: "顾客评价", stars: "五星评价", link: "Google 评价", rating: "Google 评分 {score}（满分 5 分）" },
  story: {
    photo: "我们位于 KL Gateway Mall 的餐厅内部",
    title: "品牌故事",
    paragraphs: [
      "我们以 ITEK ITEK 命名，因为两个总比一个好。两只鸭子并肩同行，让我们想起家人、朋友和团队之间的相互鼓励与分担。我们把这份精神带进每一餐。",
      "我们的愿景是打造马来西亚最值得信赖的清真烧鸭品牌。我们以地道美食、高标准，以及对顾客、团队和合作伙伴的关怀来实现这一目标。",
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
  careers: { title: "加入我们的团队", body: "我们欢迎有意加入团队的人士应聘，全年接受新的申请。请通过电子邮件将您的简历发送给我们。您也可以致电查询目前的空缺。", apply: "发送简历", subject: "求职申请", teamPhoto: "Itek Itek 团队成员一起庆祝生日", call: "电话", email: "电邮", photo: "Itek Itek 员工正在打包套餐" },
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
