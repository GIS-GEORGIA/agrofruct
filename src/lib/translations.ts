export type Lang = "ka" | "en";

const t = {
  // ── Nav ───────────────────────────────────────────────
  nav_home:       { ka: "მთავარი",        en: "Home" },
  nav_about:      { ka: "ჩვენ შესახებ",   en: "About Us" },
  nav_products:   { ka: "პროდუქცია",      en: "Products" },
  nav_suppliers:  { ka: "მომწოდებლები",   en: "Suppliers" },
  nav_vr:         { ka: "VR ტური",        en: "VR Tour" },
  nav_news:       { ka: "სიახლეები",      en: "News" },
  nav_contact:    { ka: "კონტაქტი",       en: "Contact" },

  // Products dropdown
  nav_apples:     { ka: "ვაშლი",          en: "Apples" },
  nav_grapes:     { ka: "ყურძენი",        en: "Grapes" },
  nav_mandarines: { ka: "მანდარინი",      en: "Mandarines" },
  nav_cherries:   { ka: "ალუბალი",        en: "Cherries" },
  nav_walnuts:    { ka: "კაკალი",         en: "Walnuts" },
  nav_dried:      { ka: "გამხმარი",       en: "Dried Fruit" },

  // ── Hero ──────────────────────────────────────────────
  hero_badge:     { ka: "საქართველოს წამყვანი ხილის ასოციაცია", en: "Georgia's Premier Fruit Association" },
  hero_title_1:   { ka: "ქართული გემო —",  en: "Georgian Taste —" },
  hero_title_2:   { ka: "განსხვავება",      en: "Makes the" },
  hero_title_3:   { ka: "",                 en: "Difference" },
  hero_sub:       { ka: "ქართველი ხილის მწარმოებლები გლობალურ ბაზრებზე. 150+ წევრი. 30+ საექსპორტო ქვეყანა. განსაკუთრებული ხარისხი.", en: "Georgian fruit producers on global markets. 150+ members. 30+ export destinations. Unmatched quality." },
  hero_find:      { ka: "მომწოდებლის პოვნა", en: "Find Suppliers" },
  hero_vr:        { ka: "ვირტუალური ტური",  en: "Virtual Farm Tours" },
  hero_scroll:    { ka: "გადახვევა",         en: "Scroll" },

  // ── Stats ─────────────────────────────────────────────
  stat_members:   { ka: "წევრი კომპანია",   en: "Member Companies" },
  stat_countries: { ka: "საექსპორტო ქვეყანა", en: "Export Countries" },
  stat_volume:    { ka: "წლიური მოცულობა", en: "Annual Volume" },
  stat_certs:     { ka: "სერტიფიკატები",   en: "Certifications" },

  // ── About ─────────────────────────────────────────────
  about_label:    { ka: "ვინ ვართ",        en: "Who We Are" },
  about_title:    { ka: "GeoFruct-ის შესახებ", en: "About GeoFruct" },
  about_p1:       { ka: "GeoFruct არის საქართველოს უმსხვილესი ხილის მწარმოებელთა ასოციაცია, რომელიც აერთიანებს 150-ზე მეტ საწარმოს, ვალდებული ხარისხის, გამჭვირვალობისა და მდგრადი სოფლის მეურნეობის მიმართ.", en: "GeoFruct is Georgia's largest fruit producers' association, uniting over 150 enterprises committed to quality, transparency, and sustainable agriculture." },
  about_p2:       { ka: "ჩვენი მისიაა გააძლიეროს საქართველოს პოზიცია გლობალურ ბაზრებზე ახალი ხილის სექტორში — ტექნიკური დახმარებით, საბაზრო წვდომისა და სერტიფიკაციის მხარდაჭერით.", en: "Our mission is to strengthen Georgia's position in global fresh fruit markets through technical assistance, market access, and certification support." },
  about_link:     { ka: "გაიგეთ მეტი ჩვენ შესახებ", en: "Learn more about us" },
  about_years:    { ka: "წელი ოპერაციაში",  en: "Years of Operation" },
  about_est:      { ka: "დაარსდა 2010",     en: "Est. 2010" },
  about_ha:       { ka: "ჰა კულტივირებული", en: "Ha Cultivated" },
  about_ha_sub:   { ka: "საქართველოში",     en: "Across Georgia" },
  about_markets:  { ka: "საექსპორტო ბაზარი", en: "Export Markets" },
  about_markets_s:{ ka: "მსოფლიოში",        en: "Worldwide" },
  about_gap:      { ka: "GAP სერტიფ.",      en: "GAP Certified" },
  about_gap_s:    { ka: "ფერმა-წევრი",      en: "Member farms" },

  // ── Products section ──────────────────────────────────
  prod_label:     { ka: "ჩვენი პროდუქცია",  en: "Our Produce" },
  prod_title:     { ka: "პრემიუმ ქართული ხილი", en: "Premium Georgian Fruits" },
  prod_view_all:  { ka: "ყველა პროდუქტის ნახვა", en: "View all products" },

  // ── VR CTA ────────────────────────────────────────────
  vr_label:       { ka: "იმერსიული გამოცდილება", en: "Immersive Experience" },
  vr_title_1:     { ka: "შეისწავლეთ ჩვენი",     en: "Explore Our" },
  vr_title_2:     { ka: "ბაღები 360°-ით",        en: "Farms in 360°" },
  vr_sub:         { ka: "ჩატარეთ ვირტუალური ტური წევრი ფერმების მიხედვით საქართველოში. ნახეთ ბაღები, ობიექტები და გუნდები.",
                    en: "Take virtual tours of member farms across Georgia. See the orchards, facilities, and teams from your browser." },
  vr_btn:         { ka: "VR ტურის დაწყება",     en: "Start VR Tour" },

  // ── News ──────────────────────────────────────────────
  news_label:     { ka: "უახლესი",              en: "Latest" },
  news_title:     { ka: "სიახლეები და განახლებები", en: "News & Updates" },
  news_all:       { ka: "ყველა სიახლე",          en: "All news" },

  // ── Partners ──────────────────────────────────────────
  partners_label: { ka: "ჩვენი პარტნიორები",    en: "Our Partners" },

  // ── VR Tour page ──────────────────────────────────────
  vr_page_label:  { ka: "360° ვირტუალური გამოცდილება", en: "360° Virtual Experience" },
  vr_page_title:  { ka: "ფერმის VR ტური",        en: "Farm VR Tour" },
  vr_page_sub:    { ka: "შეარჩიეთ კომპანია რუქაზე ან სიიდან 360°-ში სანახავად.", en: "Select a company on the map or from the list to explore their farm in immersive 360°." },
  vr_available:   { ka: "ხელმისაწვდომი ფერმა",  en: "farms available" },
  vr_search:      { ka: "ძებნა სახელით, რეგიონით, პროდუქტით…", en: "Search by name, region, product…" },
  vr_selected:    { ka: "არჩეული",               en: "Selected" },
  vr_start:       { ka: "360° ტურის დაწყება",    en: "Start 360° Tour" },
  vr_founded:     { ka: "დაარსდა",               en: "Founded" },
  vr_area:        { ka: "ფართობი",               en: "Area" },
  vr_products:    { ka: "პროდუქტები",             en: "Products" },
  vr_region:      { ka: "რეგიონი",               en: "Region" },
  vr_hint:        { ka: "დააჭირეთ რუქაზე ან შეარჩიეთ კომპანია სიიდან.", en: "Click a marker on the map or select a company from the list." },
  vr_companies:   { ka: "კომპანია",              en: "companies" },
  vr_types:       { ka: "ხილის სახეობა",          en: "fruit types" },
  vr_reset:       { ka: "ხედის განახლება",        en: "Reset view" },
  vr_fullscreen:  { ka: "სრული ეკრანი",           en: "Fullscreen" },
  vr_close:       { ka: "დახურვა",               en: "Close" },
  vr_loading:     { ka: "VR ვიუერის ჩატვირთვა…", en: "Loading VR viewer…" },
  vr_drag:        { ka: "🖱️ გადაათრიეთ სანახავად", en: "🖱️ Drag to look around" },
  vr_scroll:      { ka: "🖱️ Scroll გასადიდებლად", en: "🖱️ Scroll to zoom" },
  vr_gyro:        { ka: "📱 გიროსკოპი მხარდაჭერილია", en: "📱 Gyroscope supported" },

  // ── Products page ─────────────────────────────────────
  prod_page_label:{ ka: "ჩვენი პროდუქცია",      en: "Our Produce" },
  prod_page_title:{ ka: "პრემიუმ ქართული ხილი",  en: "Premium Georgian Fruits" },
  prod_page_sub:  { ka: "ქართული ნიადაგისა და კლიმატის ნაყოფი — საერთაშორისო სტანდარტის ხარისხით.", en: "Grown in Georgia's fertile soil with international quality standards." },
  prod_volume:    { ka: "წლიური მოცულობა",       en: "Annual Volume" },
  prod_markets:   { ka: "ბაზრები",               en: "Markets" },
  prod_varieties: { ka: "ჯიშები",                en: "Varieties" },
  prod_export:    { ka: "საექსპორტო ბაზრები",    en: "Export Markets" },
  prod_find:      { ka: "მომწოდებლის პოვნა",      en: "Find Suppliers" },

  // ── Suppliers page ────────────────────────────────────
  sup_label:      { ka: "მომწოდებლების კატალოგი", en: "Supplier Directory" },
  sup_title:      { ka: "მომწოდებლის პოვნა",     en: "Find Suppliers" },
  sup_sub:        { ka: "დაუკავშირდით გადამოწმებულ ქართველ ხილის მწარმოებლებს. ყველა ჩამოთვლილი კომპანია GeoFruct-ის აქტიური წევრია.", en: "Connect directly with verified Georgian fruit producers. All listed companies are active GeoFruct members." },
  sup_showing:    { ka: "ნაჩვენებია",             en: "Showing" },
  sup_verified:   { ka: "გადამოწმებული მომწოდებელი", en: "verified suppliers" },
  sup_est:        { ka: "დაარ.",                  en: "Est." },

  // ── About page ────────────────────────────────────────
  about_page_label:{ ka: "ჩვენი ისტორია",        en: "Our Story" },
  about_page_title:{ ka: "GeoFruct-ის შესახებ",  en: "About GeoFruct" },
  about_page_sub:  { ka: "15 წელზე მეტია GeoFruct ქართული მეხილეობის ხერხემალია — მწარმოებლები გლობალური შესაძლებლობებთან აკავშირებს.", en: "For over 15 years, GeoFruct has been the backbone of Georgian horticulture." },
  about_mission_title: { ka: "ჩვენი მისია",     en: "Our Mission" },
  about_m1:       { ka: "ქართული ხილის გლობალური პოზიციის გაძლიერება", en: "Strengthening Georgia's position in global fresh fruit markets" },
  about_m2:       { ka: "ტექნიკური დახმარება და ტრენინგი წევრებისთვის", en: "Supporting members with technical assistance and training" },
  about_m3:       { ka: "ბაზრის ხელმისაწვდომობის გაადვილება",          en: "Facilitating market access and trade partnerships" },
  about_m4:       { ka: "მდგრადი და სერტიფიცირებული წარმოების ხელშეწყობა", en: "Promoting sustainable and certified production practices" },
  about_m5:       { ka: "წევრთა ინტერესების წარმოდგენა ეროვნულ და EU დონეზე", en: "Representing members' interests at national and EU level" },
  about_values:   { ka: "ჩვენი ღირებულებები",   en: "Our Values" },
  about_journey:  { ka: "ჩვენი გზა",             en: "Our Journey" },
  v_quality:      { ka: "ხარისხი პირველ რიგში",  en: "Quality First" },
  v_quality_d:    { ka: "ყველა წევრის ოპერაციაში საერთაშორისო სურსათის უვნებლობის უმაღლეს სტანდარტებს ვიცავთ.", en: "We uphold the highest international food safety and quality standards." },
  v_market:       { ka: "ბაზარზე წვდომა",        en: "Market Access" },
  v_market_d:     { ka: "გლობალური ბაზრების კარის გაღება — კოლექტიური წარმომადგენლობით, გამოფენებითა და ციფრული პლატფორმებით.", en: "Opening doors to global markets through collective representation and digital platforms." },
  v_community:    { ka: "თემი",                   en: "Community" },
  v_community_d:  { ka: "ძლიერი მწარმოებელთა თემის შექმნა, რომლებიც იზიარებენ ცოდნას, ტექნოლოგიებსა და ბაზრის ინფორმაციას.", en: "Building a strong community of growers who share knowledge and market intelligence." },
  v_cert:         { ka: "სერტიფიკაციის მხარდაჭერა", en: "Certification Support" },
  v_cert_d:       { ka: "წევრებს ვეხმარებით GlobalG.A.P., BRC, IFS და სხვა სერტიფიკატების მიღებაში.", en: "Helping members achieve GlobalG.A.P., BRC, IFS and other certifications." },

  // ── News page ─────────────────────────────────────────
  news_page_label:{ ka: "მაქსიმალური ინფორმაცია", en: "Stay Informed" },
  news_page_title:{ ka: "სიახლეები და განახლებები", en: "News & Updates" },
  news_page_sub:  { ka: "ქართული ხილის ინდუსტრიის უახლესი მოვლენები.", en: "The latest developments from Georgia's fruit industry." },
  news_latest:    { ka: "უახლესი",               en: "Latest" },

  // ── Contact page ──────────────────────────────────────
  contact_label:  { ka: "დაგვიკავშირდით",        en: "Get in Touch" },
  contact_title:  { ka: "კონტაქტი",              en: "Contact Us" },
  contact_sub:    { ka: "გაქვთ კითხვები წევრობის, შეძენის ან პარტნიორობის შესახებ? ჩვენი გუნდი სიხარულით დაგეხმარებათ.", en: "Have questions about membership, sourcing, or partnership? Our team is happy to help." },
  contact_address:{ ka: "მისამართი",             en: "Address" },
  contact_phone:  { ka: "ტელეფონი",              en: "Phone" },
  contact_email:  { ka: "ელ-ფოსტა",             en: "Email" },
  contact_hours:  { ka: "სამუშაო საათები",       en: "Working Hours" },
  contact_hours_v:{ ka: "ორშ–პარ: 10:00–18:00", en: "Mon–Fri: 10:00–18:00" },
  contact_hours_w:{ ka: "შაბ–კვი: დახურულია",   en: "Sat–Sun: Closed" },
  contact_fname:  { ka: "სახელი",                en: "First Name" },
  contact_lname:  { ka: "გვარი",                 en: "Last Name" },
  contact_subj:   { ka: "თემა",                  en: "Subject" },
  contact_select: { ka: "თემის შერჩევა",         en: "Select a topic" },
  contact_sourcing:{ ka: "შეძენა / ყიდვა",      en: "Sourcing / Buying" },
  contact_membership:{ ka: "წევრობა",            en: "Membership" },
  contact_partnership:{ ka: "პარტნიორობა",       en: "Partnership" },
  contact_media:  { ka: "მედია / პრესა",         en: "Media / Press" },
  contact_other:  { ka: "სხვა",                  en: "Other" },
  contact_message:{ ka: "შეტყობინება",           en: "Message" },
  contact_placeholder:{ ka: "გვიამბეთ თქვენი მოთხოვნის შესახებ…", en: "Tell us about your inquiry…" },
  contact_send:   { ka: "გაგზავნა",              en: "Send Message" },
  contact_fname_ph:{ ka: "გიორგი",              en: "George" },
  contact_lname_ph:{ ka: "ბერიძე",              en: "Smith" },

  // ── Footer ────────────────────────────────────────────
  footer_desc:    { ka: "GeoFruct აერთიანებს 150-ზე მეტ ხილის მწარმოებელს, ვალდებულს ხარისხის, ინოვაციებისა და მდგრადი სოფლის მეურნეობის მიმართ.", en: "GeoFruct unites 150+ fruit producers committed to quality, innovation, and sustainable agriculture." },
  footer_assoc:   { ka: "ასოციაცია",             en: "Association" },
  footer_services:{ ka: "სერვისები",             en: "Services" },
  footer_members: { ka: "წევრები",               en: "Members" },
  footer_membership:{ ka: "წევრობა",             en: "Membership" },
  footer_certs:   { ka: "სერტიფიკატები",         en: "Certifications" },
  footer_rights:  { ka: "ყველა უფლება დაცულია.", en: "All rights reserved." },
  footer_assoc_name:{ ka: "ხილის მწარმოებელთა ასოციაცია", en: "Fruit Producers Association" },

  // ── Theme / Lang ──────────────────────────────────────
  theme_light:    { ka: "თეთრი",                 en: "Light" },
  theme_dark:     { ka: "შავი",                  en: "Dark" },
};

export default t;

export function tr(key: keyof typeof t, lang: Lang): string {
  return t[key][lang];
}
