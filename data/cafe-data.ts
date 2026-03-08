export const CAFE = {
  name: "Heaven",
  subtitle: "Lounge & Bar",
  tagline: "Elevate Your Night. Sip. Vibe. Repeat.",
  about:
    "Ranchi's premium rooftop destination where luxury meets nightlife. Chef-curated multicuisine, craft cocktails, DJ nights, and live bands — every weekend is legendary.",
  phone: "+919229234007",
  whatsapp: "https://wa.me/919229234007",
  email: "info@heavenloungeandbar.com",
  address: "Harmu Bypass Road, Argora Chowk, Ranchi, Jharkhand 834002",
  mapsLink: "https://maps.google.com/?q=Heaven+Lounge+and+Bar+Ranchi+Argora",
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3662.5!2d85.31!3d23.36!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDIxJzM2LjAiTiA4NcKwMTgnMzYuMCJF!5e0!3m2!1sen!2sin!4v1",
  hours: { all: "11:00 AM – 11:00 PM", days: "Mon – Sun" },
  social: {
    instagram: "https://www.instagram.com/heavenloungeandbar/",
    facebook: "https://www.facebook.com/profile.php?id=61559581497504",
  },
  zomato: "https://www.zomato.com/ranchi/heaven-lounge-ashok-nagar/order",
  website: "https://www.heavenloungeandbar.com",
  stats: [
    { number: "1+", label: "Year Serving Ranchi" },
    { number: "100+", label: "Menu Items" },
    { number: "4.3★", label: "Rating (500+ Reviews)" },
  ],
};

export const HIGHLIGHTS = [
  {
    name: "Spicy Basil Chicken",
    price: 395,
    tag: "Bestseller",
    desc: "Slice chicken, fresh basil, red chili with master sauce",
  },
  {
    name: "Lotus Stem Honey Chilli",
    price: 385,
    tag: "Chef's Pick",
    desc: "Deep fried lotus in sweet & spicy Schezwan sauce",
  },
  {
    name: "Dynamite Maki Roll",
    price: 545,
    tag: "Must Try",
    desc: "Shrimp tempura, salmon top-up, spice mayo unagi",
  },
  {
    name: "Tandoori Afghani Momo",
    price: 245,
    tag: "Fan Favorite",
    desc: "Creamy afghani marinated momos from the tandoor",
  },
  {
    name: "Fish N' Chips",
    price: 455,
    tag: "Classic",
    desc: "Crunchy fish and chips with house tartar sauce",
  },
  {
    name: "Dragon Maki Roll",
    price: 495,
    tag: "New",
    desc: "Tempura prawn and kiwi top-up dragon sauce",
  },
  {
    name: "Heaven Cheezza",
    price: 345,
    tag: "Loaded",
    desc: "Thin crust pizza fully loaded with cheese",
  },
  {
    name: "Cajun Spice Fried Chicken",
    price: 385,
    tag: "Popular",
    desc: "Crispy fried chicken with home-made dip",
  },
];

export const REVIEWS = [
  {
    name: "Rahul S.",
    source: "Google",
    rating: 5,
    text: "Best rooftop lounge in Ranchi! The vibe on DJ nights is unmatched. Food quality is top-notch and cocktails are perfectly crafted.",
  },
  {
    name: "Priya M.",
    source: "Zomato",
    rating: 5,
    text: "Went for a birthday party — the private dining area and service was amazing. Lotus Stem Honey Chilli is a must try!",
  },
  {
    name: "Arjun K.",
    source: "Google",
    rating: 4,
    text: "Great ambience, loved the sushi section which is rare in Ranchi. Live band nights are fantastic. Will keep coming back.",
  },
  {
    name: "Sneha D.",
    source: "Justdial",
    rating: 5,
    text: "Perfect spot for a chill evening with friends. Student discount makes it even better. The momos and dim sum are incredible.",
  },
];

export type MenuItem = {
  name: string;
  price: string;
  type: "veg" | "non-veg" | "both";
  desc: string;
};

export const MENU: Record<string, MenuItem[]> = {
  Soups: [
    {
      name: "Hot & Sour Soup",
      price: "₹195–245",
      type: "both",
      desc: "Veg / Chicken / Prawn",
    },
    {
      name: "Tamatarka Shorba",
      price: "₹195",
      type: "veg",
      desc: "Tomato-based Indian soup",
    },
    {
      name: "Manchow Soup",
      price: "₹195",
      type: "both",
      desc: "Veg / Chicken / Prawn",
    },
    {
      name: "Thai Tom Yum Soup",
      price: "₹195",
      type: "both",
      desc: "Spicy Thai classic",
    },
    {
      name: "Thai Tom Kha Soup",
      price: "₹195",
      type: "both",
      desc: "Coconut Thai soup",
    },
    {
      name: "Clear Soup",
      price: "₹195",
      type: "both",
      desc: "Veg / Chicken / Prawn",
    },
    {
      name: "Sweet Corn Soup",
      price: "₹195",
      type: "both",
      desc: "Veg / Chicken / Prawn",
    },
  ],
  "Chaat & Eggs": [
    {
      name: "Delhi Ki Tikki",
      price: "₹285",
      type: "veg",
      desc: "Pea potato mashed, mint chutney, yoghurt",
    },
    {
      name: "Dahi Wala Golgappa",
      price: "₹245",
      type: "veg",
      desc: "Classic street-style",
    },
    {
      name: "Papdi Chaat",
      price: "₹245",
      type: "veg",
      desc: "Crispy papdi with chutneys",
    },
    {
      name: "Palak Patte Ki Chaat",
      price: "₹285",
      type: "veg",
      desc: "Crispy spinach leaves",
    },
    {
      name: "Sev Puri",
      price: "₹235",
      type: "veg",
      desc: "Mumbai-style sev puri",
    },
    {
      name: "Ham Sausage Peri Peri Omelette",
      price: "₹285",
      type: "non-veg",
      desc: "With 2 bread slices",
    },
    {
      name: "Cheese Omelette",
      price: "₹215",
      type: "non-veg",
      desc: "With 2 bread slices",
    },
    {
      name: "Masala Omelette",
      price: "₹195",
      type: "non-veg",
      desc: "With 2 bread slices",
    },
    {
      name: "Egg Bhurji",
      price: "₹195",
      type: "non-veg",
      desc: "Scrambled Indian style",
    },
  ],
  Momos: [
    {
      name: "Steam Chicken Momo",
      price: "₹235",
      type: "non-veg",
      desc: "Classic steamed",
    },
    {
      name: "Steam Vegetable Momo",
      price: "₹195",
      type: "veg",
      desc: "Fresh vegetable filling",
    },
    {
      name: "Jhol Wala Momo",
      price: "₹225",
      type: "both",
      desc: "In spicy jhol broth",
    },
    {
      name: "Kurkuri Momo",
      price: "₹245",
      type: "both",
      desc: "Crispy fried coating",
    },
    {
      name: "Fry Masala Momo",
      price: "₹245",
      type: "both",
      desc: "Pan fried with masala",
    },
    {
      name: "Chilli Garlic Momo",
      price: "₹245",
      type: "both",
      desc: "Spicy garlic tossed",
    },
    {
      name: "Schezwan Momo",
      price: "₹245",
      type: "both",
      desc: "In schezwan sauce",
    },
    {
      name: "Tandoori Momo",
      price: "₹245",
      type: "both",
      desc: "Clay oven roasted",
    },
    {
      name: "Tandoori Afghani Momo",
      price: "₹245",
      type: "both",
      desc: "Creamy afghani style",
    },
    {
      name: "Achari Tandoori Momo",
      price: "₹245",
      type: "both",
      desc: "Pickle-spiced tandoor",
    },
  ],
  "Sushi & Dim Sum": [
    {
      name: "Cucumber Hoso Maki",
      price: "₹245",
      type: "veg",
      desc: "Pickle cucumber, wasabi, ginger",
    },
    {
      name: "Spicy Avocado Cream Cheese Roll",
      price: "₹495",
      type: "veg",
      desc: "Cream cheese, avocado, spicy mayo",
    },
    {
      name: "Chicken Teriyaki Maki Roll",
      price: "₹445",
      type: "non-veg",
      desc: "Crunchy chicken, cucumber, spice mayo",
    },
    {
      name: "Prawn Tempura Roll",
      price: "₹485",
      type: "non-veg",
      desc: "Rock shrimp tempura, unagi, sesame",
    },
    {
      name: "California Maki Roll",
      price: "₹495",
      type: "non-veg",
      desc: "Crab stick, avocado, Japanese mayo",
    },
    {
      name: "Dynamite Maki Roll",
      price: "₹545",
      type: "non-veg",
      desc: "Shrimp tempura, salmon, spice mayo",
    },
    {
      name: "Dragon Maki Roll",
      price: "₹495",
      type: "non-veg",
      desc: "Tempura prawn, kiwi, dragon sauce",
    },
    {
      name: "Deluxe Mushroom Dim Sum",
      price: "₹345",
      type: "veg",
      desc: "Button & shitake mushroom, spicy herbs",
    },
    {
      name: "Truffle Cream Cheese Dim Sum",
      price: "₹395",
      type: "veg",
      desc: "Cream cheese, truffle oil, chili flakes",
    },
    {
      name: "Chicken & Brown Garlic Dim Sum",
      price: "₹385",
      type: "non-veg",
      desc: "Minced chicken, garlic, Chinese sauce",
    },
    {
      name: "Prawn Har Gao",
      price: "₹415",
      type: "non-veg",
      desc: "Cube prawn, water chestnut, bamboo",
    },
  ],
  "Oriental Starters": [
    {
      name: "Slice Chicken Garlic",
      price: "₹385",
      type: "non-veg",
      desc: "Dry red chili, spring onion, smoky garlic",
    },
    {
      name: "Classic Chili Chicken",
      price: "₹385",
      type: "non-veg",
      desc: "Spicy Chinese sauce, bell pepper",
    },
    {
      name: "Spicy Basil Chicken",
      price: "₹395",
      type: "non-veg",
      desc: "Fresh basil, red chili, master sauce",
    },
    {
      name: "Chicken Satay",
      price: "₹385",
      type: "non-veg",
      desc: "Grilled with peanut sauce",
    },
    {
      name: "Loly Poly",
      price: "₹415",
      type: "non-veg",
      desc: "Chicken lollipop in sweet & spice sauce",
    },
    {
      name: "Dancing Wok",
      price: "₹385",
      type: "non-veg",
      desc: "Chili chicken with crispy noodles",
    },
    {
      name: "Ginger Chili Fish",
      price: "₹445",
      type: "non-veg",
      desc: "Sweet & spicy ginger chili sauce",
    },
    {
      name: "Prawn Butter Chili",
      price: "₹495",
      type: "non-veg",
      desc: "Butter garlic sauce, herbs, deep fried",
    },
    {
      name: "Chili Paneer",
      price: "₹345",
      type: "veg",
      desc: "Cube paneer with chef special sauce",
    },
    {
      name: "Chili Mushroom",
      price: "₹345",
      type: "veg",
      desc: "Crispy mushroom, Chinese spices",
    },
    {
      name: "Honey Chili Potato",
      price: "₹245",
      type: "veg",
      desc: "Sweet & sour spicy chili sauce",
    },
    {
      name: "Corn Basil Pepper",
      price: "₹325",
      type: "veg",
      desc: "Fresh herbs, wok tossed deep fried corn",
    },
    {
      name: "Spicy Lotus Schezwan",
      price: "₹385",
      type: "veg",
      desc: "Deep fried lotus, Schezwan sauce",
    },
    {
      name: "Mini Spring Roll",
      price: "₹285",
      type: "veg",
      desc: "Vegetables with spicy herbs",
    },
    {
      name: "Cheese Wonton",
      price: "₹385",
      type: "veg",
      desc: "Crispy cheese filled wontons",
    },
  ],
  "Hot Stone Pot": [
    {
      name: "3-Pepper Noodles / Rice",
      price: "₹345–435",
      type: "both",
      desc: "Veg / Chicken / Prawn",
    },
    {
      name: "Butter Garlic Noodles / Rice",
      price: "₹345–435",
      type: "both",
      desc: "Veg / Chicken / Prawn",
    },
    {
      name: "Spicy Basil Chili Noodles / Rice",
      price: "₹345–435",
      type: "both",
      desc: "Veg / Chicken / Prawn",
    },
    {
      name: "Smoky BBQ Chili Noodles / Rice",
      price: "₹345–435",
      type: "both",
      desc: "Veg / Chicken / Prawn",
    },
    {
      name: "Coriander Chili Noodles / Rice",
      price: "₹345–435",
      type: "both",
      desc: "Veg / Chicken / Prawn",
    },
  ],
  "Wok Rice & Noodles": [
    {
      name: "Veg Hakka Noodles",
      price: "₹245–320",
      type: "both",
      desc: "Veg / Non-Veg / Prawn",
    },
    {
      name: "Chilli Garlic Rice / Noodles",
      price: "₹255–345",
      type: "both",
      desc: "Veg / Non-Veg / Prawn",
    },
    {
      name: "Veg Fried Rice",
      price: "₹245–320",
      type: "both",
      desc: "Veg / Non-Veg / Prawn",
    },
    {
      name: "Burnt Garlic Rice",
      price: "₹245–320",
      type: "both",
      desc: "Veg / Non-Veg / Prawn",
    },
    {
      name: "Schezwan Noodles & Rice",
      price: "₹285–325",
      type: "both",
      desc: "Veg / Non-Veg / Prawn",
    },
    {
      name: "Thai Basil Chili Noodles",
      price: "₹260–355",
      type: "both",
      desc: "Veg / Non-Veg / Prawn",
    },
  ],
  "Oriental Mains": [
    {
      name: "Spicy Hot & Garlic Sauce",
      price: "₹335–385",
      type: "both",
      desc: "Veg / Chicken / Prawns",
    },
    {
      name: "Malaysian Black Pepper Sauce",
      price: "₹345–545",
      type: "both",
      desc: "Veg / Chicken / Prawns",
    },
    {
      name: "Manchurian Sauce",
      price: "₹345–545",
      type: "both",
      desc: "Veg / Chicken / Prawns",
    },
    {
      name: "Schezwan Sauce",
      price: "₹345–545",
      type: "both",
      desc: "Veg / Chicken / Prawns",
    },
    {
      name: "Thai Red Curry + Sticky Rice",
      price: "₹395–545",
      type: "both",
      desc: "Veg / Chicken / Prawn",
    },
    {
      name: "Thai Green Curry + Sticky Rice",
      price: "₹385–545",
      type: "both",
      desc: "Veg / Chicken / Prawn",
    },
    {
      name: "Thai Lemon Garlic Fish",
      price: "₹445",
      type: "non-veg",
      desc: "Steamed fish, spicy lime sauce",
    },
  ],
  'Pizza (10" Sourdough)': [
    {
      name: "Naan Jaa — Tandoori Naan Pizza",
      price: "₹385–395",
      type: "both",
      desc: "Indian flavor — Chicken / Paneer",
    },
    {
      name: "Chicken Tikka Pizza",
      price: "₹399",
      type: "non-veg",
      desc: "Indian flavor chicken tikka",
    },
    {
      name: "Heaven Cheezza",
      price: "₹345–385",
      type: "both",
      desc: "Fully loaded cheese pizza",
    },
    {
      name: "Roasted Chicken Pizza",
      price: "₹495",
      type: "non-veg",
      desc: "Grilled chicken, mozzarella",
    },
    {
      name: "Peri-Peri Paneer Pizza",
      price: "₹445",
      type: "veg",
      desc: "Paneer, peri-peri, makhani",
    },
    {
      name: "Mushroom Pizza",
      price: "₹395",
      type: "veg",
      desc: "Sautéed mushroom, parmesan",
    },
    {
      name: "Margherita Pizza",
      price: "₹395",
      type: "veg",
      desc: "Cherry tomato, basil, mozzarella",
    },
    {
      name: "Pollo Pesto",
      price: "₹415",
      type: "non-veg",
      desc: "Neapolitan, cheese, pesto chicken",
    },
  ],
  "Fried & Snacks": [
    {
      name: "Mozzarella Sticks",
      price: "₹345",
      type: "veg",
      desc: "Finger cheese with peri-peri",
    },
    {
      name: "Chicken Strips",
      price: "₹385",
      type: "non-veg",
      desc: "Crunchy with chipotle dip",
    },
    {
      name: "Rose Mary Prawn",
      price: "₹495",
      type: "non-veg",
      desc: "Tiger prawn, rosemary & herbs",
    },
    {
      name: "Fish N' Chips",
      price: "₹455",
      type: "non-veg",
      desc: "Crunchy fish, tartar sauce",
    },
    {
      name: "Chicken Popcorn",
      price: "₹345",
      type: "non-veg",
      desc: "Bite-sized fried chicken",
    },
    {
      name: "Cajun Spice Fried Chicken",
      price: "₹385",
      type: "non-veg",
      desc: "Crispy with home-made dip",
    },
    {
      name: "Mushroom Duplex",
      price: "₹385",
      type: "veg",
      desc: "Stuffed with cheese",
    },
    {
      name: "Peri-Peri Loaded Fries",
      price: "₹295",
      type: "veg",
      desc: "Spiced loaded fries",
    },
    {
      name: "French Fries",
      price: "₹265",
      type: "veg",
      desc: "Classic golden fries",
    },
  ],
  Salads: [
    {
      name: "Caesar Salad",
      price: "₹245–285",
      type: "both",
      desc: "Crouton, parmesan, Caesar dressing",
    },
    {
      name: "Smoked Chicken Salad",
      price: "₹285",
      type: "non-veg",
      desc: "Thousand island dressing",
    },
    {
      name: "Classical Greek",
      price: "₹285",
      type: "veg",
      desc: "Lemon olive oil, feta cheese",
    },
    {
      name: "Raw Papaya Salad",
      price: "₹285",
      type: "veg",
      desc: "Thai dressing, apple",
    },
    {
      name: "Mix Fruit Salad",
      price: "₹245",
      type: "veg",
      desc: "Seasonal fresh fruits",
    },
  ],
};
