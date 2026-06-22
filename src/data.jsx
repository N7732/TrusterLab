const SERVICES = [
  {
    id: "digital",
    title: "Digital Printing",
    description: "Ultra-high resolution results for marketing collateral, luxury brochures, and corporate portfolios with exceptional detail.",
    icon: "Printer",
    accentClass: "text-secondary bg-secondary/10 hover:bg-secondary/20"
  },
  {
    id: "branding",
    title: "Branding & Identity",
    description: "Bespoke design systems, business cards, and brand kits engineered to embody the soul of your premium brand.",
    icon: "Palette",
    accentClass: "text-tertiary bg-tertiary/10 hover:bg-tertiary/20"
  },
  {
    id: "large",
    title: "Large Format Banners",
    description: "Atmospheric vinyl banners, high-contrast exhibition posters, and structural signage that command respect from a distance.",
    icon: "LayoutGrid",
    accentClass: "text-secondary bg-secondary/10 hover:bg-secondary/20"
  },
  {
    id: "copying",
    title: "Document Copying",
    description: "High-speed, high-fidelity replication of documents, blueprints, and architectural drawings.",
    icon: "Copy",
    accentClass: "text-tertiary bg-tertiary/10 hover:bg-tertiary/20"
  },
  {
    id: "scanning",
    title: "Precision Scanning",
    description: "Optical digitization of physical media up to large format, ensuring pixel-perfect archival quality.",
    icon: "Scan",
    accentClass: "text-secondary bg-secondary/10 hover:bg-secondary/20"
  }
];
const TESTIMONIALS = [
  {
    id: "1",
    name: "Alexander Vance",
    company: "Vance Luxury Real Estate",
    rating: 5,
    avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDe4L2DG2OsvjXkrVxz4tr7YMYYd1YpEkr7lMASh-90t3DxLd3JtilJOT_njQec0H4de9SOOCc09ulBmuryxu_WZfzV2KcpaWg4JiwR7Y53sPZxfIa8wgm9jO_fu4jLUiIdKkE74dn5Kpuk3hwxQTTBGGtq2Wt7OiL5pUiyk6tdOFM7WQfyskeDIBlul3-wjQF_EmKzx4Rlqith5NkhM4qKvhCaoJ0IUXsFUE0pG7gTI4xGLWKw_gRiFhy8WdExcZa0_d0497ONdcQ",
    feedback: `"RICHTECH's attention to detail is staggering. Our property brochures feel like art pieces rather than marketing materials. The physical weight of their double-thick cotton stock is unmatched."`
  },
  {
    id: "2",
    name: "Elena Rossi",
    company: "Moda International",
    rating: 5,
    avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCVEvHM5vfet1cy_6cNv2ydpvMqBu9-5F73EsDRImSW88q3AnPMn4OfQvNASqt2y3pmtMQ2KqZmKWErSO3BS98boWFDdMDhg0bWDh13Jk7_hczTvBXJ88kBLkCsFn6oLw3QSxBSpFrhxHjRLprec9A_cYDchAvqTXITgF7pHJy0Twx3B_aKwADwia78WmgSUGfmwSUPqKuNw8R2J0fpvosLKoV7v2BfX2TudH-HVz8-zKiKpco_35U9gpGyzXwEOKre2cHZsY6MGaY",
    feedback: '"The color fidelity they achieved for our Milan fashion week runway invitations was beyond our expectations. Simply technical and tactile perfection."'
  },
  {
    id: "3",
    name: "Marcus Thorne",
    company: "Thorne Tech Solutions",
    rating: 5,
    avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuC9VGZIKVfPY35UH1tO2bDoswsZ5C8p0FN83_sX4K2sxdf_IK8sMh8OSYPmcCVdxiiKyl_SMwNwwSo3e-xh4ncRRF26Yy3-tPjOTkbT2A9160LuX4PUnJByzGu6WcTZKjKX59qJfT45P84rYAR0fyOn-x0Iy31gqyXr-t4nsX5AkgW2_f1cnQjm-to0vtguGvaXUUSE4FgwN3A5b63E10woG_m2Dh0KXYTcv3Hd2D6WEllr1TdbhF00-MlJZg24xViJ6oYkcptgxKw",
    feedback: '"Fast, hyper-precise, and elite. RICHTECH is the only partner we trust for our global shareholder packages and limited-edition tech documentation."'
  }
];
const PAPER_TYPES = [
  { id: "matte", name: "Refined Matte", description: "Smooth, anti-reflexive visual finish, perfect for luxury books and brochures.", weightGsm: 300 },
  { id: "glossy", name: "Satin High-Gloss", description: "Deep, rich contrast that brings vibrant photography and offset ink layers to life.", weightGsm: 350 },
  { id: "cotton", name: "Elite Touch Cotton", description: "Soft, fibrous tactile feel. Heavily weighted paper that commands a premium look.", weightGsm: 450 },
  { id: "linen", name: "Textured Linen Blend", description: "Woven organic horizontal texture, offering high-depth tactile feel for corporate stationery.", weightGsm: 300 },
  { id: "kraft", name: "Recycled Kraft Stock", description: "Earthy, rustic brown visual tone. Highly durable, ecological, raw and authentic.", weightGsm: 280 }
];
const TIME_SLOTS = [
  "09:00 AM - 11:00 AM",
  "11:00 AM - 01:00 PM",
  "02:00 PM - 04:00 PM",
  "04:00 PM - 06:00 PM"
];
const PRODUCT_CATALOG = [
  { type: "Business Card", basePrice: 0.45, unitName: "card" },
  { type: "T-Shirt", basePrice: 18.5, unitName: "shirt" },
  { type: "Flyer / Brochure", basePrice: 0.85, unitName: "brochure" },
  { type: "Poster", basePrice: 12, unitName: "poster" },
  { type: "Packaging Mockup", basePrice: 35, unitName: "mockup" }
];
export {
  PAPER_TYPES,
  PRODUCT_CATALOG,
  SERVICES,
  TESTIMONIALS,
  TIME_SLOTS
};
