export type Product = {
  id: string;
  name: string;
  nameKa: string;
  season: string;
  seasonKa: string;
  varieties: string[];
  exportMarkets: string[];
  annualVolume: string;
  description: string;
  descriptionKa: string;
  color: string;
};

export const products: Product[] = [
  {
    id: "apples",
    name: "Apples",
    nameKa: "ვაშლი",
    season: "Aug – Nov",
    seasonKa: "აგვ – ნოე",
    varieties: ["Golden Delicious", "Gala", "Idared", "Jonagold", "Florina"],
    exportMarkets: ["Russia", "Germany", "UAE", "Poland", "Ukraine"],
    annualVolume: "90,000 t",
    description: "Georgia's most exported fruit, grown in high-altitude orchards across Kakheti and Shida Kartli.",
    descriptionKa: "საქართველოს ყველაზე ექსპორტირებული ხილი, მოყვანილი კახეთისა და შიდა ქართლის მაღლობ ბაღებში.",
    color: "#E74C3C",
  },
  {
    id: "grapes",
    name: "Grapes",
    nameKa: "ყურძენი",
    season: "Aug – Oct",
    seasonKa: "აგვ – ოქტ",
    varieties: ["Rkatsiteli", "Saperavi", "Mtsvane", "Chinuri", "Kisi"],
    exportMarkets: ["Russia", "Ukraine", "Belarus", "China", "Germany"],
    annualVolume: "130,000 t",
    description: "Georgia — the cradle of wine. Unique indigenous varieties with 8,000 years of viticultural heritage.",
    descriptionKa: "საქართველო — ღვინის სამშობლო. უნიკალური ენდემური ჯიშები 8000 წლიანი მევენახეობის ტრადიციით.",
    color: "#6C3483",
  },
  {
    id: "mandarines",
    name: "Mandarines",
    nameKa: "მანდარინი",
    season: "Nov – Jan",
    seasonKa: "ნოე – იან",
    varieties: ["Unshiu", "Satsuma", "Clementine", "Adjarian Local"],
    exportMarkets: ["Russia", "UAE", "Ukraine", "Germany", "Poland"],
    annualVolume: "45,000 t",
    description: "Adjarian mandarines are world-renowned for their exceptional sweetness and rich aroma.",
    descriptionKa: "აჭარული მანდარინი მსოფლიოში სახელგანთქმულია განსაკუთრებული სიტკბოსა და მდიდარი არომატით.",
    color: "#E67E22",
  },
  {
    id: "walnuts",
    name: "Walnuts",
    nameKa: "კაკალი",
    season: "Sep – Oct",
    seasonKa: "სექ – ოქტ",
    varieties: ["Chandler", "Fernette", "Lara", "Georgian Local"],
    exportMarkets: ["Germany", "Turkey", "France", "Italy", "Netherlands"],
    annualVolume: "25,000 t",
    description: "Georgia ranks among the top 10 global walnut producers, with centuries-old traditions.",
    descriptionKa: "საქართველო მსოფლიოს ტოპ-10 კაკლის მწარმოებელ ქვეყნებს შორისაა, საუკუნოვანი ტრადიციებით.",
    color: "#A0522D",
  },
  {
    id: "cherries",
    name: "Sweet Cherries",
    nameKa: "ალუბალი",
    season: "May – Jun",
    seasonKa: "მაი – ივნ",
    varieties: ["Bigarreau Burlat", "Kordia", "Regina", "Lapins"],
    exportMarkets: ["Russia", "Germany", "Austria", "UAE", "UK"],
    annualVolume: "8,000 t",
    description: "Premium Georgian cherries from highland orchards — exceptional flavour and large calibre.",
    descriptionKa: "პრემიუმ ქართული ალუბალი მთიანი ბაღებიდან — განსაკუთრებული გემო და მსხვილი კალიბრი.",
    color: "#C0392B",
  },
  {
    id: "hazelnuts",
    name: "Hazelnuts",
    nameKa: "თხილი",
    season: "Aug – Sep",
    seasonKa: "აგვ – სექ",
    varieties: ["Cosford", "Tonda Gentile", "Megrelian Local", "Barcelona"],
    exportMarkets: ["Germany", "Turkey", "Italy", "Switzerland", "Netherlands"],
    annualVolume: "35,000 t",
    description: "Megrelian hazelnuts are prized by Europe's top confectionery brands for their superior fat content.",
    descriptionKa: "მეგრული თხილი ფასდება ევროპის საუკეთესო საკონდიტრო ბრენდებისგან ცხიმოვანი შემადგენლობის გამო.",
    color: "#D4A017",
  },
];
