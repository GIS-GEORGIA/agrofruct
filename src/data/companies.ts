export type Scene = {
  url: string;
  thumbnail?: string;
  label: string;
  labelKa: string;
};

export type Hotspot = {
  pitch: number;
  yaw: number;
  text: string;
  textKa: string;
};

export type Company = {
  id: string;
  name: string;
  region: string;
  regionKa: string;
  lat: number;
  lng: number;
  products: string[];
  productsKa: string[];
  founded: number;
  area: number;
  description: string;
  descriptionKa: string;
  panoramaUrl: string;
  scenes?: Scene[];
  youtubeUrl?: string;
  hotspots?: Hotspot[];
  phone?: string;
  email?: string;
  website?: string;
};

export const companies: Company[] = [
  {
    id: "kakhetian-orchards",
    name: "Kakhetian Orchards",
    region: "Kakheti",
    regionKa: "კახეთი",
    lat: 41.6500, lng: 45.3500,
    products: ["Apples", "Grapes"],
    productsKa: ["ვაშლი", "ყურძენი"],
    founded: 2005,
    area: 120,
    description: "One of Georgia's leading apple and grape producers in the heart of Kakheti wine region.",
    descriptionKa: "საქართველოს წამყვანი ვაშლისა და ყურძნის მწარმოებელი კახეთის სამეურნეო ზონაში.",
    panoramaUrl: "https://pannellum.org/images/alma.jpg",
    scenes: [
      { url: "https://pannellum.org/images/alma.jpg",      label: "Orchard Overview",  labelKa: "ბაღის ხედი" },
      { url: "https://pannellum.org/images/bma.jpg",       label: "Packing House",     labelKa: "შეფუთვის სახლი" },
      { url: "https://pannellum.org/images/tunnel.jpg",    label: "Cold Storage",      labelKa: "ცივი სარდაფი" },
    ],
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    hotspots: [
      { pitch: -5,  yaw: 30,  text: "Apple trees — Gala variety, 8 years old", textKa: "ვაშლის ხეები — Gala ჯიში, 8 წლის" },
      { pitch: 2,   yaw: 160, text: "Drip irrigation system (EU-funded)",      textKa: "წვეთოვანი სარწყავი სისტემა (EU)" },
    ],
    phone: "+995 32 212 34 56",
    email: "info@kakhetian.ge",
  },
  {
    id: "adjara-citrus",
    name: "Adjara Citrus",
    region: "Adjara",
    regionKa: "აჭარა",
    lat: 41.6419, lng: 41.6415,
    products: ["Mandarines", "Citrus"],
    productsKa: ["მანდარინი", "ციტრუსი"],
    founded: 2008,
    area: 85,
    description: "Premium citrus producer on the Black Sea coast, exporting Adjarian mandarines to EU and Gulf markets.",
    descriptionKa: "პრემიუმ ციტრუსის მწარმოებელი შავი ზღვის სანაპიროზე, ექსპორტი EU და ყურეს ქვეყნებში.",
    panoramaUrl: "/panoramas/adjara-1.jpg",
    scenes: [
      { url: "/panoramas/adjara-1.jpg", label: "Citrus Grove",  labelKa: "ციტრუსის ბაღი" },
      { url: "/panoramas/adjara-2.jpg", label: "Field View",    labelKa: "ველის ხედი" },
    ],
    hotspots: [
      { pitch: -3, yaw: 60, text: "Mandarine trees, Black Sea coast", textKa: "მანდარინის ხეები, შავი ზღვის სანაპირო" },
    ],
    phone: "+995 32 213 45 67",
    email: "office@adjaracitrus.ge",
  },
  {
    id: "kartuli-khili",
    name: "Kartuli Khili",
    region: "Shida Kartli",
    regionKa: "შიდა ქართლი",
    lat: 41.9864, lng: 44.1140,
    products: ["Apples", "Cherries", "Plums"],
    productsKa: ["ვაშლი", "ალუბალი", "ქლიავი"],
    founded: 2003,
    area: 200,
    description: "Family-owned orchards in Shida Kartli with over 200 ha, certified for EU and UK markets.",
    descriptionKa: "ოჯახური საბაღე მეურნეობა შიდა ქართლში 200 ჰა-ზე, EU და UK-სთვის სერტიფიცირებული.",
    panoramaUrl: "https://pannellum.org/images/alma.jpg",
    phone: "+995 32 214 56 78",
    email: "kartuli@kartulikhili.ge",
  },
  {
    id: "imereti-garden",
    name: "Imereti Garden",
    region: "Imereti",
    regionKa: "იმერეთი",
    lat: 42.2679, lng: 42.6956,
    products: ["Apples", "Walnuts"],
    productsKa: ["ვაშლი", "კაკალი"],
    founded: 2010,
    area: 95,
    description: "Modern packing house with cold storage capacity and leading walnut processing facilities in Imereti.",
    descriptionKa: "თანამედროვე შეფუთვის სახლი ცივი სარდაფითა და კაკლის გადამამუშავებელი საწარმო იმერეთში.",
    panoramaUrl: "https://pannellum.org/images/alma.jpg",
    phone: "+995 32 215 67 89",
    email: "garden@imeretgarden.ge",
  },
  {
    id: "samegrelo-hazel",
    name: "Samegrelo Hazel",
    region: "Samegrelo",
    regionKa: "სამეგრელო",
    lat: 42.5088, lng: 41.8773,
    products: ["Hazelnuts", "Walnuts"],
    productsKa: ["თხილი", "კაკალი"],
    founded: 2007,
    area: 160,
    description: "Georgia's largest hazelnut producer, supplying premium Megrelian hazelnuts to major confectionery brands.",
    descriptionKa: "საქართველოს უმსხვილესი თხილის მწარმოებელი, პრემიუმ მეგრული თხილი საკონდიტრო ბრენდებისთვის.",
    panoramaUrl: "https://pannellum.org/images/alma.jpg",
    phone: "+995 32 216 78 90",
    email: "hazel@samegrelohazel.ge",
  },
  {
    id: "signagi-vine",
    name: "Signagi Vine",
    region: "Kakheti",
    regionKa: "კახეთი",
    lat: 41.6069, lng: 45.9221,
    products: ["Grapes", "Dried Fruit"],
    productsKa: ["ყურძენი", "გამხმარი ხილი"],
    founded: 2001,
    area: 75,
    description: "Pioneer in organic dried fruit production in Georgia, exporting to 15 countries, founded in Sighnaghi.",
    descriptionKa: "ორგანული გამხმარი ხილის წარმოების პიონერი საქართველოში, ექსპორტი 15 ქვეყანაში.",
    panoramaUrl: "https://pannellum.org/images/alma.jpg",
    phone: "+995 32 217 89 01",
    email: "vine@signagvine.ge",
  },
  {
    id: "mtskhetis-bagi",
    name: "Mtskhetis Bagi",
    region: "Mtskheta-Mtianeti",
    regionKa: "მცხეთა-მთიანეთი",
    lat: 41.8454, lng: 44.7220,
    products: ["Cherries", "Peaches", "Apricots"],
    productsKa: ["ალუბალი", "ატამი", "გარგარი"],
    founded: 2012,
    area: 60,
    description: "Award-winning stone fruit producer near Mtskheta, with GlobalG.A.P. certified cherry orchards.",
    descriptionKa: "დაჯილდოვებული კურკოვანი ხილის მწარმოებელი მცხეთის მახლობლად, GlobalG.A.P. სერტიფიკატით.",
    panoramaUrl: "https://pannellum.org/images/alma.jpg",
    phone: "+995 32 218 90 12",
    email: "bagi@mtskhetisbagi.ge",
  },
  {
    id: "borjomi-orchard",
    name: "Borjomi Orchard",
    region: "Samtskhe-Javakheti",
    regionKa: "სამცხე-ჯავახეთი",
    lat: 41.8359, lng: 43.4078,
    products: ["Apples", "Plums"],
    productsKa: ["ვაშლი", "ქლიავი"],
    founded: 2009,
    area: 140,
    description: "High-altitude apple and plum orchards in the Borjomi valley with unique mineral-rich soil conditions.",
    descriptionKa: "მაღალმთიანი ვაშლისა და ქლიავის ბაღები ბორჯომის ხეობაში მინერალებით მდიდარ ნიადაგზე.",
    panoramaUrl: "https://pannellum.org/images/alma.jpg",
    phone: "+995 32 219 01 23",
    email: "orchard@borjomiorchard.ge",
  },
  {
    id: "guria-mandarine",
    name: "Guria Mandarine",
    region: "Guria",
    regionKa: "გურია",
    lat: 41.9238, lng: 42.0072,
    products: ["Mandarines", "Hazelnuts"],
    productsKa: ["მანდარინი", "თხილი"],
    founded: 2014,
    area: 55,
    description: "Young innovative company in Guria specializing in premium mandarines and organic hazelnut production.",
    descriptionKa: "ახალგაზრდა ინოვაციური კომპანია გურიაში, სპეციალიზება პრემიუმ მანდარინსა და ორგანულ თხილზე.",
    panoramaUrl: "https://pannellum.org/images/alma.jpg",
    phone: "+995 32 220 12 34",
    email: "guria@guriamandarine.ge",
  },
  {
    id: "racha-apple",
    name: "Racha Apple",
    region: "Racha-Lechkhumi",
    regionKa: "რაჭა-ლეჩხუმი",
    lat: 42.5200, lng: 43.1500,
    products: ["Apples", "Plums", "Cherries"],
    productsKa: ["ვაშლი", "ქლიავი", "ალუბალი"],
    founded: 2006,
    area: 110,
    description: "Vertically integrated producer in the scenic Racha highlands with own nursery and processing facility.",
    descriptionKa: "ვერტიკალურად ინტეგრირებული მწარმოებელი ულამაზეს რაჭის მთავრობაში საკუთარი სანერგე და გადამამუშავებლით.",
    panoramaUrl: "https://pannellum.org/images/alma.jpg",
    phone: "+995 32 221 23 45",
    email: "apple@rachaapple.ge",
  },
];
