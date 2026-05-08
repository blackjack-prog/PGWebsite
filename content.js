// ============================================================
//  ✏️  CONTENT.JS — YOUR EASY EDITING HUB
//  Edit anything here to update the website.
//  No coding knowledge required — just change the values!
// ============================================================

// ─────────────────────────────────────────────
//  🏠  PG BASIC INFO
// ─────────────────────────────────────────────
export const PG_INFO = {
  name: "C-Scheme Girls PG ",
  tagline: "Your Home, Elevated.",
  subTagline: "Budget Friendly PG accommodation for students & working professionals.",
  established: "2007",
  phone: "+91 9928039710",
  whatsapp: "91 9928039710",          // country code + number, no spaces or +
  email: "no email ",
  address: "17 ,Sangram Colony ,Mahaveer Marg ,C- Scheme , Jaipur",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3557.7362333218525!2d75.81005107543945!3d26.911864976647575!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db7aa79053d7d%3A0x440e174bb59515c!2sDivine%20Lotus%20Healing%20Jaipur!5e0!3m2!1sen!2sin!4v1778180076779!5m2!1sen!2sin",
  // ↑ Replace this with your actual Google Maps embed URL
  // Go to Google Maps → Share → Embed a map → Copy the src URL
  social: {
    instagram: "no insta ",
    facebook: "no facebook ",
    youtube: "",   // leave empty to hide
    twitter: "",   // leave empty to hide
  },
};

// ─────────────────────────────────────────────
//  🌟  HERO SECTION
// ─────────────────────────────────────────────
export const HERO = {
  // Using Unsplash free images as placeholders — replace with your own photos
  backgroundImage:
    "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1920&q=80",
  ctaPrimary: { label: "Explore Rooms", href: "#rooms" },
  ctaSecondary: { label: "Contact Us", href: "#contact" },
};

// ─────────────────────────────────────────────
//  📖  ABOUT SECTION
// ─────────────────────────────────────────────
export const ABOUT = {
  heading: "A Place That Feels Like Home",
  subheading: "More Than Just a Room",
  paragraphs: [
    "At Serenity Stays, we believe that where you live shapes how you grow. Our thoughtfully designed PG accommodation offers a perfect blend of comfort, safety, and community — ideal for students and working professionals seeking a premium living experience.",
    "Every corner of our property has been curated to provide warmth, hygiene, and the feeling of home. From well-furnished rooms to common spaces designed for relaxation and focus, we've taken care of every detail so you can focus on what matters most.",
  ],
  highlights: [
    { icon: "Shield", label: "Verified & Safe", desc: "24/7 CCTV, secure entry" },
    { icon: "Star", label: "Premium Comfort", desc: "Fully furnished rooms" },
    { icon: "Users", label: "Vibrant Community", desc: "Like-minded residents" },
    { icon: "Award", label: "5+ Years Trusted", desc: "100+ happy residents" },
  ],
  image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&q=80",
};

// ─────────────────────────────────────────────
//  🛏️  ROOMS
//  To add a room: copy one object, paste below, update values.
// ─────────────────────────────────────────────
export const ROOMS = [
  {
    id: 1,
    type: "Single Sharing",
    tagline: "Your Private Sanctuary",
    price: "₹8,000",
    pricePeriod: "/ month",
    image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80",
    features: ["1 Resident", "Private Wardrobe", "Attached or Common Washroom", "Study Table & Chair", "High-Speed WiFi"],
    extras: ["Air Cooler / AC (optional add-on)", "Daily Housekeeping", "Power Backup"],
    description:
      "Perfect for those who value personal space. Our single sharing rooms are thoughtfully furnished with quality bedding, ample storage, and a dedicated study corner.",
  },
  {
    id: 2,
    type: "Double Sharing",
    tagline: "Comfort, Shared Smartly",
    price: "₹5,500",
    pricePeriod: "/ month",
    image: "https://images.unsplash.com/photo-1631049421450-348ccd7f8949?w=800&q=80",
    features: ["2 Residents", "Individual Wardrobes", "Shared Attached Washroom", "Study Desks", "High-Speed WiFi"],
    extras: ["Air Cooler / AC (optional add-on)", "Daily Housekeeping", "Power Backup"],
    description:
      "A popular choice for those who enjoy a bit of company without compromising comfort. Each resident gets their own designated space within a well-organised, spacious room.",
  },
  {
    id: 3,
    type: "Triple Sharing",
    tagline: "Budget-Friendly, Zero Compromise",
    price: "₹4,000",
    pricePeriod: "/ month",
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80",
    features: ["3 Residents", "Individual Wardrobes", "Common Washroom", "Study Area Access", "High-Speed WiFi"],
    extras: ["Air Cooler / AC (optional add-on)", "Daily Housekeeping", "Power Backup"],
    description:
      "Our most affordable option, designed smartly so three residents can co-exist comfortably. Ideal for students who want a lively shared environment.",
  },
];

// ─────────────────────────────────────────────
//  🖼️  GALLERY
//  To add images: add an object to the array below.
//  Place your images in /public/images/gallery/
//  then reference them as "/images/gallery/your-photo.jpg"
// ─────────────────────────────────────────────
export const GALLERY_IMAGES = [
  // --- Rooms ---
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80",
    category: "Rooms",
    alt: "Single sharing room",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1631049421450-348ccd7f8949?w=800&q=80",
    category: "Rooms",
    alt: "Double sharing room",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80",
    category: "Rooms",
    alt: "Triple sharing room",
  },
  // --- Common Spaces ---
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&q=80",
    category: "Common Spaces",
    alt: "Living lounge area",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
    category: "Dining Area",
    alt: "Dining area",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    category: "Study Area",
    alt: "Study area",
  },
  // --- Exterior ---
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    category: "Exterior",
    alt: "Building exterior",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    category: "Exterior",
    alt: "Property entrance",
  },
  // --- Washrooms ---
  {
    id: 9,
    src: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80",
    category: "Washrooms",
    alt: "Clean modern washroom",
  },
  // --- Add your own images below this line ---
  // {
  //   id: 10,
  //   src: "/images/gallery/your-photo.jpg",   // ← local file in /public/images/gallery/
  //   category: "Rooms",                        // ← Rooms | Exterior | Washrooms | Dining Area | Common Spaces | Study Area
  //   alt: "Description of the photo",
  // },
];

// ─────────────────────────────────────────────
//  ✨  AMENITIES
//  Icon names from lucide-react library.
// ─────────────────────────────────────────────
export const AMENITIES = [
  { icon: "Wifi", label: "High-Speed WiFi", desc: "100 Mbps fibre connection" },
  { icon: "ShieldCheck", label: "24/7 CCTV", desc: "Full premises surveillance" },
  { icon: "Zap", label: "Power Backup", desc: "Inverter for all rooms" },
  { icon: "WashingMachine", label: "Laundry", desc: "Washing machine access" },
  { icon: "UtensilsCrossed", label: "Home-cooked Meals", desc: "Optional meal plan" },
  { icon: "BookOpen", label: "Study Area", desc: "Quiet common study zone" },
  { icon: "Car", label: "Parking", desc: "Two-wheeler parking" },
  { icon: "Sparkles", label: "Housekeeping", desc: "Daily room service" },
  { icon: "Thermometer", label: "Air Cooling", desc: "Cooler / AC options" },
  { icon: "Droplets", label: "24h Hot Water", desc: "Solar + electric geyser" },
  { icon: "Lock", label: "Secure Entry", desc: "Smart lock + intercom" },
  { icon: "Trees", label: "Green Terrace", desc: "Rooftop garden space" },
];

// ─────────────────────────────────────────────
//  📊  WHY CHOOSE US — STATS
// ─────────────────────────────────────────────
export const STATS = [
  { value: 100, suffix: "+", label: "Happy Residents" },
  { value: 5, suffix: "+", label: "Years of Trust" },
  { value: 4.9, suffix: "★", label: "Avg Rating", decimal: true },
  { value: 24, suffix: "/7", label: "Support" },
];

export const WHY_FEATURES = [
  {
    icon: "MapPin",
    title: "Prime Location",
    desc: "Walking distance from top colleges, IT parks, metro stations, and city conveniences.",
  },
  {
    icon: "IndianRupee",
    title: "Transparent Pricing",
    desc: "No hidden charges. Flat monthly pricing with everything included.",
  },
  {
    icon: "Home",
    title: "Fully Furnished",
    desc: "Move in with just your suitcase — beds, storage, desks, and appliances included.",
  },
  {
    icon: "Shield",
    title: "Secure & Safe",
    desc: "Verified residents, CCTV, secure entry, and a responsible caretaker always on-site.",
  },
  {
    icon: "Heart",
    title: "Homely Atmosphere",
    desc: "A warm, inclusive community where residents look out for each other.",
  },
  {
    icon: "Headphones",
    title: "Prompt Support",
    desc: "Any maintenance issue is addressed within 24 hours, guaranteed.",
  },
];

// ─────────────────────────────────────────────
//  💬  TESTIMONIALS
//  Add/remove testimonials here.
// ─────────────────────────────────────────────
export const TESTIMONIALS = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "MBA Student, Symbiosis",
    avatar: "https://api.dicebear.com/7.x/personas/svg?seed=priya",
    rating: 5,
    text: "Serenity Stays completely changed my hostel experience. The rooms are spotless, the WiFi is fast, and the staff genuinely care. I've been here 18 months and wouldn't trade it for anything.",
  },
  {
    id: 2,
    name: "Rahul Mehta",
    role: "Software Engineer, TCS",
    avatar: "https://api.dicebear.com/7.x/personas/svg?seed=rahul",
    rating: 5,
    text: "After moving from Delhi for work, I was anxious about finding decent accommodation in Pune. This place exceeded every expectation — it's clean, safe, affordable, and the community is amazing.",
  },
  {
    id: 3,
    name: "Ananya Bose",
    role: "B.Tech Student, VIT Pune",
    avatar: "https://api.dicebear.com/7.x/personas/svg?seed=ananya",
    rating: 5,
    text: "The study area is quiet, the food is genuinely home-cooked, and I never feel unsafe here. My parents were initially worried but after seeing the place they were completely reassured.",
  },
  {
    id: 4,
    name: "Karthik Nair",
    role: "Data Analyst, Infosys",
    avatar: "https://api.dicebear.com/7.x/personas/svg?seed=karthik",
    rating: 5,
    text: "Transparent pricing, zero hidden costs, and the caretaker responds to any issue within hours. Best PG I've stayed in across three cities.",
  },
  {
    id: 5,
    name: "Sneha Patil",
    role: "CA Student, ICAI Pune",
    avatar: "https://api.dicebear.com/7.x/personas/svg?seed=sneha",
    rating: 5,
    text: "The quiet study corner saved my exam season! Good food, great friends, and a location that's extremely convenient. Highly recommend to any girl looking for a safe PG in Pune.",
  },
];

// ─────────────────────────────────────────────
//  ❓  FAQ
//  Add/edit questions freely.
// ─────────────────────────────────────────────
export const FAQS = [
  {
    q: "Is food included in the rent?",
    a: "Food is optional. We offer a meal plan (breakfast + dinner) for an additional ₹2,500/month. The meals are freshly prepared and change daily. You can also opt in or out monthly.",
  },
  {
    q: "What are the visiting hours for guests?",
    a: "Guests may visit between 9 AM and 9 PM in the common areas. Overnight guests are not permitted as per house rules to ensure the safety and comfort of all residents.",
  },
  {
    q: "Is there a curfew?",
    a: "There is no strict curfew for working professionals. Students are requested to return by 10:30 PM. Late arrivals are accommodated via intercom access — just inform the caretaker in advance.",
  },
  {
    q: "How fast is the WiFi?",
    a: "We provide a dedicated 100 Mbps fibre broadband connection. The network is split across floors to maintain speed consistency for all residents.",
  },
  {
    q: "Is laundry service available?",
    a: "Yes! Washing machines are available on each floor for resident use. Iron and ironing boards are available in the common area.",
  },
  {
    q: "What documents are required for admission?",
    a: "We require: Aadhaar card, one passport photo, parent/guardian contact, and a college/office ID or offer letter. Verification is done to ensure community safety.",
  },
  {
    q: "What is the notice period to vacate?",
    a: "We request a 30-day notice period before vacating. This helps us plan appropriately and ensures your security deposit is returned promptly.",
  },
  {
    q: "Is the PG co-ed or gender-specific?",
    a: "We have separate floors for male and female residents with independent washrooms and common spaces. Both genders are welcome.",
  },
];

// ─────────────────────────────────────────────
//  📍  LOCATION — NEARBY PLACES
// ─────────────────────────────────────────────
export const NEARBY = [
  { icon: "GraduationCap", label: "Symbiosis College", dist: "5 min walk" },
  { icon: "GraduationCap", label: "MIT Pune", dist: "10 min" },
  { icon: "Building2", label: "Baner IT Hub", dist: "7 min" },
  { icon: "Train", label: "Shivajinagar Station", dist: "20 min" },
  { icon: "ShoppingBag", label: "Westend Mall", dist: "12 min" },
  { icon: "Hospital", label: "Ruby Hall Clinic", dist: "15 min" },
];

// ─────────────────────────────────────────────
//  🔗  NAV LINKS
// ─────────────────────────────────────────────
export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Rooms", href: "#rooms" },
  { label: "Gallery", href: "#gallery" },
  { label: "Amenities", href: "#amenities" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
];
