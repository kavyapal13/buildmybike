export const categories = [
  "Kids’ Cycles",
  "Men’s Cycles",
  "Women’s Cycles",
  "Road Cycles",
  "Mountain Cycles",
];
export const products = [
  ["Trailblazer 24", 12990, "24″ wheels · 7 speeds", [0]],
  ["Bolt 20", 8490, "20″ wheels · Single speed", [0]],
  ["Mint 20", 8990, "20″ wheels · Front basket", [0]],
  ["Summit 29", 24990, "29″ wheels · 21 speeds", [1, 4]],
  ["Bloom 26", 15490, "26″ wheels · Step-through frame", [2]],
  ["Aero 700", 42990, "700c wheels · 18 speeds", [1, 2, 3]],
  ["Apex Helmet", 1990, "Adjustable · 54–58 cm", []],
  ["Flow Bottle", 590, "650 ml · Squeeze cap", []],
  ["Vista Sunglasses", 1490, "Amber mirror · Adult fit", []],
].map(([name, price, details, cats], id) => ({
  id,
  name,
  price,
  details,
  cats,
  bike: id < 6,
  img: "/p" + id + ".webp",
}));
export const slides = [
  [
    "hero",
    "Kids’ collection",
    "Small riders.",
    "Big adventures.",
    "From the first pedal to the next big trail.",
    "Buy Kids’ Cycles",
    0,
  ],
  [
    "slide0",
    "Mountain cycles",
    "Go beyond",
    "the pavement.",
    "Find your next ride for rocky climbs and fast descents.",
    "Shop Mountain Cycles",
    4,
  ],
  [
    "slide1",
    "Cycle + gear offer",
    "Add gear.",
    "Save 30%.",
    "Get 30% off accessories when you buy any cycle.",
    "Shop Accessories",
    6,
  ],
];
export const markets = [
  ["India", "INR", 1],
  ["United States", "USD", 0.012],
  ["Australia", "AUD", 0.018],
];
export const faq = [
  [
    "How do I choose a kids’ cycle?",
    "Measure the rider’s height and inseam and check the bike’s standover height. Start with a wheel size the rider can comfortably balance, steer and stop. Check the fit in person before riding.",
  ],
  [
    "How does the accessory offer work?",
    "Add any cycle to your bag and get 30% off helmets, bottles and sunglasses in the same order. Removing the last cycle returns accessories to their regular prices.",
  ],
  [
    "Where do you deliver?",
    "Choose India, the United States or Australia in the country selector. Shipping availability, charges and delivery estimates need confirmation before purchase.",
  ],
  [
    "Will my cycle need assembly?",
    "Some components may need fitting after shipping. Have a qualified mechanic check the handlebar, pedals, wheels and brakes before your first ride.",
  ],
];
