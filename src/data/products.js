// ─────────────────────────────────────────────────────────────
// PHOTO KAISE LAGAYEIN:
// Photo ko src/products/ folder mein product ke naam wale file-name se rakhein.
// Naam = product ka naam, chhote akshar, space ki jagah "-".
//   "Weathercoat Long Life 10"  ->  weathercoat-long-life-10.jpg
//   "Easy Clean Silky Touch"    ->  easy-clean-silky-touch.jpg
// .jpg .jpeg .png .webp sab chalenge. Photo na ho to placeholder dikhega.
// ─────────────────────────────────────────────────────────────

const files = import.meta.glob(
  "../products/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true, import: "default" }
);

const PLACEHOLDER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="400" height="400" fill="#f4f4f5"/><text x="200" y="205" font-family="Arial" font-size="22" fill="#71717a" text-anchor="middle">Photo jald aayegi</text></svg>'
  );

const slugify = (name) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const imageFor = (name) => {
  const slug = slugify(name);
  const key = Object.keys(files).find(
    (k) => k.split("/").pop().replace(/\.[^.]+$/, "").toLowerCase() === slug
  );
  return key ? files[key] : PLACEHOLDER;
};

const item = (id, name, category, series, accent, extra) => ({
  id,
  name,
  category, // "Exterior" | "Interior" | "Both"
  series,
  accent,
  warranty: "—",
  finish: "—",
  coverage: "—",
  image: imageFor(name),
  ...extra,
});

const allProducts = [
  // ───────── EXTERIOR — PREMIUM ─────────
  item(1, "Weathercoat Long Life 10", "Exterior", "Weathercoat", "#7C3AED", {
    warranty: "10 Years", finish: "Brilliant Sheen with PU", coverage: "70–75 sq.ft./lt./2 coats",
    description: "Weathercoat ki sabse upar wali range. PU aur Silicon Technology saath mein. Zyada barish aur kadi dhoop wale ilaakon ke liye.",
    usp: ["Silicon Technology: heavy barish se bachaav", "PU se shandaar chamak", "Barish, garmi aur dhool sab jhel leta hai", "Fungus aur algae se zabardast suraksha"],
  }),
  item(2, "Weathercoat Long Life 7", "Exterior", "Weathercoat", "#BE185D", {
    warranty: "7 Years", finish: "High Sheen", coverage: "70–75 sq.ft./lt./2 coats",
    description: "Kadi mausam ke liye bana. Silicon Technology barish ka paani door rakhti hai aur polymer dhool ko tikne nahi deta.",
    usp: ["Silicon se barish ka paani door", "High Sheen finish", "Dhool kam jamti hai"],
  }),
  item(3, "Weathercoat Long Life Flexo", "Exterior", "Weathercoat", "#B91C1C", {
    warranty: "8 Years", finish: "High Sheen", coverage: "70–75 sq.ft./lt./2 coats",
    description: "Elastomeric film wala exterior paint jo baal jaisi (hairline) darar ko dhak deta hai. Silicon se barish se bachaav.",
    usp: ["Hairline darar dhakta hai", "Dhool kam chipakti hai", "Silicon se behtar suraksha"],
  }),
  item(4, "Weathercoat Anti Dust", "Exterior", "Weathercoat", "#DB2777", {
    finish: "Premium Exterior Emulsion",
    description: "Dust Guard Technology wala India ka pehla premium emulsion. Bahar ki deewar par dhool jamne nahi deta.",
    usp: ["Dust Guard Technology", "Deewar saaf aur taaza rehti hai", "Premium exterior emulsion"],
  }),
  item(5, "Weathercoat Anti Dust Advanced", "Exterior", "Weathercoat", "#EA580C", {
    finish: "Dustproof & Weatherproof",
    description: "Anti Dust ka advanced roop. Dhool aur mausam dono se bachaav, lambe samay tak naya jaisa look.",
    usp: ["Dust Guard Technology", "Dustproof aur weatherproof", "Exterior emulsion"],
  }),
  item(6, "Weathercoat Glow", "Exterior", "Weathercoat", "#C2410C", {
    warranty: "5 Years", finish: "Soft Sheen", coverage: "60 sq.ft./lt./2 coats",
    description: "100% acrylic exterior emulsion. Stay Clean technology se har barish ke saath dhool dhul jaati hai aur fungus-algae nahi lagta.",
    usp: ["Stay Clean formula", "Soft sheen finish", "Har mausam mein suraksha"],
  }),
  item(7, "Weathercoat Champ", "Both", "Weathercoat", "#9333EA", {
    description: "India ka pehla 2-in-1 emulsion. Recron Microfibers se mazbooti. Andar aur bahar dono deewaron par lagta hai.",
    usp: ["Interior aur exterior dono ke liye", "Recron Microfibers se strength", "Tikaau finish"],
  }),

  // ───────── EXTERIOR — ECONOMY ─────────
  item(8, "Walmasta Glow", "Exterior", "Walmasta", "#EA580C", {
    warranty: "3 Years", finish: "Soft Sheen", coverage: "55 sq.ft./lt./2 coats",
    description: "Sheen finish ab pocket-friendly daam par. Fungus aur algae se suraksha.",
    usp: ["Soft sheen finish", "Xtra Shine, Xtra Coverage", "Anti-fungal: Good"],
  }),
  item(9, "Walmasta", "Exterior", "Walmasta", "#DB2777", {
    warranty: "3 Years", finish: "Rich Matt", coverage: "50 sq.ft./lt./2 coats",
    description: "Anti-fungal exterior emulsion, matt finish ke saath. Sookhe aur kam nami wale mausam ke liye.",
    usp: ["Rich matt finish", "Anti-microbial aur anti-fungal", "3 saal warranty"],
  }),
  item(10, "Walmasta Lite", "Exterior", "Walmasta", "#DC2626", {
    warranty: "2 Years", finish: "Matt", coverage: "50 sq.ft./lt./2 coats",
    description: "Cement paint ke daam mein sabse sasta exterior emulsion. Chalking, jhadna aur rang udne se bachaav.",
    usp: ["Sabse sasta exterior emulsion", "Cement paint se behtar upgrade", "Anti-fungal: Good"],
  }),

  // ───────── INTERIOR ─────────
  item(11, "Easy Clean Advanced", "Interior", "Easy Clean", "#15803D", {
    finish: "Luxury Finish, Durable Sheen",
    description: "Luxury interior emulsion. Cross-linking polymer technology ki wajah se daag aasani se pooch jaate hain.",
    usp: ["Deewar se daag aasani se saaf", "Cross-linking polymer tech", "Luxury finish aur tikaau sheen"],
  }),
  item(12, "Easy Clean Silky Touch", "Interior", "Easy Clean", "#6D28D9", {
    finish: "Soft Sheen",
    description: "Silky smooth finish wala interior paint. No Crack Technology aur behtareen washability.",
    usp: ["Soft sheen", "Silky smooth finish", "No Crack Technology", "Superior washability"],
  }),
  item(13, "Easy Clean Fresh", "Interior", "Easy Clean", "#2563EB", {
    finish: "Soft Sheen",
    description: "Anti-bacterial interior paint, bachchon ke kamre ke liye achha. Dhone mein aasaan.",
    usp: ["Soft sheen", "Anti-bacterial", "Superior washability"],
  }),
  item(14, "Easy Clean", "Interior", "Easy Clean", "#0284C7", {
    finish: "Soft Sheen",
    description: "Best in class washability wala interior emulsion.",
    usp: ["Soft sheen", "Best in class washability"],
  }),
  item(15, "Silk Glamor Dazzle", "Interior", "Silk Glamor", "#F59E0B", {
    finish: "Super Sheen",
    description: "Super sheen interior paint. Chikni, lambe samay tak chamakne wali deewarein.",
    usp: ["Super sheen", "Lambe samay tak chamak", "Smooth finish", "Aasaani se dhul jaata hai"],
  }),
  item(16, "Silk Glamor Hi Sheen", "Interior", "Silk Glamor", "#6D28D9", {
    finish: "Hi Sheen",
    description: "Luxury interior emulsion, hi-sheen look ke saath. Deewaron mein chamak laata hai.",
    usp: ["Luxurious aur tikaau", "Hi-sheen look", "Aasaani se dhul jaata hai", "Deewar mein glow"],
  }),
  item(17, "Silk Glamor Soft Sheen", "Interior", "Silk Glamor", "#D97706", {
    finish: "Soft Sheen",
    description: "Soft sheen look wala luxury interior emulsion. Lambe samay tak sundar deewarein.",
    usp: ["Luxury interior emulsion", "Soft sheen look", "Aasaani se dhul jaata hai", "Lambe samay tak sundar"],
  }),
  item(18, "Silk Glamor Matt", "Interior", "Silk Glamor", "#BE185D", {
    finish: "Elegant Matt",
    description: "Elegant matt finish wala luxury interior emulsion. Aasaani se dhul jaata hai.",
    usp: ["Elegant matt finish", "Luxury interior emulsion", "Aasaani se dhul jaata hai", "Lambe samay tak sundar"],
  }),
  item(19, "Rangoli Rich Matt", "Interior", "Rangoli", "#7E22CE", {
    finish: "Matt",
    description: "Best in class smooth finish wala interior paint, anti-fungal gunon ke saath.",
    usp: ["Matt finish", "Best in class smooth finish", "Anti-fungal"],
  }),
  item(20, "Rangoli Total Care", "Interior", "Rangoli", "#0D9488", {
    finish: "Soft Sheen",
    description: "Soft sheen, smooth finish aur anti-fungal suraksha. Ghar ke andar saaf-suthra mahaul.",
    usp: ["Soft sheen", "Smooth finish", "Anti-fungal"],
  }),
  item(21, "Bison Emulsion", "Interior", "Bison", "#EA580C", {
    finish: "Matt",
    description: "Sasta interior emulsion. Behtar coverage aur paise ki poori kimat.",
    usp: ["Matt finish", "Behtar coverage", "Value for money"],
  }),
  item(22, "Bison Emulsion Glow", "Interior", "Bison", "#CA8A04", {
    finish: "Soft Sheen",
    description: "Bison ki soft sheen range. Achhi coverage aur kam daam mein chamak.",
    usp: ["Soft sheen", "Behtar coverage", "Value for money"],
  }),

  // ───────── PRIMER, PUTTY, ENAMEL, ALL-ROUNDER ─────────
  item(23, "BP Inex", "Both", "BP", "#1D4ED8", {
    finish: "Interior and Exterior Primer",
    description: "Andar aur bahar dono deewaron ke liye ek hi primer. Paint se pehle pehla coat, sasta aur kaam ka.",
    usp: ["Interior aur exterior dono ke liye", "Primer", "Paint ki pakad behtar karta hai"],
  }),
  item(24, "BP White Primer Lite", "Other", "BP", "#BE185D", {
    finish: "Water Thinnable Cement Primer",
    description: "Andar ki deewar ke liye paani mein ghulne wala white cement primer. Paint se pehle pehla coat.",
    usp: ["Interior cement primer", "Water thinnable", "Paint ki pakad behtar karta hai"],
  }),
  item(25, "Luxol Hi-Gloss Enamel", "Other", "Luxol", "#DC2626", {
    warranty: "2 Years", finish: "Hi-Gloss",
    description: "Lakdi aur lohe (darwaze, gate, grill) ke liye chamakdaar enamel paint.",
    usp: ["Hi-gloss finish", "2 saal warranty", "Lakdi aur lohe ke liye"],
  }),
  item(26, "Silk Acrylic Putty", "Other", "Silk", "#0891B2", {
    finish: "Silk Smooth Finish",
    description: "Deewar ko chikna banane wali acrylic putty. Paint se pehle deewar ki sataha barabar karti hai.",
    usp: ["Silk smooth finish", "Acrylic putty", "10 kg pack"],
  }),
  item(27, "Bison Lite", "Interior", "Bison", "#EAB308", {
    finish: "Interior Acrylic Emulsion",
    description: "Sabse sasta Bison interior acrylic emulsion. Kam budget mein deewaron ko saaf-suthra look.",
    usp: ["Interior acrylic emulsion", "Value for money"],
  }),
  item(28, "Silk Glamor", "Interior", "Silk Glamor", "#B45309", {
    finish: "Luxury Interior Emulsion",
    description: "Luxury interior emulsion, deewaron ko silk jaisi shaan deta hai.",
    usp: ["Luxury interior emulsion", "Silk jaisi shaan"],
  }),
  item(29, "Walmasta Primer", "Both", "Walmasta", "#16A34A", {
    finish: "Exterior & Interior Primer",
    description: "Andar aur bahar dono deewaron ke liye primer. Paint se pehle lagane se finish behtar aati hai.",
    usp: ["Interior aur exterior dono ke liye", "Paint ki pakad behtar karta hai"],
  }),
  item(30, "Luxol PU Enamel", "Other", "Luxol", "#B91C1C", {
    warranty: "4 Years", finish: "PU Enamel",
    description: "Lakdi aur lohe ke liye PU enamel paint, 4 saal ki warranty ke saath.",
    usp: ["PU enamel", "4 saal warranty", "Lakdi aur lohe ke liye"],
  }),
  item(31, "Dampstop Advanced", "Other", "Home Shield", "#0EA5E9", {
    warranty: "5 Years", finish: "Penetrative Wall Sealer",
    description: "Deewar mein seelan rokne wala penetrative wall sealer. Nano-Silicone Technology ke saath.",
    usp: ["Nano-Silicone Technology", "5 saal waterproofing warranty", "Penetrative wall sealer"],
  }),
  item(32, "Roof Kool & Seal", "Other", "Home Shield", "#2563EB", {
    warranty: "10 Years", finish: "Waterproof Roof Coating",
    description: "Chhat ke liye waterproof coating. Barish se bachaati hai aur surface ka temperature kam karti hai.",
    usp: ["10 saal waterproofing warranty", "Surface temperature 10°C tak kam", "Waterproof roof coating"],
  }),
];

// Jis product ki photo nahi hai, usse site par nahi dikhana
export const products = allProducts.filter((p) => p.image !== PLACEHOLDER);