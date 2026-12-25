// =========================================================
// DISTINCT PHOTO POOLS (Zero repeating thumbnails per card!)
// =========================================================
const PHOTO_POOLS = {
  biryani: [
    "assets/dishes/biryani-13.jpg",
    "assets/menu-biryani.jpg",
    "assets/dishes/biryani-6.jpg",
    "assets/special-biryani.jpg",
    "assets/dishes/biryani-2.jpg",
    "assets/menu-family-pack.jpg",
    "assets/dishes/biryani-19.jpg",
    "assets/dishes/biryani-10.jpg",
    "assets/dishes/biryani-1.jpg",
    "assets/dishes/biryani-8.jpg",
    "assets/dishes/biryani-20.jpg",
    "assets/dishes/biryani-11.jpg",
    "assets/dishes/biryani-14.jpg",
    "assets/dishes/biryani-15.jpg",
    "assets/dishes/biryani-5.jpg",
    "assets/dishes/biryani-16.jpg",
    "assets/dishes/biryani-3.jpg",
    "assets/dishes/biryani-7.jpg",
    "assets/dishes/biryani-9.jpg",
    "assets/dishes/biryani-12.jpg",
  ],
  egg: [
    "assets/dishes/egg-1.jpg",
    "assets/dishes/egg-9.jpg",
    "assets/dishes/egg-11.jpg",
    "assets/dishes/egg-12.jpg",
    "assets/dishes/egg-5.jpg",
    "assets/dishes/egg-4.jpg",
    "assets/dishes/egg-2.jpg",
    "assets/dishes/egg-8.jpg",
    "assets/dishes/egg-10.jpg",
    "assets/dishes/egg-3.jpg",
    "assets/dishes/egg-7.jpg",
    "assets/dishes/biryani-13.jpg",
    "assets/dishes/biryani-19.jpg",
  ],
  chicken: [
    "assets/dishes/chicken-5.jpg",
    "assets/dishes/chicken-1.jpg",
    "assets/dishes/chicken-10.jpg",
    "assets/dishes/chicken-15.jpg",
    "assets/dishes/chicken-21.jpg",
    "assets/dishes/chicken-6.jpg",
    "assets/dishes/chicken-14.jpg",
    "assets/dishes/chicken-2.jpg",
    "assets/dishes/chicken-3.jpg",
    "assets/dishes/chicken-4.jpg",
    "assets/dishes/chicken-7.jpg",
    "assets/dishes/chicken-8.jpg",
    "assets/dishes/chicken-9.jpg",
    "assets/dishes/chicken-11.jpg",
    "assets/dishes/chicken-12.jpg",
    "assets/dishes/chicken-13.jpg",
    "assets/dishes/chicken-16.jpg",
    "assets/dishes/chicken-17.jpg",
    "assets/dishes/chicken-18.jpg",
    "assets/dishes/chicken-19.jpg",
    "assets/dishes/chicken-20.jpg",
    "assets/dishes/chicken-22.jpg",
    "assets/dishes/chicken-23.jpg",
    "assets/dishes/chicken-24.jpg",
    "assets/menu-curries-nonveg.jpg",
    "assets/menu-starters-nonveg.jpg",
    "assets/menu-tandoori.jpg",
    "assets/special-kebabs.jpg",
    "assets/menu-chinese-gravy.jpg",
  ],
  mutton: [
    "assets/menu-mutton-curry.jpg",
    "assets/dishes/mutton-2.jpg",
    "assets/dishes/mutton-1.jpg",
    "assets/dishes/mutton-4.jpg",
    "assets/dishes/mutton-5.jpg",
    "assets/dishes/mutton-7.jpg",
    "assets/dishes/mutton-8.jpg",
    "assets/dishes/mutton-9.jpg",
    "assets/dishes/mutton-11.jpg",
    "assets/dishes/mutton-12.jpg",
    "assets/dishes/mutton-13.jpg",
    "assets/dishes/mutton-14.jpg",
  ],
  seafood: [
    "assets/menu-seafood.jpg",
    "assets/menu-seafood-curry.jpg",
    "assets/dishes/seafood-2.jpg",
    "assets/dishes/seafood-6.jpg",
    "assets/dishes/seafood-12.jpg",
    "assets/dishes/seafood-17.jpg",
    "assets/dishes/seafood-8.jpg",
    "assets/dishes/seafood-10.jpg",
    "assets/dishes/seafood-1.jpg",
    "assets/dishes/seafood-3.jpg",
    "assets/dishes/seafood-4.jpg",
    "assets/dishes/seafood-7.jpg",
    "assets/dishes/seafood-9.jpg",
    "assets/dishes/seafood-11.jpg",
    "assets/dishes/seafood-13.jpg",
    "assets/dishes/seafood-14.jpg",
    "assets/dishes/seafood-15.jpg",
    "assets/dishes/seafood-18.jpg",
  ],
  soup: [
    "assets/menu-soups.jpg",
    "assets/menu-soups-nonveg.jpg",
    "assets/dishes/soup-4.jpg",
    "assets/dishes/soup-6.jpg",
    "assets/dishes/soup-5.jpg",
    "assets/dishes/soup-1.jpg",
    "assets/dishes/soup-2.jpg",
    "assets/dishes/soup-3.jpg",
    "assets/dishes/soup-7.jpg",
    "assets/dishes/soup-8.jpg",
    "assets/dishes/soup-9.jpg",
    "assets/dishes/soup-10.jpg",
    "assets/dishes/soup-11.jpg",
    "assets/dishes/soup-12.jpg",
    "assets/dishes/soup-13.jpg",
    "assets/dishes/soup-14.jpg",
  ],
  noodle: [
    "assets/menu-chinese.jpg",
    "assets/menu-noodles.jpg",
    "assets/dishes/noodle-1.jpg",
    "assets/dishes/noodle-2.jpg",
    "assets/dishes/noodle-3.jpg",
    "assets/dishes/noodle-4.jpg",
    "assets/dishes/noodle-5.jpg",
    "assets/dishes/noodle-6.jpg",
    "assets/dishes/noodle-7.jpg",
    "assets/dishes/noodle-8.jpg",
    "assets/dishes/noodle-10.jpg",
    "assets/dishes/biryani-9.jpg",
    "assets/dishes/biryani-15.jpg",
    "assets/dishes/biryani-5.jpg",
    "assets/dishes/biryani-16.jpg",
    "assets/dishes/biryani-3.jpg",
  ],
  veg: [
    "assets/menu-curries-veg.jpg",
    "assets/menu-dal.jpg",
    "assets/menu-starters-veg.jpg",
    "assets/menu-spring-rolls.jpg",
    "assets/dishes/veg-9.jpg",
    "assets/dishes/veg-4.jpg",
    "assets/dishes/veg-19.jpg",
    "assets/dishes/veg-20.jpg",
    "assets/dishes/veg-1.jpg",
    "assets/dishes/veg-2.jpg",
    "assets/dishes/veg-3.jpg",
    "assets/dishes/veg-5.jpg",
    "assets/dishes/veg-6.jpg",
    "assets/dishes/veg-8.jpg",
    "assets/dishes/veg-10.jpg",
    "assets/dishes/veg-12.jpg",
    "assets/dishes/veg-15.jpg",
    "assets/dishes/veg-17.jpg",
    "assets/dishes/veg-21.jpg",
    "assets/dishes/veg-22.jpg",
    "assets/dishes/veg-24.jpg",
  ],
  bread: [
    "assets/menu-breads.jpg",
    "assets/dishes/bread-1.jpg",
    "assets/dishes/bread-3.jpg",
    "assets/dishes/bread-4.jpg",
    "assets/dishes/bread-7.jpg",
    "assets/dishes/bread-8.jpg",
    "assets/dishes/bread-9.jpg",
    "assets/dishes/bread-11.jpg",
    "assets/dishes/bread-12.jpg",
    "assets/dishes/chicken-20.jpg",
    "assets/dishes/veg-5.jpg",
    "assets/dishes/veg-2.jpg",
  ],
  dessert: [
    "assets/menu-desserts.jpg",
    "assets/dishes/dessert-1.jpg",
    "assets/dishes/dessert-2.jpg",
    "assets/dishes/dessert-3.jpg",
    "assets/dishes/dessert-4.jpg",
    "assets/dishes/dessert-7.jpg",
    "assets/dishes/dessert-8.jpg",
    "assets/dishes/dessert-10.jpg",
  ],
  raita: [
    "assets/menu-raita.jpg",
    "assets/dishes/soup-14.jpg",
    "assets/dishes/soup-6.jpg",
    "assets/dishes/veg-15.jpg",
  ],
};

// Helper: pick distinct non-repeating photos across items inside a category
function assignPoolPhotos(items, pools) {
  const used = new Set();
  return items.map((item, idx) => {
    if (item.image) {
      used.add(item.image);
      return item;
    }
    const pool = pools[item.pool] || pools.default;
    // First look for an unused photo in this pool
    let chosen = pool.find((img) => !used.has(img));
    if (!chosen) {
      // Fallback: deterministic offset so adjacent cards still differ
      chosen = pool[idx % pool.length];
    }
    used.add(chosen);
    return { ...item, image: chosen };
  });
}

// =========================================================
// COMPLETE UPDATED MENU (Latest 8-Page PDF + Egg Specials)
// =========================================================
const RAW_MENU_CATEGORIES = [
  {
    id: "special-biryani",
    label: "Special Biryanis",
    kicker: "CAFÉ BAHAR SIGNATURE",
    image: "assets/dishes/biryani-13.jpg",
    desc: "Our celebrated Gongura, Ulavacharu, Tangdi Kabab, and Drumstick biryanis — slow-sealed over gentle dum.",
    pools: { default: PHOTO_POOLS.biryani },
    items: [
      { name: "Gongura Chicken Biryani (Large)", price: 305, veg: false, badge: "Signature" },
      { name: "Gongura Chicken Biryani (Family Pack)", price: 545, veg: false, badge: "Family Pack" },
      { name: "Ulavacharu Chicken Biryani (Large)", price: 315, veg: false, badge: "Signature" },
      { name: "Ulavacharu Chicken Biryani (Family Pack)", price: 565, veg: false, badge: "Family Pack" },
      { name: "Gongura Mutton Biryani (Large)", price: 345, veg: false, badge: "Chef Special" },
      { name: "Gongura Mutton Biryani (Family Pack)", price: 575, veg: false, badge: "Family Pack" },
      { name: "Ulavacharu Mutton Biryani (Large)", price: 365, veg: false, badge: "Chef Special" },
      { name: "Ulavacharu Mutton Biryani (Family Pack)", price: 585, veg: false, badge: "Family Pack" },
      { name: "Ulavacharu Veg Biryani (Large)", price: 265, veg: true },
      { name: "Ulavacharu Veg Biryani (Family Pack)", price: 475, veg: true, badge: "Family Pack" },
      { name: "Tangdi Kabab Biryani (Large 2pcs)", price: 305, veg: false },
      { name: "Chicken Drumstick Biryani (Large 3pcs)", price: 315, veg: false },
      { name: "Ulavacharu Spl Chicken Biryani (Large)", price: 335, veg: false, badge: "Bestseller" },
      { name: "Gongura Spl Chicken Biryani (Large)", price: 335, veg: false, badge: "Bestseller" },
      { name: "Ulavacharu Spl Mutton Biryani (Large)", price: 390, veg: false, badge: "Royal" },
      { name: "Gongura Spl Mutton Biryani (Large)", price: 390, veg: false, badge: "Royal" },
    ],
  },
  {
    id: "egg-specials",
    label: "Egg Specials & Biryani",
    kicker: "EGG CURRIES, SNACKS & BIRYANIS",
    image: "assets/dishes/egg-1.jpg",
    desc: "Dedicated egg menu featuring spicy curries, fluffy bhurji, crispy egg snacks, omelette, and Regular, Family & Jumbo Egg Biryani.",
    pools: { default: PHOTO_POOLS.egg, biryani: PHOTO_POOLS.biryani },
    items: [
      { name: "Egg Masala", price: 210, veg: false, badge: "Popular" },
      { name: "Egg Bhurji", price: 190, veg: false, badge: "Classic" },
      { name: "Egg Curry", price: 210, veg: false },
      { name: "Egg 65", price: 240, veg: false, badge: "Egg Snack" },
      { name: "Egg Manchuria", price: 240, veg: false, badge: "Egg Snack" },
      { name: "Pepper Egg", price: 240, veg: false, badge: "Egg Snack" },
      { name: "Chilli Egg", price: 240, veg: false, badge: "Egg Snack" },
      { name: "Ginger Egg", price: 240, veg: false, badge: "Egg Snack" },
      { name: "Omelette", price: 140, veg: false },
      { name: "Boiled Egg", price: 60, veg: false, badge: "Side" },
      { name: "Egg Biryani (Regular)", price: 240, veg: false, badge: "Bestseller", image: "assets/dishes/biryani-13.jpg" },
      { name: "Egg Biryani (Family Pack)", price: 420, veg: false, badge: "Family Pack", image: "assets/menu-biryani.jpg" },
      { name: "Egg Biryani (Jumbo)", price: 630, veg: false, badge: "Jumbo Feast", image: "assets/special-biryani.jpg" },
    ],
  },
  {
    id: "biryani-nonveg",
    label: "Non-Veg Biryanis",
    kicker: "CLASSIC HYDERABADI DUM",
    image: "assets/special-biryani.jpg",
    desc: "Fragrant saffron basmati layered with spiced chicken, mutton, seafood, or eggs, served with raita & salan.",
    pools: { default: PHOTO_POOLS.biryani, seafood: PHOTO_POOLS.seafood, egg: PHOTO_POOLS.egg },
    items: [
      { name: "Chicken Biryani Small", price: 210, veg: false },
      { name: "Chicken Biryani", price: 280, veg: false, badge: "Bestseller" },
      { name: "Special Chicken Boneless Biryani", price: 300, veg: false, badge: "Popular" },
      { name: "Fry Piece Chicken Biryani", price: 310, veg: false },
      { name: "Special Fish Biryani", price: 350, veg: false, pool: "seafood" },
      { name: "Special Prawns Biryani", price: 340, veg: false, pool: "seafood" },
      { name: "Mutton Biryani", price: 320, veg: false, badge: "Classic" },
      { name: "Special Mutton Biryani Boneless", price: 335, veg: false },
      { name: "Kheema Biryani", price: 340, veg: false },
      { name: "Special Mix Biryani (Non-Veg)", price: 350, veg: false, badge: "Chef Choice" },
      { name: "Egg Biryani (Regular)", price: 240, veg: false, pool: "egg" },
    ],
  },
  {
    id: "biryani-veg",
    label: "Veg Biryanis & Pulav",
    kicker: "AROMATIC VEGETARIAN RICE",
    image: "assets/menu-biryani.jpg",
    desc: "Fragrant pulavs and dum biryanis infused with saffron, cashews, mushrooms, paneer, and garden vegetables.",
    pools: { default: PHOTO_POOLS.biryani.slice(4), veg: PHOTO_POOLS.veg },
    items: [
      { name: "Kashmiri Pulav", price: 230, veg: true },
      { name: "Kaju Pulav", price: 230, veg: true },
      { name: "Veg Pulav", price: 220, veg: true },
      { name: "Jaipuri Pulav", price: 230, veg: true },
      { name: "Mushroom Biryani", price: 240, veg: true },
      { name: "Paneer Biryani", price: 240, veg: true, badge: "Popular" },
      { name: "Veg Biryani", price: 240, veg: true, badge: "Classic" },
    ],
  },
  {
    id: "family-pack",
    label: "Family Pack Biryanis",
    kicker: "MADE FOR SHARING",
    image: "assets/menu-family-pack.jpg",
    desc: "Generous family-sized biryani handis crafted to bring everyone together around the table.",
    pools: { default: PHOTO_POOLS.biryani.slice(2), seafood: PHOTO_POOLS.seafood, egg: PHOTO_POOLS.egg },
    items: [
      { name: "Chicken Biryani (Family Pack)", price: 520, veg: false, badge: "Bestseller" },
      { name: "Chicken Biryani Boneless (Family Pack)", price: 550, veg: false, badge: "Popular" },
      { name: "Fried Piece Chicken Biryani (Family Pack)", price: 560, veg: false },
      { name: "Mutton Biryani Boneless (Family Pack)", price: 595, veg: false, badge: "Classic" },
      { name: "Fish Biryani (Family Pack)", price: 595, veg: false, pool: "seafood" },
      { name: "Prawns Biryani (Family Pack)", price: 595, veg: false, pool: "seafood" },
      { name: "Egg Biryani (Family Pack)", price: 420, veg: false, pool: "egg" },
      { name: "Egg Biryani (Jumbo)", price: 630, veg: false, badge: "Jumbo", pool: "egg" },
      { name: "Veg Biryani (Family Pack)", price: 455, veg: true },
      { name: "Paneer Biryani (Family Pack)", price: 465, veg: true },
      { name: "Mushroom Biryani (Family Pack)", price: 465, veg: true },
    ],
  },
  {
    id: "soups-veg",
    label: "Soups (Veg)",
    kicker: "WARM STARTERS",
    image: "assets/menu-soups.jpg",
    desc: "Freshly simmered vegetarian soups — velvety classics and spicy Indo-Chinese broths.",
    pools: { default: PHOTO_POOLS.soup },
    items: [
      { name: "Tomato Soup", price: 125, veg: true, badge: "Classic" },
      { name: "Sweet Corn Soup", price: 125, veg: true },
      { name: "Veg Hot & Sour Soup", price: 125, veg: true },
      { name: "Lung Fung Soup", price: 125, veg: true },
      { name: "Manchow Soup", price: 125, veg: true, badge: "Popular" },
      { name: "Lemon Coriander Soup", price: 125, veg: true },
      { name: "Veg Clear Soup", price: 125, veg: true },
    ],
  },
  {
    id: "soups-nonveg",
    label: "Soups (Non-Veg)",
    kicker: "HEARTY BROTHS",
    image: "assets/menu-soups-nonveg.jpg",
    desc: "Rich, piping hot chicken and prawn soups simmered with fresh herbs and cracked pepper.",
    pools: { default: [...PHOTO_POOLS.soup.slice(2), ...PHOTO_POOLS.soup.slice(0, 2)] },
    items: [
      { name: "Chicken Sweet Corn Soup", price: 145, veg: false },
      { name: "Chicken Hot & Sour Soup", price: 145, veg: false, badge: "Popular" },
      { name: "Chicken Manchow Soup", price: 145, veg: false, badge: "Bestseller" },
      { name: "Tom Yum Soup (Prawn)", price: 145, veg: false, image: "assets/dishes/soup-4.jpg" },
      { name: "Chicken Lung Fung Soup", price: 145, veg: false },
      { name: "Chicken Hot Pot Soup", price: 145, veg: false },
      { name: "Chicken Special Soup", price: 145, veg: false },
      { name: "Minestrone Soup", price: 145, veg: false },
      { name: "Cream of Chicken Soup", price: 145, veg: false },
      { name: "Chicken Cantonese Soup", price: 145, veg: false },
      { name: "Chicken Clear Soup", price: 145, veg: false },
    ],
  },
  {
    id: "starters-veg",
    label: "Veg Starters",
    kicker: "CHINESE & CRISPY PLATES",
    image: "assets/menu-starters-veg.jpg",
    desc: "Crunchy, saucy, and pepper-tossed vegetarian starters — ideal for family tables.",
    pools: { default: PHOTO_POOLS.veg },
    items: [
      { name: "Veg-65", price: 220, veg: true },
      { name: "Baby Corn 65", price: 230, veg: true },
      { name: "Paneer 65", price: 250, veg: true, badge: "Popular" },
      { name: "Baby Corn Majestic", price: 240, veg: true },
      { name: "Papdi Paneer", price: 250, veg: true },
      { name: "Veg Manchuria", price: 220, veg: true, badge: "Bestseller" },
      { name: "Gobi Manchuria", price: 230, veg: true },
      { name: "Baby Corn Manchuria", price: 230, veg: true },
      { name: "Pepper Paneer", price: 240, veg: true },
      { name: "Veg Spring Roll", price: 240, veg: true, image: "assets/menu-spring-rolls.jpg" },
      { name: "Schezwan Veg Dry", price: 230, veg: true },
      { name: "Veg Gold Coin", price: 240, veg: true },
      { name: "Crispy Corn", price: 230, veg: true, badge: "Crowd Pleaser" },
      { name: "Finger Chips", price: 200, veg: true },
      { name: "Chilly Paneer", price: 240, veg: true, badge: "Popular" },
      { name: "Chilly Veg", price: 230, veg: true },
      { name: "Chilly Gobi", price: 230, veg: true },
      { name: "Chilly Mushroom", price: 240, veg: true },
      { name: "Chilly Baby Corn", price: 230, veg: true },
      { name: "Crispy Veg", price: 230, veg: true },
    ],
  },
  {
    id: "starters-nonveg",
    label: "Non-Veg Starters",
    kicker: "SPICY HYDERABADI & CHINESE",
    image: "assets/menu-starters-nonveg.jpg",
    desc: "Fiery Chicken 65, glossy Chilli Chicken, Chicken 555, and succulent roasted mutton starters.",
    pools: { default: PHOTO_POOLS.chicken, mutton: PHOTO_POOLS.mutton },
    items: [
      { name: "Chilly Chicken", price: 265, veg: false, badge: "Bestseller" },
      { name: "Chicken 65", price: 265, veg: false, badge: "Signature" },
      { name: "Chicken Manchurian", price: 265, veg: false },
      { name: "Chicken 555", price: 275, veg: false, badge: "Popular" },
      { name: "Chicken 777", price: 275, veg: false },
      { name: "Crispy Chicken", price: 265, veg: false },
      { name: "Pepper Chicken", price: 265, veg: false },
      { name: "Crunchy Crispy Chicken", price: 275, veg: false },
      { name: "Tai Pai Chicken", price: 275, veg: false },
      { name: "Chilly Flakes Chicken", price: 275, veg: false },
      { name: "Chilly Spring Roll", price: 265, veg: false, image: "assets/menu-spring-rolls.jpg" },
      { name: "Schezwan Chicken (Dry)", price: 265, veg: false },
      { name: "Sliced Chicken", price: 275, veg: false },
      { name: "Chilly Chicken (Special)", price: 275, veg: false },
      { name: "Chilly Mutton", price: 315, veg: false, pool: "mutton" },
      { name: "Chilly Flakes Mutton", price: 315, veg: false, pool: "mutton" },
      { name: "Burnt Garlic Mutton", price: 315, veg: false, pool: "mutton" },
      { name: "Mutton Fry", price: 316, veg: false, pool: "mutton" },
      { name: "Kadi Roast", price: 275, veg: false },
      { name: "Mysore Chilly Chicken", price: 275, veg: false },
      { name: "Kaju Kadi", price: 285, veg: false },
      { name: "Mutton Roast", price: 315, veg: false, pool: "mutton" },
      { name: "Chicken Alisha", price: 265, veg: false },
      { name: "Chicken Surmeli", price: 265, veg: false },
      { name: "Crunchy Chicken", price: 265, veg: false },
      { name: "Chicken Mongolia Dry", price: 265, veg: false },
      { name: "Mutton Kali Mirchi", price: 315, veg: false, pool: "mutton" },
      { name: "Mutton 65", price: 315, veg: false, pool: "mutton" },
      { name: "Mutton Bhuna", price: 315, veg: false, pool: "mutton" },
    ],
  },
  {
    id: "seafood-starters",
    label: "Seafood Starters",
    kicker: "COASTAL SPECIALS",
    image: "assets/menu-seafood.jpg",
    desc: "Crisp fish fillets and juicy prawns tossed in tangy garlic, pepper, and Hyderabadi spices.",
    pools: { default: PHOTO_POOLS.seafood },
    items: [
      { name: "Apollo Fish", price: 335, veg: false, badge: "Iconic" },
      { name: "Chilly Fish", price: 335, veg: false },
      { name: "Fish Amritsari", price: 335, veg: false },
      { name: "Chilly Prawns", price: 335, veg: false, badge: "Popular" },
      { name: "Pepper Prawns", price: 335, veg: false },
      { name: "Loose Prawns", price: 335, veg: false, badge: "Bestseller" },
      { name: "Golden Fried Prawns", price: 335, veg: false },
      { name: "Prawns Manchurian", price: 335, veg: false },
      { name: "Prawns Bhuna", price: 335, veg: false },
      { name: "Prawns Mongolian Dry", price: 335, veg: false },
      { name: "Prawns Mirchi", price: 335, veg: false },
      { name: "Fish Fry", price: 335, veg: false },
    ],
  },
  {
    id: "tandoori-veg",
    label: "Tandoori (Veg)",
    kicker: "CLAY-OVEN VEGETARIAN",
    image: "assets/special-kebabs.jpg",
    desc: "Smoky paneer, mushroom, and garden-herb kababs charred inside our traditional clay tandoor.",
    pools: { default: [...PHOTO_POOLS.veg.slice(4), ...PHOTO_POOLS.veg.slice(0, 4)] },
    items: [
      { name: "Veg Seekh Kabab", price: 210, veg: true },
      { name: "Aloo Achari Tikka", price: 210, veg: true },
      { name: "Dulma Sesmi Kabab", price: 210, veg: true },
      { name: "Paneer Rani Tikka", price: 220, veg: true },
      { name: "Faldari Kabab", price: 210, veg: true },
      { name: "Mushroom Tikka", price: 220, veg: true },
      { name: "Aloo Tikka", price: 200, veg: true },
      { name: "Hara Bara Kabab", price: 210, veg: true, badge: "Popular" },
      { name: "Paneer Tikka", price: 220, veg: true, badge: "Bestseller" },
    ],
  },
  {
    id: "tandoori-nonveg",
    label: "Tandoori (Non-Veg)",
    kicker: "SMOKY CHARCOAL GRILL",
    image: "assets/menu-tandoori.jpg",
    desc: "Overnight-marinated chicken, mutton, and fish kebabs grilled over glowing charcoal with mint chutney.",
    pools: { default: PHOTO_POOLS.chicken, mutton: PHOTO_POOLS.mutton, seafood: PHOTO_POOLS.seafood },
    items: [
      { name: "Chicken Tikka", price: 280, veg: false, badge: "Popular", image: "assets/special-kebabs.jpg" },
      { name: "Chicken Gajab Ka Tikka", price: 280, veg: false },
      { name: "Murgh Malai Kabab", price: 280, veg: false, badge: "Creamy" },
      { name: "Badami Noor Kabab", price: 280, veg: false },
      { name: "Palaki Kabab", price: 280, veg: false },
      { name: "Potli Kabab", price: 280, veg: false },
      { name: "Chakori Kabab", price: 280, veg: false },
      { name: "Murgh Karela Kabab", price: 280, veg: false },
      { name: "Reshmi Kabab", price: 280, veg: false },
      { name: "Murgh Shami Kabab", price: 280, veg: false },
      { name: "Tangdi Kabab (4pcs)", price: 310, veg: false, badge: "Shareable" },
      { name: "Tangdi Kabab (2pcs)", price: 220, veg: false },
      { name: "Mutton Seekh Kabab", price: 330, veg: false, pool: "mutton" },
      { name: "Mutton Boti Kabab", price: 330, veg: false, pool: "mutton" },
      { name: "Mutton Barra Kabab", price: 330, veg: false, pool: "mutton" },
      { name: "Fish Tikka", price: 350, veg: false, pool: "seafood" },
      { name: "Sarson Ki Fish Tikka", price: 350, veg: false, pool: "seafood" },
      { name: "Fish Kali Mirchi Tikka", price: 350, veg: false, pool: "seafood" },
      { name: "Fish Brown Garlic Kabab", price: 350, veg: false, pool: "seafood" },
      { name: "Tandoori Chicken (Full)", price: 370, veg: false, badge: "Signature", image: "assets/menu-tandoori.jpg" },
      { name: "Tandoori Chicken (Half)", price: 220, veg: false },
    ],
  },
  {
    id: "main-veg",
    label: "Main Course (Veg)",
    kicker: "RICH CURRIES & DAL",
    image: "assets/menu-curries-veg.jpg",
    desc: "Velvety paneer gravies, aromatic palak specialties, seasonal vegetable masalas, and tempered dals.",
    pools: { default: PHOTO_POOLS.veg },
    items: [
      { name: "Paneer Butter Masala", price: 245, veg: true, badge: "Bestseller" },
      { name: "Paneer Asiana", price: 245, veg: true },
      { name: "Paneer Kolhapuri", price: 245, veg: true },
      { name: "Paneer Punjabi", price: 245, veg: true },
      { name: "Kadai Paneer", price: 245, veg: true, badge: "Popular" },
      { name: "Mutter Paneer", price: 245, veg: true },
      { name: "Paneer Begum Bahar", price: 245, veg: true },
      { name: "Paneer Pasanda", price: 245, veg: true },
      { name: "Achari Paneer", price: 245, veg: true },
      { name: "Veg Dil Ruba", price: 235, veg: true },
      { name: "Veg Kundan Masala", price: 245, veg: true },
      { name: "Veg Do Pyaza", price: 235, veg: true },
      { name: "Veg Jai Kheema", price: 235, veg: true },
      { name: "Aloo Dum Kashmiri", price: 245, veg: true },
      { name: "Stuffed Tomato", price: 235, veg: true },
      { name: "Dal Fry", price: 195, veg: true },
      { name: "Dal Tadka", price: 195, veg: true, badge: "Classic" },
      { name: "Veg Chatpat", price: 235, veg: true },
      { name: "Rani Palak", price: 235, veg: true },
      { name: "Rim Jim Palak", price: 235, veg: true },
      { name: "Palak Paneer", price: 245, veg: true },
      { name: "Mushroom Masala", price: 245, veg: true },
      { name: "Kadai Veg", price: 245, veg: true },
      { name: "Veg Methi Chaman", price: 245, veg: true },
      { name: "Malai Kofta", price: 245, veg: true },
      { name: "Paneer Chatpat", price: 245, veg: true },
    ],
  },
  {
    id: "main-nonveg",
    label: "Main Course (Non-Veg)",
    kicker: "CHICKEN, MUTTON & SEAFOOD CURRIES",
    image: "assets/menu-curries-nonveg.jpg",
    desc: "Slow-simmered Nizami, North Indian, Andhra, and coastal curries packed with authentic spice.",
    pools: { default: PHOTO_POOLS.chicken, mutton: PHOTO_POOLS.mutton, seafood: PHOTO_POOLS.seafood },
    items: [
      { name: "Butter Chicken", price: 260, veg: false, badge: "Bestseller" },
      { name: "Punjabi Chicken", price: 260, veg: false },
      { name: "Chicken Kolhapuri", price: 260, veg: false },
      { name: "Jahangir Chicken", price: 260, veg: false },
      { name: "Chicken Methi Chaman", price: 260, veg: false },
      { name: "Kasthuri Chicken", price: 260, veg: false },
      { name: "Chicken Dilruba", price: 260, veg: false },
      { name: "Chicken Mirchi Masala", price: 260, veg: false },
      { name: "Andhra Chicken Curry", price: 260, veg: false, badge: "Spicy" },
      { name: "Chicken Noorjahan", price: 270, veg: false },
      { name: "Chicken Do Pyaza", price: 260, veg: false },
      { name: "Chicken Mughlai", price: 260, veg: false },
      { name: "Chicken Masala", price: 260, veg: false },
      { name: "Gongura Chicken", price: 270, veg: false, badge: "Signature" },
      { name: "Mutton Mughlai", price: 270, veg: false, pool: "mutton" },
      { name: "Dum Ka Mutton", price: 270, veg: false, badge: "Classic", pool: "mutton" },
      { name: "Banjara Mutton", price: 270, veg: false, pool: "mutton" },
      { name: "Matka Mutton", price: 270, veg: false, pool: "mutton" },
      { name: "Punjabi Mutton", price: 270, veg: false, pool: "mutton" },
      { name: "Kadai Mutton", price: 270, veg: false, pool: "mutton" },
      { name: "Mutton Masala", price: 270, veg: false, pool: "mutton" },
      { name: "Andhra Mutton Curry", price: 270, veg: false, pool: "mutton" },
      { name: "Dum Ka Chicken", price: 270, veg: false, badge: "Popular" },
      { name: "Afghani Chicken", price: 270, veg: false },
      { name: "Chicken Chettinadu", price: 270, veg: false },
      { name: "Chicken Chatpat", price: 270, veg: false },
      { name: "Tawa Chicken", price: 270, veg: false },
      { name: "Fish Curry", price: 320, veg: false, pool: "seafood" },
      { name: "Butter Fish", price: 320, veg: false, pool: "seafood" },
      { name: "Fish Chettinadu", price: 320, veg: false, pool: "seafood" },
      { name: "Prawns Curry", price: 320, veg: false, pool: "seafood" },
      { name: "Prawns Dilruba", price: 320, veg: false, pool: "seafood" },
      { name: "Prawns Chatpat", price: 320, veg: false, pool: "seafood" },
      { name: "Kadai Prawns", price: 320, veg: false, pool: "seafood" },
      { name: "Dadai Fish", price: 320, veg: false, pool: "seafood" },
    ],
  },
  {
    id: "breads",
    label: "Indian Breads & Papad",
    kicker: "FRESH FROM THE TANDOOR",
    image: "assets/menu-breads.jpg",
    desc: "Soft garlic naans, flaky parathas, stuffed kulchas, rumali rotis, crisp papads, and boiled eggs.",
    pools: { default: PHOTO_POOLS.bread, egg: PHOTO_POOLS.egg, veg: PHOTO_POOLS.veg },
    items: [
      { name: "Chota Roti", price: 25, veg: true },
      { name: "Tandoori Roti", price: 30, veg: true },
      { name: "Butter Roti", price: 35, veg: true },
      { name: "Butter Naan", price: 40, veg: true, badge: "Popular" },
      { name: "Plain Naan", price: 35, veg: true },
      { name: "Garlic Naan", price: 50, veg: true, badge: "Bestseller" },
      { name: "Pudina Naan", price: 40, veg: true },
      { name: "Masala Naan", price: 70, veg: true },
      { name: "Kashmiri Naan", price: 95, veg: true },
      { name: "Rajasthani Naan", price: 85, veg: true },
      { name: "Naan Basket", price: 180, veg: true, badge: "Family" },
      { name: "Masala Kulcha", price: 95, veg: true },
      { name: "Rumali Roti", price: 35, veg: true },
      { name: "Stuffed Kulcha", price: 70, veg: true },
      { name: "Lachha Paratha", price: 65, veg: true },
      { name: "Paneer, Gobi & Pudina Paratha", price: 85, veg: true },
      { name: "Mutton Kheema Naan", price: 155, veg: false },
      { name: "Plain Kulcha", price: 45, veg: true },
      { name: "Masala Papad", price: 50, veg: true, pool: "veg" },
      { name: "Roast Papad", price: 50, veg: true, pool: "veg" },
      { name: "Fry Papad", price: 50, veg: true, pool: "veg" },
      { name: "Boiled Egg", price: 60, veg: false, pool: "egg" },
    ],
  },
  {
    id: "chinese",
    label: "Chinese & Noodles",
    kicker: "WOK-TOSSED RICE & NOODLES",
    image: "assets/menu-chinese.jpg",
    desc: "Smoky fried rice, Schezwan noodles, crispy chopsuey, and wok-tossed rice bowls.",
    pools: { default: PHOTO_POOLS.noodle },
    items: [
      { name: "Chinese Chopsuey Veg", price: 255, veg: true },
      { name: "Veg Fried Rice", price: 215, veg: true },
      { name: "Veg Schezwan Fried Rice", price: 225, veg: true },
      { name: "Veg Hong Kong Fried Rice", price: 215, veg: true },
      { name: "Veg Burnt Garlic Fried Rice", price: 215, veg: true },
      { name: "Jeera Rice", price: 215, veg: true },
      { name: "Special Veg Fried Rice", price: 245, veg: true },
      { name: "Veg Noodles", price: 215, veg: true },
      { name: "American Chopsuey Veg", price: 245, veg: true },
      { name: "Chicken Fried Rice", price: 225, veg: false, badge: "Popular" },
      { name: "Mix Fried Rice", price: 245, veg: false },
      { name: "Chicken Schezwan Fried Rice", price: 235, veg: false },
      { name: "Mix Hakka Noodles", price: 245, veg: false },
      { name: "Crispy Mix Noodles", price: 245, veg: false },
      { name: "Singapore Noodles (Rice Noodles)", price: 245, veg: false },
      { name: "American Chopsuey Non-Veg", price: 245, veg: false },
    ],
  },
  {
    id: "chinese-wet",
    label: "Chinese Wet Gravies",
    kicker: "SAUCY PAIRINGS FOR RICE & NOODLES",
    image: "assets/menu-chinese-gravy.jpg",
    desc: "Sweet & sour, garlic, ginger, Schezwan, and Manchurian wet gravies for both veg and non-veg lovers.",
    pools: { default: [...PHOTO_POOLS.veg.slice(2), ...PHOTO_POOLS.chicken.slice(0, 6)], chicken: PHOTO_POOLS.chicken, mutton: PHOTO_POOLS.mutton },
    items: [
      { name: "Veg Sweet & Sour", price: 220, veg: true },
      { name: "Veg Chawn Chawn", price: 220, veg: true },
      { name: "Schezwan Veg", price: 220, veg: true },
      { name: "Garlic Paneer", price: 220, veg: true },
      { name: "Veg Manchuria (Wet)", price: 220, veg: true },
      { name: "Baby Corn Mushroom", price: 220, veg: true },
      { name: "Chilly Mushroom (Wet)", price: 220, veg: true },
      { name: "Garlic Mushroom", price: 220, veg: true },
      { name: "Ginger Veg Wet", price: 220, veg: true },
      { name: "Chilly Baby Corn Wet", price: 220, veg: true },
      { name: "Chicken Sweet & Sour", price: 240, veg: false, pool: "chicken" },
      { name: "Chicken Chawn Chawn", price: 240, veg: false, pool: "chicken" },
      { name: "Garlic Chicken", price: 240, veg: false, pool: "chicken" },
      { name: "Ginger Chicken", price: 240, veg: false, pool: "chicken" },
      { name: "Chilly Chicken Wet", price: 240, veg: false, badge: "Popular", pool: "chicken" },
      { name: "Chicken Manchuria (Wet)", price: 240, veg: false, pool: "chicken" },
      { name: "Ginger Mutton", price: 270, veg: false, pool: "mutton" },
      { name: "Chilly Mutton (Wet)", price: 270, veg: false, pool: "mutton" },
      { name: "Garlic Mutton", price: 270, veg: false, pool: "mutton" },
    ],
  },
  {
    id: "raita-dessert",
    label: "Raita & Desserts",
    kicker: "COOLING SIDES & SWEET FINISHES",
    image: "assets/menu-desserts.jpg",
    desc: "Fresh chilled raitas to balance your biryani and warm traditional Hyderabadi royal desserts.",
    pools: { default: PHOTO_POOLS.dessert, raita: PHOTO_POOLS.raita },
    items: [
      { name: "Boondi Raita", price: 80, veg: true, pool: "raita" },
      { name: "Pineapple Raita", price: 90, veg: true, pool: "raita" },
      { name: "Mix Raita", price: 80, veg: true, pool: "raita" },
      { name: "Cucumber Raita", price: 80, veg: true, pool: "raita" },
      { name: "Qurbani Ka Meetha", price: 110, veg: true, badge: "Hyderabadi" },
      { name: "Gulab Jamoon", price: 90, veg: true, badge: "Classic" },
      { name: "Kala Jamoon", price: 90, veg: true },
      { name: "Double Ka Meetha", price: 90, veg: true, badge: "Signature" },
      { name: "Qurbani With Ice Cream", price: 150, veg: true, badge: "Chef Special" },
    ],
  },
];

// Assign distinct photo per dish inside every category
const MENU_CATEGORIES = RAW_MENU_CATEGORIES.map((cat) => ({
  ...cat,
  items: assignPoolPhotos(cat.items, cat.pools),
}));

let activeCategoryId = "special-biryani";
let activeDietFilter = "all";
let searchQuery = "";
const orderBag = new Map();

function formatInr(amount) {
  return `\u20B9${amount}`;
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function findMenuItem(catId, idx) {
  const cat = MENU_CATEGORIES.find((c) => c.id === catId);
  if (!cat) return null;
  const item = cat.items[idx];
  if (!item) return null;
  return { ...item, image: item.image || cat.image };
}

function renderPhotoStripAndTabs() {
  const strip = document.getElementById("menuPhotoStrip");
  const tabs = document.getElementById("menuTabs");
  if (!strip || !tabs) return;

  strip.innerHTML = MENU_CATEGORIES.map(
    (cat) => `
      <button type="button" class="menu-strip-card ${cat.id === activeCategoryId ? "active" : ""}" data-cat-id="${cat.id}" aria-label="View ${escapeHtml(cat.label)}">
        <img src="${cat.image}" alt="${escapeHtml(cat.label)}" loading="lazy" />
        <span>${escapeHtml(cat.label)}</span>
      </button>
    `
  ).join("");

  const allTab = `<button class="menu-tab ${activeCategoryId === "all" ? "active" : ""}" data-cat-id="all" role="tab" aria-selected="${activeCategoryId === "all"}" type="button">All Categories</button>`;
  tabs.innerHTML =
    allTab +
    MENU_CATEGORIES.map(
      (cat) => `
        <button class="menu-tab ${cat.id === activeCategoryId ? "active" : ""}" data-cat-id="${cat.id}" role="tab" aria-selected="${cat.id === activeCategoryId}" type="button">
          ${escapeHtml(cat.label)} <small style="opacity:.65">(${cat.items.length})</small>
        </button>
      `
    ).join("");
}

function renderMenu() {
  const display = document.getElementById("menuDisplayArea");
  if (!display) return;

  const q = searchQuery.trim().toLowerCase();
  const isSearching = q.length > 0;
  const catsToRender =
    isSearching || activeCategoryId === "all"
      ? MENU_CATEGORIES
      : MENU_CATEGORIES.filter((c) => c.id === activeCategoryId);

  const htmlBlocks = catsToRender
    .map((cat) => {
      const filtered = cat.items
        .map((item, idx) => ({ ...item, _idx: idx }))
        .filter((item) => {
          if (activeDietFilter === "veg" && !item.veg) return false;
          if (activeDietFilter === "nonveg" && item.veg) return false;
          if (isSearching) {
            return (
              item.name.toLowerCase().includes(q) ||
              cat.label.toLowerCase().includes(q)
            );
          }
          return true;
        });

      if (filtered.length === 0) return "";

      const itemsHtml = filtered
        .map((item) => `
            <article class="menu-item-card">
              <div class="menu-item-main">
                <img src="${item.image}" alt="${escapeHtml(item.name)}" class="menu-item-thumb" loading="lazy" />
                <div class="menu-item-text">
                  <div class="menu-item-meta">
                    <span class="veg-dot ${item.veg ? "" : "nonveg-dot"}" title="${item.veg ? "Vegetarian" : "Non-Vegetarian"}"></span>
                    ${item.badge ? `<span class="menu-item-badge">${escapeHtml(item.badge)}</span>` : ""}
                  </div>
                  <h3>${escapeHtml(item.name)}</h3>
                </div>
              </div>
              <div class="menu-item-right">
                <span class="menu-price">${formatInr(item.price)}</span>
                <button class="add-btn" type="button" data-category="${cat.id}" data-index="${item._idx}">+ Add</button>
              </div>
            </article>
          `)
        .join("");

      return `
        <div class="menu-category-block">
          <div class="menu-category-banner">
            <div class="menu-banner-media">
              <img src="${cat.image}" alt="${escapeHtml(cat.label)}" loading="lazy" />
            </div>
            <div class="menu-banner-info">
              <span class="menu-banner-kicker">${escapeHtml(cat.kicker)} &middot; ${filtered.length} ${filtered.length === 1 ? "ITEM" : "ITEMS"}</span>
              <h3>${escapeHtml(cat.label)}</h3>
              <p>${escapeHtml(cat.desc)}</p>
            </div>
          </div>
          <div class="menu-grid">
            ${itemsHtml}
          </div>
        </div>
      `;
    })
    .filter(Boolean);

  if (htmlBlocks.length === 0) {
    display.innerHTML = `<div class="menu-item-empty">No dishes matched your search or filter. Try clearing the search box or switching to <strong>All</strong>.</div>`;
    return;
  }

  display.innerHTML = htmlBlocks.join("");
}

function selectCategory(catId, shouldScroll = false) {
  activeCategoryId = catId;
  searchQuery = "";
  const input = document.getElementById("menuSearchInput");
  if (input) input.value = "";
  renderPhotoStripAndTabs();
  renderMenu();
  if (shouldScroll) {
    const area = document.getElementById("menuDisplayArea");
    if (area) area.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function updateBagUI() {
  let count = 0;
  let total = 0;
  for (const entry of orderBag.values()) {
    count += entry.qty;
    total += entry.qty * entry.price;
  }
  document.getElementById("cartCount").textContent = String(count);
  document.getElementById("orderTotalAmount").textContent = formatInr(total);

  const listEl = document.getElementById("orderItemsList");
  if (orderBag.size === 0) {
    listEl.innerHTML = `<p style="color:#5c544b;margin:0.5rem 0;">Your order bag is empty. Add biryanis, egg specials, kebabs, curries, or desserts from the menu above.</p>`;
    return;
  }

  listEl.innerHTML = Array.from(orderBag.values())
    .map(
      (entry) => `
      <div class="order-item-row">
        <div>
          <strong>${escapeHtml(entry.name)}</strong>
          <div style="font-size:0.82rem;color:#5c544b;">${formatInr(entry.price)} each</div>
        </div>
        <div class="order-qty-controls">
          <button class="qty-btn" type="button" data-bag-action="dec" data-bag-key="${escapeHtml(entry.name)}">-</button>
          <span>${entry.qty}</span>
          <button class="qty-btn" type="button" data-bag-action="inc" data-bag-key="${escapeHtml(entry.name)}">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

function updateLiveHoursBadge() {
  const badge = document.getElementById("liveStatusBadge");
  if (!badge) return;

  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  const istDate = new Date(utcMs + 5.5 * 3600000);
  const hour = istDate.getHours();

  if (hour >= 10 && hour < 23) {
    badge.textContent = "Open Now · Opens 10 AM";
    badge.classList.remove("is-closed");
  } else {
    badge.textContent = "Closed · Opens 10 AM";
    badge.classList.add("is-closed");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Sticky header visibility on scroll
  const stickyHeader = document.getElementById("stickyHeader");
  const heroSection = document.getElementById("home");

  const handleScroll = () => {
    const threshold = Math.max(240, heroSection.offsetHeight * 0.65);
    stickyHeader.classList.toggle("is-visible", window.scrollY > threshold);
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Drawer open/close
  const drawer = document.getElementById("navDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");

  const openDrawer = () => {
    drawer.classList.add("open");
    drawerBackdrop.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
  };

  const closeDrawer = () => {
    drawer.classList.remove("open");
    drawerBackdrop.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
  };

  document.getElementById("heroMenuBtn").addEventListener("click", openDrawer);
  document.getElementById("stickyMenuToggle").addEventListener("click", openDrawer);
  document.getElementById("drawerClose").addEventListener("click", closeDrawer);
  drawerBackdrop.addEventListener("click", closeDrawer);
  document.querySelectorAll(".drawer-link").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  // Initial menu render
  renderPhotoStripAndTabs();
  renderMenu();

  // Photo strip & tab clicks
  document.getElementById("menuPhotoStrip").addEventListener("click", (e) => {
    const card = e.target.closest(".menu-strip-card");
    if (!card) return;
    selectCategory(card.dataset.catId, false);
  });

  document.getElementById("menuTabs").addEventListener("click", (e) => {
    const tab = e.target.closest(".menu-tab");
    if (!tab) return;
    selectCategory(tab.dataset.catId, false);
  });

  // Search box
  document.getElementById("menuSearchInput").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderMenu();
  });

  // Veg / Non-Veg filter pills
  const dietPills = document.querySelectorAll(".diet-pill");
  dietPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      dietPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      activeDietFilter = pill.dataset.diet;
      renderMenu();
    });
  });

  // Specialty card quick filter links
  document.querySelectorAll("[data-filter-target]").forEach((link) => {
    link.addEventListener("click", () => {
      selectCategory(link.dataset.filterTarget, false);
    });
  });

  // Add to Order Bag
  document.getElementById("menuDisplayArea").addEventListener("click", (e) => {
    const btn = e.target.closest(".add-btn");
    if (!btn) return;
    const item = findMenuItem(btn.dataset.category, Number(btn.dataset.index));
    if (!item) return;

    const existing = orderBag.get(item.name);
    if (existing) {
      existing.qty += 1;
    } else {
      orderBag.set(item.name, { name: item.name, price: item.price, qty: 1 });
    }
    updateBagUI();
    btn.textContent = "Added";
    setTimeout(() => {
      btn.textContent = "+ Add";
    }, 850);
  });

  // Order Modal controls
  const orderBackdrop = document.getElementById("orderModalBackdrop");
  const openOrderModal = () => {
    closeDrawer();
    updateBagUI();
    document.getElementById("orderFeedback").hidden = true;
    orderBackdrop.classList.add("open");
    orderBackdrop.setAttribute("aria-hidden", "false");
  };
  const closeOrderModal = () => {
    orderBackdrop.classList.remove("open");
    orderBackdrop.setAttribute("aria-hidden", "true");
  };

  ["viewCartBtn", "stickyOrderBtn", "visitOrderBtn", "drawerOrderBtn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", openOrderModal);
  });
  document.getElementById("orderModalClose").addEventListener("click", closeOrderModal);
  orderBackdrop.addEventListener("click", (e) => {
    if (e.target === orderBackdrop) closeOrderModal();
  });

  document.getElementById("orderItemsList").addEventListener("click", (e) => {
    const btn = e.target.closest(".qty-btn");
    if (!btn) return;
    const key = btn.dataset.bagKey;
    const item = orderBag.get(key);
    if (!item) return;

    if (btn.dataset.bagAction === "inc") {
      item.qty += 1;
    } else {
      item.qty -= 1;
      if (item.qty <= 0) orderBag.delete(key);
    }
    updateBagUI();
  });

  document.getElementById("clearOrderBtn").addEventListener("click", () => {
    orderBag.clear();
    updateBagUI();
  });

  document.getElementById("placeOrderBtn").addEventListener("click", () => {
    const feedback = document.getElementById("orderFeedback");
    feedback.hidden = false;
    if (orderBag.size === 0) {
      feedback.textContent = "Please add at least one dish from the menu first, or call 9666 970 970 directly.";
      return;
    }
    feedback.textContent =
      "Your order summary is ready! Please call 9666 970 970 or 9666 971 971 to confirm Free Home Delivery or pickup at Alekhya Towers.";
  });

  // Reservation Modal controls
  const reserveBackdrop = document.getElementById("reserveModalBackdrop");
  const reserveForm = document.getElementById("reserveForm");
  const reserveConfirm = document.getElementById("reserveConfirmation");
  const reserveTypeInput = document.getElementById("reserveType");
  const typePills = document.querySelectorAll(".type-pill");
  const dateInput = document.getElementById("guestDate");

  dateInput.value = new Date().toISOString().split("T")[0];

  const setReserveType = (type) => {
    reserveTypeInput.value = type;
    typePills.forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.type === type);
    });
  };

  typePills.forEach((pill) => {
    pill.addEventListener("click", () => setReserveType(pill.dataset.type));
  });

  const openReserveModal = (type = "table") => {
    closeDrawer();
    setReserveType(type);
    reserveForm.hidden = false;
    reserveConfirm.hidden = true;
    reserveBackdrop.classList.add("open");
    reserveBackdrop.setAttribute("aria-hidden", "false");
  };

  const closeReserveModal = () => {
    reserveBackdrop.classList.remove("open");
    reserveBackdrop.setAttribute("aria-hidden", "true");
  };

  document.querySelectorAll("[data-open-reserve]").forEach((btn) => {
    btn.addEventListener("click", () => openReserveModal(btn.dataset.openReserve));
  });
  document.getElementById("reserveModalClose").addEventListener("click", closeReserveModal);
  document.getElementById("confirmDoneBtn").addEventListener("click", closeReserveModal);
  reserveBackdrop.addEventListener("click", (e) => {
    if (e.target === reserveBackdrop) closeReserveModal();
  });

  reserveForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("guestName").value.trim();
    const date = document.getElementById("guestDate").value;
    const time = document.getElementById("guestTime").value;
    const count = document.getElementById("guestCount").value;
    const highChair = document.getElementById("highChairCheck").checked ? " with baby high chair" : "";
    const typeLabels = {
      table: "Family Dining Table",
      private: "Private Dining Room",
      room: "Luxury Room Enquiry",
    };

    document.getElementById("confirmSummary").textContent =
      `Thank you, ${name}. Your ${typeLabels[reserveTypeInput.value]} request for ${count}${highChair} on ${date} at ${time} has been prepared.`;
    reserveForm.hidden = true;
    reserveConfirm.hidden = false;
  });

  // ESC closes modals/drawer
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDrawer();
      closeReserveModal();
      closeOrderModal();
    }
  });

  updateLiveHoursBadge();
  updateBagUI();
});
