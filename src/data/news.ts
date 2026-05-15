export type NewsItem = {
  id: string;
  title: string;
  titleKa: string;
  date: string;
  category: string;
  categoryKa: string;
  excerpt: string;
  excerptKa: string;
};

export const news: NewsItem[] = [
  {
    id: "1",
    title: "GeoFruct Members Set Apple Export Record in 2025",
    titleKa: "GeoFruct-ის წევრებმა ვაშლის ექსპორტის რეკორდი დაამყარეს 2025-ში",
    date: "2025-11-12",
    category: "Export",
    categoryKa: "ექსპორტი",
    excerpt: "Association members collectively exported over 52,000 tonnes of apples to international markets this season, a 21% increase over 2024.",
    excerptKa: "ასოციაციის წევრებმა ერთობლივად 52,000 ტონაზე მეტი ვაშლი ექსპორტირეს საერთაშორისო ბაზრებზე ამ სეზონში — 2024-თან შედარებით 21%-ით მეტი.",
  },
  {
    id: "2",
    title: "New Cold Storage Technology Workshop in Tbilisi",
    titleKa: "ახალი ცივი სარდაფის ტექნოლოგიების სემინარი თბილისში",
    date: "2025-10-05",
    category: "Events",
    categoryKa: "ღონისძიება",
    excerpt: "A two-day workshop on modern CA storage technologies was held for 40 producers in Tbilisi, supported by EU4Business.",
    excerptKa: "ორდღიანი სემინარი თანამედროვე CA სარდაფის ტექნოლოგიებზე ჩატარდა 40 მწარმოებლისთვის, EU4Business-ის მხარდაჭერით.",
  },
  {
    id: "3",
    title: "GeoFruct Presents at Fruit Logistica Berlin 2026",
    titleKa: "GeoFruct Fruit Logistica Berlin 2026-ზე",
    date: "2026-02-03",
    category: "International",
    categoryKa: "საერთაშორისო",
    excerpt: "Eight member companies represented Georgia at Europe's largest fresh produce fair, signing new contracts worth an estimated €5.2 million.",
    excerptKa: "რვა წევრმა კომპანიამ წარმოადგინა საქართველო ევროპის უმსხვილეს ახალი პროდუქციის გამოფენაზე, ხელი მოეწერა ხელშეკრულებებს €5.2 მილიონ ღირებულებით.",
  },
  {
    id: "4",
    title: "GlobalG.A.P. Drive: 25 New Member Farms Certified",
    titleKa: "GlobalG.A.P.: 25 ახალი წევრი ფერმა სერტიფიცირდა",
    date: "2026-03-20",
    category: "Certification",
    categoryKa: "სერტიფიკაცია",
    excerpt: "A joint certification programme supported by GeoFruct resulted in 25 farms obtaining GlobalG.A.P. within 12 months.",
    excerptKa: "GeoFruct-ის მხარდაჭერილი ერთობლივი სერტიფიკაციის პროგრამის შედეგად 25 ფერმამ 12 თვეში GlobalG.A.P. მიიღო.",
  },
  {
    id: "5",
    title: "Youth Agri-Entrepreneur Internship Programme Launched",
    titleKa: "ახალგაზრდა აგრო-მეწარმეთა სტაჟირების პროგრამა",
    date: "2026-04-15",
    category: "Education",
    categoryKa: "განათლება",
    excerpt: "GeoFruct launches a 3-month paid internship connecting 15 agricultural students with member companies across Georgia.",
    excerptKa: "GeoFruct იწყებს 3-თვიანი ანაზღაურებადი სტაჟირების პროგრამას, 15 სტუდენტს წევრ კომპანიებთან აკავშირებს.",
  },
  {
    id: "6",
    title: "New VR Tour Platform Goes Live — Explore Georgian Farms Virtually",
    titleKa: "ახალი VR ტურის პლატფორმა ამოქმედდა — შეისწავლეთ ქართული ფერმები ვირტუალურად",
    date: "2026-05-01",
    category: "Technology",
    categoryKa: "ტექნოლოგია",
    excerpt: "Visitors can now take immersive 360° virtual tours of over 10 member farms directly from the GeoFruct website.",
    excerptKa: "ვიზიტორებს ახლა შეუძლიათ 360°-ანი ვირტუალური ტურები 10-ზე მეტ წევრ ფერმაში GeoFruct-ის ვებ-გვერდიდან.",
  },
];
