export const collections = [
  {
    id: "women",
    number: "01",
    name: "Women",
    slug: "/women",
    tagline: "Graceful weaves & contemporary silhouettes",
    description:
      "From heirloom Kanchipuram silk sarees and breathable handloom cottons to tailored churidars and everyday kurtis crafted for comfort and celebration.",
    image: "/images/women/women-collection.jpg",
    heroImage: "/images/hero/hero-women.jpg",
    subcategories: ["Silk Sarees", "Cotton Sarees", "Churidars", "Kurtis"],
  },
  {
    id: "men",
    number: "02",
    name: "Men",
    slug: "/men",
    tagline: "Tailored poise & classic South Indian tradition",
    description:
      "Crisp formal shirts, relaxed casuals, pure cotton-silk veshtis, and festive kurtas built for every hour of the day.",
    image: "/images/products/mens-formal-shirt-sky.jpg",
    heroImage: "/images/hero/hero-men.jpg",
    subcategories: [
      "Formal Shirts",
      "Casual Shirts",
      "Veshtis",
      "Kurtas",
    ],
    cardTags: ["Formal Shirts", "Casual Shirts", "Veshtis", "Kurtas"],
  },
  {
    id: "kids",
    number: "03",
    name: "Kids",
    slug: "/kids",
    tagline: "Bright festive styles & gentle everyday wear",
    description:
      "Soft organic babywear, embroidered party frocks, festive pattu pavadai sets, boys' ethnic coordinates, and comfortable school essentials.",
    image: "/images/kids/kids-collection.jpg",
    heroImage: "/images/hero/hero-kids.jpg",
    subcategories: [
      "Babywear",
      "Girls' Frocks",
      "Boys' Sets",
      "Traditional Kidswear",
      "School Wear",
    ],
    cardTags: ["Babywear", "Frocks", "Boys' Sets", "School Wear"],
  },
  {
    id: "wedding",
    number: "04",
    name: "Wedding",
    slug: "/wedding",
    tagline: "Heirloom grandeur for life's milestones",
    description:
      "Radiant bridal Kanchipuram silks, classic groom silk shirt and kasavu veshti sets, reception wear, and coordinated family ensembles.",
    image: "/images/products/wedding-groom-set.jpg",
    heroImage: "/images/wedding/wedding-collection.jpg",
    subcategories: [
      "Bridal Silk Sarees",
      "Groom Sets",
      "Reception Wear",
      "Wedding Shirts",
      "Family Wedding Collections",
    ],
    cardTags: [
      "Bridal Silks",
      "Groom Sets",
      "Reception Wear",
      "Family Sets",
    ],
  },
];

export const categoryQuickLinks = [
  {
    label: "New In",
    href: "/new-in",
    image: "/images/showroom/showroom-sarees.jpg",
  },
  {
    label: "Bridal",
    href: "/wedding?sub=Bridal+Silk+Sarees",
    image: "/images/products/kanchi-silk-red-full.jpg",
  },
  {
    label: "Festive",
    href: "/wedding?sub=Groom+Sets",
    image: "/images/products/wedding-groom-set.jpg",
  },
  {
    label: "Sarees",
    href: "/women?sub=Silk+Sarees",
    image: "/images/women/women-collection.jpg",
  },
  {
    label: "Veshtis",
    href: "/men?sub=Veshtis",
    image: "/images/hero/hero-men.jpg",
  },
  {
    label: "Shirts",
    href: "/men?sub=Formal+Shirts",
    image: "/images/products/mens-formal-shirt-sky.jpg",
  },
  {
    label: "Kids",
    href: "/kids",
    image: "/images/products/kids-pattu-pavadai.jpg",
  },
  {
    label: "School",
    href: "/kids?sub=School+Wear",
    image: "/images/kids/school-wear/school1.jpg",
  },
];

export const occasions = [
  {
    id: "wedding",
    title: "Wedding",
    subtitle: "Bridal silks, groom sets & muhurtham grandeur",
    href: "/wedding",
    image: "/images/wedding/wedding-collection.jpg",
  },
  {
    id: "festival",
    title: "Festival",
    subtitle: "Vibrant weaves for Pongal, Onam, Deepavali & Christmas",
    href: "/new-in",
    image: "/images/products/kids-pattu-pavadai.jpg",
  },
  {
    id: "engagement",
    title: "Engagement",
    subtitle: "Statement reception drapes & tailored menswear",
    href: "/wedding?sub=Reception+Wear",
    image: "/images/products/kanchi-silk-red-full.jpg",
  },
  {
    id: "family-functions",
    title: "Family Functions",
    subtitle: "Coordinated styles across every generation",
    href: "/kids",
    image: "/images/hero/hero-kids.jpg",
  },
  {
    id: "traditional-wear",
    title: "Traditional Wear",
    subtitle: "Temple-border kasavu veshtis & handloom sarees",
    href: "/men?sub=Veshtis",
    image: "/images/hero/hero-men.jpg",
  },
  {
    id: "everyday-wear",
    title: "Everyday Wear",
    subtitle: "Breathable cotton kurtis, shirts & daily essentials",
    href: "/men?sub=Formal+Shirts",
    image: "/images/showroom/showroom-mens.jpg",
  },
];

export const familyLooks = [
  {
    id: "wedding-family-look",
    title: "Wedding Family Look",
    description:
      "Harmonious Kanchipuram silks for the bride and women of the family paired with gold-kasavu veshtis and silk shirts.",
    href: "/wedding",
    image: "/images/wedding/wedding-collection.jpg",
    tags: ["Bridal Silk", "Kasavu Veshti", "Family Sets"],
  },
  {
    id: "festive-family-look",
    title: "Festive Family Look",
    description:
      "Joyful jewel-toned sarees, embroidered kurtas, and bright pattu pavadai & frock sets made for celebration mornings.",
    href: "/kids",
    image: "/images/hero/hero-kids.jpg",
    tags: ["Kids Pattu", "Silk Kurtas", "Festive Edit"],
  },
  {
    id: "traditional-family-look",
    title: "Traditional Family Look",
    description:
      "Timeless South Indian royal-blue and temple-border silk drapes with crisp ivory cotton-silk menswear.",
    href: "/women?sub=Silk+Sarees",
    image: "/images/hero/hero-women.jpg",
    tags: ["Temple Border", "Kanchipuram Silk", "Classic Heritage"],
  },
];
