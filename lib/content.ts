export type GalleryImage = {
  src: string;
  alt: string;
};

export const STORE = {
  name: "Taza Mandi",
  description:
    "Authentic Mandi restaurant serving a variety of chicken, beef, and Al-Faham preparations.",
  serviceOptions: "Reservations required · All you can eat · Happy-hour food",
  address: "SH 71, Kottakkal, Keralam 676503",
  addressLines: ["SH 71, Kottakkal", "Keralam 676503"] as [string, string],
  phone: "095448 48585",
  phoneHref: "tel:+919544848585",
  hours: "Open · Closes 11 PM",
  priceRanges: ["₹1–200", "₹200–400", "₹400–600"],
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Taza%20Mandi%2C%20SH%2071%2C%20Kottakkal%2C%20Keralam%20676503",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Taza%20Mandi%2C%20SH%2071%2C%20Kottakkal%2C%20Keralam%20676503",
};

export const DRINKS: GalleryImage[] = [
  { src: "/images/drink-1.jpg", alt: "House mocktail with citrus garnish" },
  { src: "/images/featured/mango-lassi.jpg", alt: "Sweet mango lassi in a glass" },
  { src: "/images/drink-3.jpg", alt: "Fresh fruit mocktail served chilled" },
];

export const GALLERY: GalleryImage[] = [
  {
    src: "/images/gal-1.jpg",
    alt: "Creamy orange curry with chicken pieces in a metal bowl, garnished with cream and served with naan and green chutney.",
  },
  {
    src: "/images/gal-2.jpg",
    alt: "Chickpea curry garnished with red onion and herbs, served with fried breads, green chutney, and lime.",
  },
  {
    src: "/images/gal-3.jpg",
    alt: "Spiced curry garnished with cilantro in a metal serving bowl, accompanied by grilled chicken and yellow rice.",
  },
  {
    src: "/images/gal-4.jpg",
    alt: "Four golden vegetable fritters arranged around a small bowl of green chutney on a white plate.",
  },
  {
    src: "/images/gal-5.png",
    alt: "Golden soufflé-style dessert topped with orange sauce, served with whipped cream, a cherry, and mint on a rustic plate.",
  },
  {
    src: "/images/gal-6.jpg",
    alt: "Glazed chicken pieces topped with sesame seeds, scallions, and sliced garlic in a blue ceramic bowl.",
  },
  {
    src: "/images/gal-7.jpg",
    alt: "Golden fried flatbread served in a lined decorative basket, with assorted curries, rice, naan, and dipping sauces in the background.",
  },
  {
    src: "/images/gal-8.jpg",
    alt: "A shared table spread with curries, yellow rice dishes, salad, creamy dip, and drinks on a wooden table.",
  },
  {
    src: "/images/gal-9.jpg",
    alt: "Golden fried samosas served on a white napkin with green chilies and two cups of tea on a wooden board.",
  },
];

export const CATERING_CARDS = [
  {
    image: "/images/cat-1.jpg",
    title: "Unlimited feasts",
    text: "All-you-can-eat Mandi dining, made for long lunches and full tables with family and friends.",
  },
  {
    image: "/images/cat-2.jpg",
    title: "Flame-grilled favourites",
    text: "Chicken, beef, and Al-Faham preparations, cooked with care and served hot from the kitchen.",
  },
  {
    image: "/images/cat-3.jpg",
    title: "Sides for the table",
    text: "Breads, chutneys, and happy-hour bites that make every meal easy to share.",
  },
];

export const HIGHLIGHTS = [
  {
    kicker: "What we serve",
    title: "Authentic Mandi",
    text: "Taza Mandi serves a variety of chicken, beef, and Al-Faham preparations. Dine in with family and friends on SH 71 in Kottakkal or Tirur for fragrant rice, bold spices, and generous sides.",
  },
  {
    kicker: "Service options",
    title: "All you can eat",
    text: "Kottakkal: Reservations required · All you can eat · Happy-hour food. Tirur: All you can eat · Private dining room. Call your nearest branch to plan your visit.",
  },
  {
    kicker: "Price per person",
    title: "₹1–600",
    text: "Guests report prices of ₹1–200, ₹200–400, or ₹400–600 per person. This range was reported by 24 people. Call 095448 48585 or 095265 05051 to reserve your table.",
  },
];

export type LocationInfo = {
  id: "kottakkal" | "tirur";
  name: string;
  shortName: string;
  mapEmbed: string;
  mapAlt: string;
  addressLines: [string, string];
  serviceOptions: string;
  hours: string | null;
  phone: string;
  phoneHref: string;
  directionsUrl: string;
  mapsUrl: string;
};

export const LOCATIONS: LocationInfo[] = [
  {
    id: "kottakkal",
    name: "Kottakkal, Keralam",
    shortName: "Kottakkal",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62671.224102977!2d75.93095712740376!3d10.967033033411637!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba7b4b9e6480de7%3A0x7af521fbedf42982!2sTaza%20Mandi!5e0!3m2!1sen!2sin!4v1797667951395!5m2!1sen!2sin",
    mapAlt: "Google Map showing Taza Mandi in Kottakkal, Keralam",
    addressLines: ["SH 71, Kottakkal", "Keralam 676503"],
    serviceOptions: "Reservations required · All you can eat · Happy-hour food",
    hours: "Open · Closes 11 PM",
    phone: "095448 48585",
    phoneHref: "tel:+919544848585",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Taza%20Mandi%2C%20SH%2071%2C%20Kottakkal%2C%20Keralam%20676503",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Taza%20Mandi%2C%20SH%2071%2C%20Kottakkal%2C%20Keralam%20676503",
  },
  {
    id: "tirur",
    name: "Tirur, Keralam",
    shortName: "Tirur",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62678.94065754256!2d75.85670484863282!3d10.9305681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba7b319982150e9%3A0x5150544bc9fcd0da!2sTaza%20Mandi!5e0!3m2!1sen!2sin!4v1797667983372!5m2!1sen!2sin",
    mapAlt: "Google Map showing Taza Mandi in Tirur, Keralam",
    addressLines: ["Alinchuvad, SH 71, Tirur", "Keralam 676101"],
    serviceOptions: "All you can eat · Private dining room",
    hours: null,
    phone: "095265 05051",
    phoneHref: "tel:+919526505051",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Taza%20Mandi%2C%20Alinchuvad%2C%20SH%2071%2C%20Tirur%2C%20Keralam%20676101",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Taza%20Mandi%2C%20Alinchuvad%2C%20SH%2071%2C%20Tirur%2C%20Keralam%20676101",
  },
];

export const NAV_LINKS = [
  { label: "Menu", href: "/menu" },
  { label: "Our Story", href: "/#story" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Reservations", href: "/#reserve" },
];

export const MORE_LINKS = [
  { label: "Our Locations", href: "/#locations" },
  { label: "Good to Know", href: "/#highlights" },
  { label: "Gatherings & Groups", href: "/#events" },
  { label: "FAQs", href: "/#faq" },
  { label: "Call Us", href: STORE.phoneHref },
];

export const FOOTER_LINKS = [
  { label: "Menu", href: "/menu" },
  { label: "Our Story", href: "/#story" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Reservations", href: "/#reserve" },
  { label: "Our Locations", href: "/#locations" },
  { label: "Good to Know", href: "/#highlights" },
  { label: "Gatherings & Groups", href: "/#events" },
  { label: "FAQs", href: "/#faq" },
  { label: "Call Us", href: STORE.phoneHref },
];

export const FOOTER_FOOD_LINKS = [
  { label: "Mandi plates", href: "/menu#mandi" },
  { label: "Chicken & Al-Faham", href: "/menu#alfaham" },
  { label: "Mandi rice", href: "/menu#mandi-rice" },
  { label: "Sides & sauces", href: "/menu#extras" },
];

export const FOOTER_DRINK_LINKS = [
  { label: "Lime", href: "/menu#drinks" },
  { label: "Mint lime", href: "/menu#drinks" },
  { label: "Pineapple lime", href: "/menu#drinks" },
  { label: "Mojito", href: "/menu#drinks" },
];

export type MenuItem = {
  name: string;
  description: string;
  price?: number;
  variants?: { label: string; price: number }[];
  tag?: string;
};

export type MenuCategory = {
  id: string;
  title: string;
  note: string;
  items: MenuItem[];
};

export const MENU_POPULAR: { name: string; image: string; price: number | null }[] = [
  { name: "Chicken Mandi", image: "/images/menu/chicken-mandi.jpg", price: null },
  { name: "Beef Mandi", image: "/images/menu/beef-mandi.jpg", price: null },
  { name: "Honey Pepper Al-Faham Mandi", image: "/images/menu/honey-pepper-alfaham-mandi.jpg", price: null },
  { name: "Mojito", image: "/images/menu/mojito.jpg", price: 70 },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "mandi",
    title: "Mandi plates",
    note: "Slow-cooked meat served over fragrant Mandi rice. Portion prices vary by branch — call your branch to confirm.",
    items: [
      {
        name: "Chicken Mandi",
        description: "Juicy chicken cooked in traditional Mandi style, served with aromatic Mandi rice.",
        tag: "Most ordered",
      },
      {
        name: "Beef Mandi",
        description: "Tender beef slow-cooked with warm spices, served over fragrant Mandi rice.",
        tag: "Guest favourite",
      },
      {
        name: "Mutton Mandi",
        description: "Soft mutton cooked in Mandi spices and served with aromatic rice.",
      },
      {
        name: "Kuzhi Mandi",
        description: "Our house Kuzhi Mandi: spiced meat and Mandi rice slow-cooked in a traditional pot.",
        tag: "Must try",
      },
      {
        name: "Jellikettu Mandi",
        description: "A special shareable Mandi platter, loaded with spiced meat and fragrant rice.",
      },
      {
        name: "Cashew Al-Faham Mandi",
        description: "Flame-grilled Al-Faham chicken topped with roasted cashew and served with Mandi rice.",
      },
      {
        name: "Honey Pepper Al-Faham Mandi",
        description: "Al-Faham chicken glazed with honey and cracked pepper, served with Mandi rice.",
        tag: "Guest favourite",
      },
      {
        name: "Chicken Green Mandi",
        description: "Chicken in a fresh green masala, served with fragrant Mandi rice.",
      },
      {
        name: "Shawaya Mandi",
        description: "Char-grilled Shawaya chicken served with fragrant Mandi rice.",
      },
    ],
  },
  {
    id: "alfaham",
    title: "Chicken & Al-Faham Only",
    note: "Flame-grilled portions without rice. Choose Half, 3/4 or Full.",
    items: [
      {
        name: "Mandi Chicken Only",
        description: "Chicken cooked in traditional Mandi style.",
        tag: "Most ordered",
        variants: [
          { label: "Half", price: 240 },
          { label: "3/4", price: 350 },
          { label: "Full", price: 450 },
        ],
      },
      {
        name: "Normal Al-Faham Only",
        description: "Classic Al-Faham chicken, perfectly grilled.",
        variants: [
          { label: "Half", price: 280 },
          { label: "3/4", price: 420 },
          { label: "Full", price: 540 },
        ],
      },
      {
        name: "Pepper Al-Faham Only",
        description: "Al-Faham chicken marinated with black pepper.",
        tag: "Must try",
        variants: [
          { label: "Half", price: 280 },
          { label: "3/4", price: 420 },
          { label: "Full", price: 540 },
        ],
      },
      {
        name: "Honey Al-Faham Only",
        description: "Sweet and savoury Al-Faham chicken with honey glaze.",
        variants: [
          { label: "Half", price: 280 },
          { label: "3/4", price: 420 },
          { label: "Full", price: 540 },
        ],
      },
      {
        name: "Peri Peri Al-Faham Only",
        description: "Spicy Peri Peri flavoured Al-Faham chicken.",
        tag: "Spicy",
        variants: [
          { label: "Half", price: 280 },
          { label: "3/4", price: 420 },
          { label: "Full", price: 540 },
        ],
      },
      {
        name: "Honey Chilli Al-Faham Only",
        description: "Al-Faham chicken with a sweet and spicy honey chilli sauce.",
        variants: [
          { label: "Half", price: 280 },
          { label: "3/4", price: 420 },
          { label: "Full", price: 540 },
        ],
      },
      {
        name: "Jallikkattu Al-Faham Only",
        description: "Spicy and flavourful Jallikkattu style Al-Faham chicken.",
        tag: "Spicy",
        variants: [
          { label: "Half", price: 310 },
          { label: "3/4", price: 470 },
          { label: "Full", price: 580 },
        ],
      },
    ],
  },
  {
    id: "mandi-rice",
    title: "Mandi Rice Only",
    note: "Fragrant Mandi rice, cooked the traditional way. Add a chicken or Al-Faham portion to make a full plate.",
    items: [
      {
        name: "Mandi Rice Only",
        description: "Flavourful aromatic rice, traditionally cooked for Mandi.",
        variants: [
          { label: "Qtr", price: 110 },
          { label: "Half", price: 200 },
          { label: "3/4", price: 300 },
          { label: "Full", price: 400 },
        ],
      },
    ],
  },
  {
    id: "drinks",
    title: "Drinks",
    note: "Fresh juices and coolers to finish your meal.",
    items: [
      {
        name: "Lime",
        description: "Refreshing fresh lime juice.",
        price: 20,
      },
      {
        name: "Mint Lime",
        description: "Cool and refreshing mint flavoured lime juice.",
        price: 30,
      },
      {
        name: "Pineapple Lime",
        description: "Sweet and tangy pineapple lime juice.",
        price: 30,
      },
      {
        name: "Mojito",
        description: "Classic Mojito, a refreshing mint and lime drink.",
        price: 70,
      },
    ],
  },
  {
    id: "extras",
    title: "Sides & Sauces",
    note: "Little extras for the table.",
    items: [
      {
        name: "Mayonnaise",
        description: "Creamy classic mayonnaise sauce.",
        variants: [
          { label: "Small", price: 20 },
          { label: "Large", price: 30 },
        ],
      },
    ],
  },
];
