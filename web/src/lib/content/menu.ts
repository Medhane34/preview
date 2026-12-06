/**
 * Menu content — generated placeholder copy.
 *
 * Names are real Turkish dishes; descriptions, prices and every number are invented
 * for the preview and are flagged in the UI with <PlaceholderMark />. Replace the
 * whole block when the kitchen sends the real menu (this is the shape Sanity will
 * later emit, so the components will not change).
 */

export interface MenuItem {
  name: string;
  description: string;
  /** ETB, placeholder. */
  price: number;
  tag?: string;
  /** 0–3 */
  spice?: number;
  dietary?: string[];
}

export interface MenuCategory {
  id: string;
  /** Tab label. */
  label: string;
  /** One line above the list. */
  note: string;
  image: string;
  imageAlt: string;
  items: MenuItem[];
}

export const menuIntro = {
  eyebrow: "Culinary selection",
  title: "Our Menu",
  intro:
    "Charcoal, meze and the long Ottoman table. Pick a course — the kitchen runs the whole list from lunch until close.",
  cta: "Request the full menu on WhatsApp",
} as const;

export const menuCategories: MenuCategory[] = [
  {
    id: "cold-mezes",
    label: "Cold Mezes",
    note: "Made each morning, dressed to order. Order three and the table is already talking.",
    image: "/images/dish-mezze.jpg",
    imageAlt: "Overhead view of Turkish mezze in small copper bowls on cream linen",
    items: [
      {
        name: "Hummus",
        description: "Chickpeas, tahini, lemon and olive oil, finished with a pool of butter.",
        price: 280,
        dietary: ["Vegan"],
      },
      {
        name: "Muhammara",
        description: "Roasted red pepper with walnut and pomegranate molasses.",
        price: 300,
        spice: 1,
        dietary: ["Vegan"],
      },
      {
        name: "Haydari",
        description: "Strained yoghurt with garlic, mint and a slick of olive oil.",
        price: 270,
        dietary: ["Vegetarian"],
      },
      {
        name: "Ezme",
        description: "Tomato, pepper and onion chopped fine, with pomegranate and chilli.",
        price: 290,
        spice: 2,
        dietary: ["Vegan"],
      },
      {
        name: "Yaprak Sarma",
        description: "Vine leaves rolled with rice, currants and pine nuts, served cool.",
        price: 320,
        dietary: ["Vegetarian"],
      },
      {
        name: "Mezze Selection",
        description: "Seven small plates from this list, plus bread straight from the oven.",
        price: 480,
        tag: "Most shared",
        dietary: ["Vegetarian"],
      },
    ],
  },
  {
    id: "hot-appetizers",
    label: "Hot Appetizers",
    note: "Out of the fryer and off the charcoal — these arrive fast and disappear faster.",
    image: "/images/menu-hot-mezze.jpg",
    imageAlt: "Crisp filo rolls, fried calamari and warm hummus in copper dishes",
    items: [
      {
        name: "Sigara Böreği",
        description: "Thin filo rolled with white cheese and parsley, fried until it shatters.",
        price: 300,
        dietary: ["Vegetarian"],
      },
      {
        name: "Kalamar Tava",
        description: "Squid rings in a light crust with tarator and lemon.",
        price: 480,
      },
      {
        name: "Patlıcan Kızartma",
        description: "Fried aubergine with tomato sauce and yoghurt.",
        price: 320,
        dietary: ["Vegetarian"],
      },
      {
        name: "İçli Köfte",
        description: "Bulgur shells filled with minced lamb and walnut, fried to order.",
        price: 360,
      },
      {
        name: "Karides Güveç",
        description: "Prawns baked in tomato, garlic and melted cheese.",
        price: 520,
        spice: 1,
      },
    ],
  },
  {
    id: "salads",
    label: "Salads",
    note: "Chopped, not tossed — the Turkish way, with sumac and good olive oil.",
    image: "/images/menu-salads.jpg",
    imageAlt: "Bowls of ezme, shepherd salad and purslane salad on cream linen",
    items: [
      {
        name: "Çoban Salatası",
        description: "Tomato, cucumber, onion and parsley with sumac and white cheese.",
        price: 280,
        dietary: ["Vegetarian"],
      },
      {
        name: "Semizotu",
        description: "Purslane with garlic yoghurt and olive oil.",
        price: 290,
        dietary: ["Vegetarian"],
      },
      {
        name: "Gavurdağı",
        description: "Tomato and onion with walnut and pomegranate molasses.",
        price: 320,
        dietary: ["Vegan"],
      },
      {
        name: "Piyaz",
        description: "White beans, onion and parsley with egg and olive oil.",
        price: 260,
        dietary: ["Vegetarian"],
      },
    ],
  },
  {
    id: "chicken",
    label: "Chicken Dishes",
    note: "Marinated overnight, grilled over charcoal — never on a flat top.",
    image: "/images/menu-chicken.jpg",
    imageAlt: "Charcoal-grilled chicken skewers with peppers, wings and rice pilaf",
    items: [
      {
        name: "Tavuk Şiş",
        description: "Chicken skewers with peppers, rice pilaf and salad.",
        price: 520,
      },
      {
        name: "Tavuk Kanat",
        description: "Charcoal wings with sumac onions and warm pide.",
        price: 490,
        spice: 1,
      },
      {
        name: "Chicken Adana",
        description: "Hand-minced chicken with urfa biber, pressed on flat skewers.",
        price: 560,
        spice: 2,
      },
      {
        name: "Beyti Chicken",
        description: "Wrapped in lavash with yoghurt and a spoon of chilli butter.",
        price: 580,
        spice: 1,
      },
    ],
  },
  {
    id: "kebabs",
    label: "Kebabs",
    note: "The reason the room smells the way it does. All served with rice, salad and grilled vegetables.",
    image: "/images/dish-adana.jpg",
    imageAlt: "Adana kebab on a copper plate with sumac onions and charred flatbread",
    items: [
      {
        name: "Adana Kebab",
        description: "Hand-minced lamb with urfa biber, charred over the ocakbaşı.",
        price: 640,
        tag: "Chef's pick",
        spice: 3,
      },
      {
        name: "Saray Kebabı",
        description: "Seven kinds of marinated chicken and meat, grilled on charcoal.",
        price: 720,
      },
      {
        name: "Har Kebabı",
        description: "Marinated minced lamb and beef with rice, salad and special sauce.",
        price: 690,
        spice: 1,
      },
      {
        name: "Ramos Kebabı",
        description: "Beyti style, wrapped in lavash with yoghurt and tomato sauce.",
        price: 700,
      },
      {
        name: "Kosova Kebabı",
        description: "Kebab on roasted bread with yoghurt and special sauce.",
        price: 680,
      },
      {
        name: "Hakos Kebabı",
        description: "Minced beef, charcoal-grilled, with rice, potatoes and salad.",
        price: 660,
      },
      {
        name: "Sadrazam Kebabı",
        description: "Minced lamb with rice, salad, potatoes and special sauce.",
        price: 690,
      },
      {
        name: "Karışık Izgara",
        description: "The mixed grill for two: lamb, chicken, kofta and wings.",
        price: 890,
        tag: "For two",
      },
    ],
  },
  {
    id: "ottoman",
    label: "Ottoman Cuisine",
    note: "Palace kitchen cooking — slow, sweet-spiced and built for bread.",
    image: "/images/menu-ottoman.jpg",
    imageAlt: "Lamb stew on smoky aubergine puree and manti dumplings with yoghurt",
    items: [
      {
        name: "Hünkar Beğendi",
        description: "Lamb stew over smoked aubergine puree with kasseri.",
        price: 620,
        tag: "House classic",
      },
      {
        name: "Karnıyarık",
        description: "Aubergine split and filled with minced lamb, baked in tomato.",
        price: 540,
      },
      {
        name: "Mantı",
        description: "Hand-folded dumplings with garlic yoghurt, chilli butter and mint.",
        price: 480,
        dietary: ["Vegetarian"],
      },
      {
        name: "İskender",
        description: "Sliced kebab over pide with tomato sauce, yoghurt and butter.",
        price: 680,
      },
      {
        name: "Kuru Fasulye",
        description: "White beans stewed with tomato and pepper, served with rice.",
        price: 420,
        dietary: ["Vegan"],
      },
    ],
  },
  {
    id: "seafood",
    label: "Seafood",
    note: "Whole fish and charcoal prawns, from the morning catch.",
    image: "/images/menu-seafood.jpg",
    imageAlt: "Whole grilled sea bass on a copper platter with lemon and prawns",
    items: [
      {
        name: "Levrek Izgara",
        description: "Whole sea bass over charcoal with lemon, parsley and olive oil.",
        price: 780,
        tag: "Whole fish",
      },
      {
        name: "Çupra",
        description: "Grilled sea bream with a rocket and onion salad.",
        price: 760,
      },
      {
        name: "Karides Şiş",
        description: "Charcoal prawn skewers with garlic butter and lemon.",
        price: 720,
        spice: 1,
      },
      {
        name: "Hamsi Tava",
        description: "Anchovies fried in cornmeal, served with onion and lemon.",
        price: 520,
      },
      {
        name: "Midye Dolma",
        description: "Mussels stuffed with herbed rice, six to a plate.",
        price: 380,
      },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    note: "Cut warm from the tray, with tea you did not order but probably wanted.",
    image: "/images/dish-baklava.jpg",
    imageAlt: "Pistachio baklava pieces on a brass tray with crushed pistachio",
    items: [
      {
        name: "Pistachio Baklava",
        description: "Forty layers, Antep pistachio and honey syrup, cut warm.",
        price: 260,
        tag: "Most ordered",
        dietary: ["Vegetarian"],
      },
      {
        name: "Künefe",
        description: "Shredded pastry with cheese, baked in copper and soaked in syrup.",
        price: 340,
        dietary: ["Vegetarian"],
      },
      {
        name: "Sütlaç",
        description: "Baked rice pudding with a burnt top.",
        price: 220,
        dietary: ["Vegetarian"],
      },
      {
        name: "Kazandibi",
        description: "Caramelised milk pudding, sliced from the pan.",
        price: 240,
        dietary: ["Vegetarian"],
      },
      {
        name: "Turkish Delight",
        description: "Rose and pistachio lokum, dusted and served with coffee.",
        price: 180,
        dietary: ["Vegan"],
      },
    ],
  },
  {
    id: "drinks",
    label: "Drinks",
    note: "Tea arrives without being asked. Coffee is made one cup at a time.",
    image: "/images/menu-drinks.jpg",
    imageAlt: "Tulip glasses of tea, a copper coffee pot and ayran on a brass tray",
    items: [
      {
        name: "Turkish Tea",
        description: "Tulip glass, brewed strong, refilled until you leave.",
        price: 80,
        dietary: ["Vegan"],
      },
      {
        name: "Turkish Coffee",
        description: "Ground fine, cooked in copper, served with water and lokum.",
        price: 120,
        dietary: ["Vegan"],
      },
      {
        name: "Ayran",
        description: "Cold salted yoghurt drink.",
        price: 90,
        dietary: ["Vegetarian"],
      },
      {
        name: "Şalgam",
        description: "Fermented turnip juice from Adana — sharp, salty, worth it.",
        price: 100,
        dietary: ["Vegan"],
      },
      {
        name: "Fresh Pomegranate",
        description: "Pressed to order.",
        price: 180,
        dietary: ["Vegan"],
      },
    ],
  },
];
