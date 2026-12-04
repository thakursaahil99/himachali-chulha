/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  THE MENU: edit dishes, prices and tags here. The website menu, the
 *  "Start here" signature cards and /menu.pdf (`npm run menu:pdf`) all read
 *  from this one file.
 *
 *  image → a file name in src/assets/photos (without .webp), or null.
 *  tags  → "veg" | "spicy" | "gf" (gluten-free) | "bestseller" | "seasonal"
 *
 *  Keep this file free of "@/..." imports so Node can load it directly for
 *  the PDF script.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type Tag = "veg" | "spicy" | "gf" | "bestseller" | "seasonal";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  /** Price in ₹. */
  price: number;
  tags: Tag[];
  image: string | null;
  /** Optional choices shown under the name, e.g. stuffing options. */
  options?: string[];
  /** Optional short note, e.g. serving window. */
  note?: string;
};

export type MenuCategory = {
  id: string;
  label: string;
  blurb: string;
  items: MenuItem[];
};

// TODO: replace every price below with your real menu prices. Prices marked
//       "from brief" came from you; the rest are placeholders I estimated.
// TODO: confirm gluten-free ("gf") tags with the kitchen. Hing (asafoetida)
//       is often cut with wheat flour, so remove "gf" if yours is.
export const menu: MenuCategory[] = [
  {
    id: "himachali",
    label: "Himachali",
    blurb: "The Dham table: slow-cooked in curd, ghee and patience.",
    items: [
      {
        id: "dham",
        name: "Himachali Dham",
        description: "Rice, chana madra, dal, kaddu ka khatta and mittha, served in courses on a pattal.",
        price: 295, // from brief
        tags: ["veg", "bestseller"],
        image: "dham",
        note: "Served 12–4 PM",
      },
      {
        id: "chana-madra",
        name: "Chana Madra",
        description: "Chickpeas simmered for hours in curd with ghee, cardamom and cloves.",
        price: 225, // from brief
        tags: ["veg", "gf"],
        image: "chana-madra",
      },
      {
        id: "rajma-madra",
        name: "Rajma Madra",
        description: "Local hill rajma slow-cooked in a rich, gently spiced curd gravy, Chamba style.",
        price: 235, // TODO: real price
        tags: ["veg", "gf"],
        image: "rajma-madra",
      },
      {
        id: "sepu-badi",
        name: "Sepu Badi",
        description: "Handmade urad-dal dumplings in a velvety spinach gravy. A Mandi speciality.",
        price: 245, // from brief
        tags: ["veg", "bestseller"],
        image: "sepu-badi",
      },
      {
        id: "kaddu-khatta",
        name: "Kaddu ka Khatta",
        description: "Pumpkin in a sweet-and-sour gravy of tamarind, jaggery and roasted spices.",
        price: 195, // from brief (listed as "Khatta")
        tags: ["veg", "gf"],
        image: "kaddu-khatta",
      },
      {
        id: "kale-chane-khatta",
        name: "Kale Chane ka Khatta",
        description: "Black chickpeas in a tangy amchur-tamarind gravy, the Kangra way.",
        price: 205, // TODO: real price
        tags: ["veg", "spicy"],
        image: "kale-chane-khatta",
      },
      {
        id: "tudkiya-bhath",
        name: "Tudkiya Bhath",
        description: "Chamba's one-pot spiced rice with lentils, potatoes and curd, finished with ghee.",
        price: 215, // TODO: real price
        tags: ["veg", "spicy"],
        image: "tudkiya-bhath",
      },
      {
        id: "aloo-palda",
        name: "Aloo Palda",
        description: "Potatoes in a light, silky curd gravy tempered with ghee and cumin. Pahadi comfort food.",
        price: 195, // TODO: real price
        tags: ["veg", "gf"],
        image: "aloo-palda",
      },
    ],
  },
  {
    id: "pahadi-bites",
    label: "Pahadi Bites",
    blurb: "Hill-station snacks for chai time, or the whole table.",
    items: [
      {
        id: "siddu",
        name: "Siddu with ghee",
        description: "Steamed wheat bread, stuffed and served hot with ghee and green chutney.",
        price: 180, // from brief
        tags: ["veg", "bestseller"],
        image: "siddu",
        options: ["Walnut", "Poppy seed", "Spinach-paneer"],
      },
      {
        id: "babru",
        name: "Babru with imli chutney",
        description: "Kangra's crispy fried bread stuffed with spiced black gram, with tamarind chutney.",
        price: 120, // from brief
        tags: ["veg", "bestseller"],
        image: "babru",
      },
      {
        id: "patrode",
        name: "Patrode",
        description: "Colocasia leaves rolled with spiced gram-flour paste, steamed, sliced and crisp-fried.",
        price: 160, // TODO: real price
        tags: ["veg", "spicy"],
        image: "patrode",
      },
      {
        id: "lingdi",
        name: "Lingdi Salad",
        description: "Wild fiddlehead fern tossed with mustard oil, lemon and hill spices.",
        price: 170, // TODO: real price
        tags: ["veg", "gf", "seasonal"],
        image: "lingdi",
        note: "Seasonal",
      },
      {
        id: "pahadi-maggi",
        name: "Pahadi Maggi",
        description: "The hill-station classic, loaded with veggies and an extra pinch of pahadi masala.",
        price: 130, // TODO: real price
        tags: ["veg", "spicy"],
        image: "pahadi-maggi",
      },
    ],
  },
  {
    id: "pasta",
    label: "Pasta",
    blurb: "For the friend who 'doesn't want Indian'. Pahadi twist included.",
    items: [
      {
        id: "pesto-pasta",
        name: "Hill Pesto Pasta",
        description: "Walnut-and-coriander pesto, olive oil and parmesan, tossed with spaghetti.",
        price: 290, // TODO: real price
        tags: ["veg"],
        image: "pesto-pasta",
      },
      {
        id: "red-sauce-pasta",
        name: "Red Sauce Pasta",
        description: "Penne in a slow-cooked tomato, garlic and red-chilli sauce.",
        price: 260, // TODO: real price
        tags: ["veg", "spicy"],
        image: "red-sauce-pasta",
      },
    ],
  },
  {
    id: "pizza",
    label: "Pizza",
    blurb: "Thin-crust, hand-stretched, baked to order.",
    items: [
      {
        id: "paneer-pizza",
        name: "Siddu-style Paneer Pizza",
        description: "Tandoori paneer, onion, capsicum and our walnut-mint chutney on a thin crust.",
        price: 340, // TODO: real price
        tags: ["veg", "spicy"],
        image: "paneer-pizza",
      },
      {
        id: "margherita",
        name: "Margherita",
        description: "Tomato sauce, mozzarella and fresh basil. Simple and done right.",
        price: 280, // TODO: real price
        tags: ["veg"],
        image: "margherita",
      },
    ],
  },
  {
    id: "sweets-drinks",
    label: "Sweets & Drinks",
    blurb: "Every Himachali feast ends sweet. So should yours.",
    items: [
      {
        id: "mittha",
        name: "Mittha",
        description: "Saffron sweet rice with raisins and dry fruits, the sweet that ends every Dham.",
        price: 110, // TODO: real price
        tags: ["veg", "gf", "bestseller"],
        image: "mittha",
      },
      {
        id: "gulgule",
        name: "Gulgule",
        description: "Jaggery-and-wheat fritters: crisp outside, soft and warm inside.",
        price: 120, // TODO: real price
        tags: ["veg"],
        image: "gulgule",
      },
      {
        id: "aktori",
        name: "Aktori",
        description: "Lahaul-Spiti buckwheat pancake, served warm with honey and ghee.",
        price: 140, // TODO: real price
        tags: ["veg"],
        image: "aktori",
      },
      {
        id: "buransh",
        name: "Buransh Sherbet",
        description: "Chilled rhododendron-flower sherbet: floral, tangy, very pahadi.",
        price: 90, // TODO: real price
        tags: ["veg", "gf", "seasonal"],
        image: "buransh",
      },
      {
        id: "kahwa",
        name: "Kahwa",
        description: "Green tea brewed with saffron, cardamom and slivered almonds.",
        price: 80, // TODO: real price
        tags: ["veg", "gf"],
        image: "kahwa",
      },
      {
        id: "kangra-chai",
        name: "Kangra Chai",
        description: "Kangra-valley tea brewed with milk, ginger and cardamom.",
        price: 50, // TODO: real price
        tags: ["veg", "gf"],
        image: "kangra-chai",
      },
    ],
  },
];

/** "Start here if it's your first time" cards. They reference menu items by id. */
export const signatureDishes: { id: string; badge: string; blurb: string }[] = [
  { id: "dham", badge: "⭐ Chef's pick", blurb: "Rice, chana madra, dal, kaddu ka khatta and mittha. Our most-ordered plate." },
  { id: "siddu", badge: "⭐ Must try", blurb: "Steamed wheat bread stuffed with walnut and poppy seed, with a pool of ghee." },
  { id: "sepu-badi", badge: "🌶️ Mandi special", blurb: "Handmade lentil dumplings in spinach gravy. A Mandi speciality." },
  { id: "babru", badge: "🌶️ Crispy & spicy", blurb: "Kangra's crispy black-gram stuffed bread with tangy imli chutney." },
];

export const tagMeta: Record<Tag, { label: string; short: string }> = {
  veg: { label: "Vegetarian", short: "Veg" },
  spicy: { label: "Spicy", short: "Spicy" },
  gf: { label: "Gluten-free", short: "GF" },
  bestseller: { label: "Bestseller", short: "Bestseller" },
  seasonal: { label: "Seasonal", short: "Seasonal" },
};

export const findItem = (id: string) => menu.flatMap((c) => c.items).find((i) => i.id === id);
