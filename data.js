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
  ["Beam Front Light", 990, "LED · Handlebar mount", []],
  ["Cruise Saddle", 1590, "Padded seat · Twin rails", []],
  ["Grip Gloves", 1290, "Full finger · Medium", []],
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
    "Family rides",
    "Ride together.",
    "Grow together.",
    "Find a bike for every rider in the family.",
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
  {
    id: "size",
    question: "How do I choose the right bike size for my child?",
    answer:
      "Measure your child’s height and inside leg, then compare both with the bike’s size guide. On a test ride, check that they can reach the brakes, steer comfortably and put their feet down when they stop.",
  },
  {
    id: "terrain",
    question: "Which cycle suits the way I ride?",
    answer:
      "For paved roads and longer rides, try a road bike. A mountain bike gives you more grip on rough trails. For short trips around town, a city bike offers a more upright riding position.",
  },
  {
    id: "offer",
    question: "How do I get 30% off accessories?",
    answer:
      "Add a cycle to your bag, then choose any accessories. You’ll automatically save 30% on each accessory in the same order. If you remove the last cycle, accessories return to their regular prices.",
  },
  {
    id: "delivery",
    question: "Where do you deliver?",
    answer:
      "We offer delivery in India, the United States and Australia. Select your country to see prices in your currency. Confirm shipping costs and delivery times for your address before ordering.",
  },
  {
    id: "assembly",
    question: "Will my cycle arrive fully assembled?",
    answer:
      "Some parts, such as the pedals or handlebars, may need fitting after delivery. Have a bike mechanic check the wheels, brakes and steering before your first ride.",
  },
  {
    id: "helmet",
    question: "How should a cycling helmet fit?",
    answer:
      "A helmet should sit level, about two fingers above your eyebrows. Adjust the straps so they form a V below each ear. Leave room for one or two fingers under the chin strap.",
  },
];
