// The NALA Gloucester menu, from the printed food menu (February 2026). Descriptions are lightly edited
// for the web; prices, Veg / Vegan marks and chillies are as printed. Shared by the menu page and the
// home page's dish showcases.

export type Diet = "veg" | "vegan";

export type Dish = {
  name: string;
  /** one price, or one for each choice (chicken or mutton, say) */
  price: number | { choice: string; price: number }[];
  description?: string;
  /** a line set apart under the description: when it's served, or how to order it */
  note?: string;
  /** the printed menu's Vegetarian / Vegan marks (dishes made with or without meat carry none) */
  diet?: Diet;
  /** chillies on the printed menu: 1 spiced, 2 hot, 3 very hot */
  spice?: 1 | 2 | 3;
};

export type Course = {
  id: string;
  name: string;
  /** shorter label for the course navigation */
  short?: string;
  /** what comes with every dish in the course */
  intro?: string;
  dishes: Dish[];
};

export const currency = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });

const vegChickenEgg = "Vegetable, chicken or egg.";
const seabassOrKingFish = [
  { choice: "Seabass", price: 9.5 },
  { choice: "King fish", price: 12 },
];
const smallOrLarge = (small: number, large: number) => [
  { choice: "Small", price: small },
  { choice: "Large", price: large },
];

export const menu: Course[] = [
  {
    id: "pre-starters",
    name: "Pre-Starters",
    dishes: [
      {
        name: "Assorted Pappadom Basket",
        price: 3.99,
        diet: "vegan",
        description: "With mango, tamarind and mint chutneys.",
      },
      { name: "Peanut Masala", price: 4.49, diet: "vegan", spice: 1 },
    ],
  },
  {
    id: "starters-veg",
    name: "Vegetarian Starters",
    short: "Starters: Veg",
    dishes: [
      {
        name: "Pav Bhaji",
        price: 9,
        diet: "veg",
        spice: 1,
        description: "Mumbai’s favourite street food: buttered, mashed vegetables and potato (bhaji) with home-made toasted soft buns.",
      },
      {
        name: "Vada Pav",
        price: 8.5,
        diet: "veg",
        spice: 1,
        description: "A crisp, spiced vegetable and potato patty in a home-made soft bun.",
      },
      {
        name: "Cauliflower 65",
        price: 7.5,
        diet: "vegan",
        spice: 1,
        description: "Crispy cauliflower florets with gunpowder and a tomato-garlic chutney.",
      },
      {
        name: "Devil Cauliflower",
        price: 8.5,
        diet: "vegan",
        spice: 1,
        description: "Cauliflower florets and bell peppers tossed in a tangy, spicy sauce.",
      },
      {
        name: "Aloo Bonda",
        price: 6.5,
        diet: "vegan",
        spice: 1,
        description: "A crisp, spiced vegetable and potato patty with tomato-garlic chutney.",
      },
      {
        name: "Hara Bhara Kebab",
        price: 7.5,
        diet: "vegan",
        spice: 1,
        description: "A crisp patty of green peas, potato and spinach, with green and tamarind chutneys.",
      },
      { name: "Onion Chilli Bhaji", price: 6, diet: "vegan", spice: 1, description: "Spiced gram-flour fritters." },
      {
        name: "Tofu Tawa Fry",
        price: 8.5,
        diet: "vegan",
        spice: 2,
        description: "Spiced, pan-seared tofu with onion, tomato, ginger, curry leaves and coconut milk.",
      },
    ],
  },
  {
    id: "starters-non-veg",
    name: "Meat & Seafood Starters",
    short: "Starters: Meat & Fish",
    dishes: [
      {
        name: "Chicken Lollipop",
        price: 9.5,
        spice: 1,
        description: "Marinated, deep-fried chicken wings with Schezwan chutney.",
      },
      {
        name: "Chicken 65",
        price: 8.5,
        spice: 1,
        description: "Crispy chicken breast with gunpowder and a tomato-garlic chutney.",
      },
      {
        name: "Devil Chicken",
        price: 8.5,
        spice: 2,
        description: "Crunchy chicken breast and bell peppers tossed in a tangy, spicy sauce.",
      },
      {
        name: "Chicken Cutlet",
        price: 7.5,
        spice: 1,
        description: "Chicken cakes with tomato-garlic and beetroot chutneys.",
      },
      { name: "Fish Cutlet", price: 8, spice: 1, description: "Fish cakes with tomato-garlic and beetroot chutneys." },
      { name: "Pazhampori Beef", price: 9.5, spice: 1, description: "Banana fritters with beef tawa roast." },
      {
        name: "Nadan Pothu Fry",
        price: 10,
        spice: 2,
        description: "Pan-fried beef with onion, green chilli and curry leaves.",
      },
      {
        name: "Lamb Tawa Fry",
        price: 9,
        spice: 2,
        description: "Pan-fried lamb with onion, green chilli and curry leaves.",
      },
      {
        name: "Prawns Tawa Fry",
        price: 9,
        spice: 1,
        description: "Prawns fried on the tawa with lime, onion and curry leaves.",
      },
      {
        name: "Crispy Natholi Bites",
        price: 8,
        spice: 1,
        description: "Anchovies in a crunchy batter spiced with traditional flavours, deep-fried.",
      },
      {
        name: "Crispy Calamari",
        price: 9,
        spice: 1,
        description: "Tender squid rings, spiced, lightly dusted in flour and deep-fried.",
      },
      {
        name: "Seasonal Fish Fry",
        price: seabassOrKingFish,
        spice: 1,
        description: "A spicy pan-seared fillet of seabass or king fish with onion, tomato and lime.",
      },
      { name: "Double Omelette", price: 4 },
    ],
  },
  {
    id: "chaat",
    name: "Chaat",
    dishes: [
      {
        name: "Dahi Vada",
        price: 7.5,
        diet: "veg",
        description: "Chilled black gram fritters in yoghurt, topped with spices and tamarind and mint chutneys.",
      },
      {
        name: "Samosa Chana Chaat",
        price: 8,
        diet: "veg",
        spice: 1,
        description:
          "Crushed samosa and chickpea curry with mint chutney and sweet yoghurt-tamarind chutney, finished with pomegranate, onion, tomato and sev.",
      },
      {
        name: "Aloo Papdi Chaat",
        price: 7,
        diet: "veg",
        description: "Potato, pomegranate and crisp chickpea-flour wafers with tamarind and mint chutneys.",
      },
      {
        name: "Sweet Corn Papdi Chaat",
        price: 7.5,
        diet: "veg",
        description: "Sweetcorn, potato, pomegranate and crisp chickpea-flour wafers with tamarind and mint chutneys.",
      },
      {
        name: "Pani Puri",
        price: 7,
        diet: "veg",
        spice: 1,
        description: "Crisp hollow breads filled with chickpeas, potato, onion and coriander, with a tangy, spicy water.",
      },
      {
        name: "Dahi Sev Puri",
        price: 7,
        diet: "veg",
        description: "Crisp hollow puris with sweet yoghurt and mint and tamarind chutneys.",
      },
      {
        name: "Mumbai Style Chinese Bhel",
        price: 8.5,
        diet: "veg",
        spice: 2,
        description: "Crunchy, tangy, spicy crispy noodles.",
      },
    ],
  },
  {
    id: "tandoor",
    name: "Fresh from the Tandoor",
    short: "Tandoor",
    dishes: [
      {
        name: "Achari Paneer Tikka",
        price: 8.5,
        diet: "veg",
        description: "Indian cottage cheese in a pickle-spiced marinade with bell pepper and onion, and mint chutney.",
      },
      {
        name: "Tandoori Chicken Tikka",
        price: 9.5,
        spice: 1,
        description: "Boneless chicken thigh marinated in lemon juice, ginger, garlic and Greek yoghurt, roasted in the tandoor.",
      },
      { name: "Malai Chicken Tikka", price: 9.5, description: "Marinated in yoghurt, cheese, cardamom, lemon and pepper." },
      {
        name: "Hariyali Chicken Tikka",
        price: 8.5,
        spice: 1,
        description: "Chicken in a green paste of coriander, mint, yoghurt and spices, grilled in the tandoor.",
      },
      {
        name: "Half Tandoori Chicken",
        price: 11,
        spice: 1,
        description: "Marinated chicken grilled to smoky perfection in the tandoor, with sliced onion.",
      },
    ],
  },
  {
    id: "biryanis",
    name: "Chef’s Special Biryani",
    short: "Biryani",
    dishes: [
      {
        name: "Chicken Biryani",
        price: 12,
        spice: 1,
        description:
          "Chicken leg and thigh dum-cooked with fragrant basmati, cardamom, cinnamon and bay leaf, with NALA’s special raita and pickle, fried onion, cashews and raisins.",
      },
      {
        name: "Lamb Biryani",
        price: 13,
        spice: 1,
        description:
          "Boneless mutton cooked with fragrant basmati, with NALA’s special raita and pickle, fried onion, cashews and raisins.",
      },
      {
        name: "Vegetable Biryani",
        price: 10,
        diet: "veg",
        spice: 1,
        description: "Vegetables cooked with basmati rice, with raita and pickle.",
      },
      { name: "Egg Biryani", price: 11, spice: 1, description: "With raita and pickle." },
      {
        name: "Prawns Biryani",
        price: 13,
        spice: 1,
        description: "Prawns cooked with basmati rice, with raita and pickle.",
      },
      {
        name: "NALA Special Thalassery Biryani",
        price: [
          { choice: "Chicken", price: 13 },
          { choice: "Mutton", price: 14 },
        ],
        spice: 1,
        description:
          "A flavourful Malabar biryani of short-grain jeerakasala rice and a delicate spice blend, served with a boiled egg, raita, pickle and pappadoms.",
      },
      {
        name: "Kappa Biryani",
        price: [
          { choice: "Beef", price: 10.5 },
          { choice: "Mutton", price: 11.5 },
        ],
        spice: 1,
        description: "Made with kappa (tapioca) in place of rice.",
      },
      {
        name: "Kingfish Biryani",
        price: 15,
        spice: 1,
        description:
          "Malabar biryani of short-grain jeerakasala rice with a pan-fried king fish fillet in a delicate spice blend, served with a boiled egg, raita, pickle and pappadoms.",
      },
    ],
  },
  {
    id: "mains",
    name: "Mains & Curries",
    short: "Mains",
    dishes: [
      {
        name: "Channa Masala",
        price: 9.5,
        diet: "vegan",
        description: "Chickpea curry with tomato, ginger, garlic, cardamom, cinnamon and coriander.",
      },
      {
        name: "Paneer Butter Masala",
        price: 10,
        diet: "veg",
        description: "Indian cottage cheese in a tomato gravy with cream and butter.",
      },
      { name: "Kadala Curry", price: 9, diet: "vegan", spice: 1, description: "Black chickpea curry with coconut." },
      {
        name: "Ennai Kathrikai",
        price: 9,
        diet: "vegan",
        spice: 1,
        description: "Aubergine with peanut, sesame and coconut.",
      },
      {
        name: "Egg Masala",
        price: 9.5,
        spice: 1,
        description:
          "South Indian boiled-egg curry with ginger, onion, black pepper, garlic, curry leaves, tomato and coconut milk.",
      },
      {
        name: "Malabar Fish Curry",
        price: 12,
        spice: 1,
        description:
          "Fish fillets simmered with Malabar tamarind, Kashmiri chilli, coriander, turmeric, curry leaves, tomato and coconut milk.",
      },
      {
        name: "Beef Tawa Roast",
        price: 11,
        spice: 2,
        description: "Slow-cooked tender beef with curry leaves, green chilli, ginger and NALA’s special coconut paste.",
      },
      {
        name: "NALA Special Chicken Roast",
        price: 11,
        spice: 1,
        description: "Chicken on the bone, slow-roasted semi-dry in a bold, spicy and richly aromatic masala.",
      },
      {
        name: "Kerala Style Mutton Curry on the Bone",
        price: 13,
        spice: 2,
        description: "A rich, aromatic and spicy curry of tender mutton, slow-cooked in traditional Kerala spices.",
      },
      {
        name: "Angamaly Chicken Curry",
        price: 8.99,
        spice: 2,
        description: "Kerala-style chicken curry in coconut milk, tempered with whole red chilli, curry leaves and ginger.",
      },
      {
        name: "Chicken Lababdar",
        price: 12,
        description: "Tender chicken simmered in a luscious tomato gravy with butter, cream and kasuri methi.",
      },
      {
        name: "Butter Chicken Masala",
        price: 12,
        description: "Oven-roasted, marinated boneless chicken thigh in a creamy, buttery tomato gravy.",
      },
      { name: "Chicken Korma", price: 12, spice: 1, description: "Chicken tikka with cashews and cardamom." },
      {
        name: "Prawns Masala",
        price: 13,
        spice: 1,
        description:
          "Fresh Indian Ocean prawns cooked with tomato, lime leaves, garlic, turmeric, ginger, lemon juice, coconut milk and Kashmiri chilli.",
      },
      {
        name: "Kadai",
        price: [
          { choice: "Paneer", price: 10 },
          { choice: "Chicken", price: 12 },
          { choice: "Lamb", price: 13 },
        ],
        spice: 3,
        description: "With roasted peppers, crushed coriander, cumin, chilli and tomato.",
      },
      { name: "Saag Gosht", price: 13, spice: 1, description: "Lamb curry with spinach." },
      {
        name: "Crab Roast",
        price: 14,
        spice: 2,
        description: "Spicy, richly flavoured coastal Kerala crab coated in a thick, aromatic masala.",
      },
      {
        name: "Mushroom Green Peas Masala",
        price: 10,
        diet: "veg",
        description: "Mushrooms and green peas in a creamy, rich tomato sauce.",
      },
      {
        name: "Angamaly Mango Curry",
        price: 13,
        diet: "vegan",
        spice: 1,
        description: "Raw mango curry in a rich, creamy coconut-milk gravy with ginger, green chilli and curry leaves.",
      },
    ],
  },
  {
    id: "varuval",
    name: "Varuval",
    dishes: [
      { name: "Paneer Varuval", price: 9.5, diet: "veg", spice: 2, description: "Indian soft cheese." },
      {
        name: "Tofu Tawa Fry",
        price: 8.5,
        diet: "vegan",
        spice: 2,
        description: "Spiced, pan-seared tofu with onion, tomato, ginger, curry leaves and coconut milk.",
      },
      {
        name: "Mushroom Varuval",
        price: 8.5,
        diet: "vegan",
        spice: 2,
        description: "With ginger, garlic, onion, tomato, curry leaves and coconut milk.",
      },
      {
        name: "Chicken Tikka Varuval",
        price: 9.5,
        spice: 2,
        description: "Spiced chicken tikka stir-fried with onion, curry leaves and chilli.",
      },
      {
        name: "Kerala Style Seasonal Fish Fry",
        price: seabassOrKingFish,
        spice: 2,
        description: "A spicy pan-seared fillet of seabass or king fish with onion, tomato and lime.",
      },
    ],
  },
  {
    id: "nala-specials",
    name: "NALA Specials",
    short: "Specials",
    dishes: [
      {
        name: "Chatti Biryani",
        price: [
          { choice: "Chicken", price: 14 },
          { choice: "Mutton", price: 15 },
        ],
        spice: 2,
        description: "Kaima rice served in an earthen pot with raita, pickle, a boiled egg, chicken fry and pappadom.",
      },
      {
        name: "Chatti Choru",
        price: 14,
        spice: 2,
        description:
          "Chicken, mutton or beef with matta rice, thoran, beef roast, fish fry, kappa, fish curry, moru curry, pickle, chammanthi and pappadom, served in an earthen pot.",
        note: "Served 12 noon to 6pm only.",
      },
      {
        name: "Chatti Porotta",
        price: 14,
        spice: 2,
        description: "Kerala porotta layered with chicken, mutton or beef and banana fritters, flavoured with coconut milk.",
      },
      {
        name: "Fish Pollichathu (Seabass)",
        price: 24.99,
        description: "A classic South Indian delicacy: marinated fish wrapped in banana leaf, then tawa-fried.",
        note: "Pre-order only; the price depends on the size of the fish.",
      },
    ],
  },
  {
    id: "indo-chinese",
    name: "Indo-Chinese",
    dishes: [
      { name: "Tandoori Chicken Fried Rice", price: 9, spice: 1 },
      { name: "Schezwan Fried Rice", price: 10, spice: 2, description: vegChickenEgg },
      { name: "Fried Rice", price: 8, spice: 1, description: vegChickenEgg },
      { name: "Noodles", price: 9, spice: 1, description: vegChickenEgg },
      { name: "Chilli Paneer", price: 9, diet: "veg", spice: 2 },
      { name: "Chilli Chicken", price: 9.5, spice: 2 },
      { name: "Gobi Manchurian", price: 7, diet: "vegan", spice: 2 },
    ],
  },
  {
    id: "sides",
    name: "Sides",
    dishes: [
      {
        name: "Tadka Dal",
        price: smallOrLarge(5.5, 8),
        diet: "vegan",
        spice: 1,
        description: "Three kinds of lentil with garlic, cumin, turmeric, tomato, coriander leaves and green chilli.",
      },
      {
        name: "Dal Makhani",
        price: smallOrLarge(5.5, 8),
        diet: "veg",
        spice: 1,
        description: "Slow-cooked black gram with butter and spices.",
      },
      { name: "Aloo Palak", price: 6, diet: "vegan", spice: 1, description: "Potatoes and spinach." },
      { name: "Green Salad", price: 4, diet: "vegan" },
      { name: "Gunpowder Fries", price: 4, diet: "vegan", spice: 2, description: "With gunpowder and spicy mayo." },
    ],
  },
  {
    id: "breads-rice",
    name: "Breads & Rice",
    dishes: [
      {
        name: "Naan",
        price: [
          { choice: "Plain", price: 3 },
          { choice: "Butter", price: 3.5 },
        ],
        diet: "veg",
      },
      { name: "Garlic and Coriander Naan", price: 3.5, diet: "veg" },
      { name: "Peshwari Naan", price: 4.5, diet: "veg" },
      { name: "Kulcha", price: 4, diet: "veg", description: "Paneer or potato." },
      { name: "Tandoor Roti", price: 3, diet: "vegan" },
      { name: "Lacha Paratha", price: 4, diet: "veg" },
      { name: "Whole Wheat Parotta", price: 4, diet: "vegan" },
      { name: "Kerala Parotta", price: 2.5, diet: "veg" },
      { name: "Kallappam", price: 2.5, diet: "vegan" },
      { name: "Egg Kallappam", price: 3.5 },
      { name: "Kerala Style Appam", price: 3, diet: "vegan" },
      { name: "Kappa Mulakittathu", price: 5, diet: "vegan" },
      { name: "Steamed Basmati Rice", price: 3.5, diet: "vegan" },
      { name: "Vegetable Pulao Rice", price: 4.5, diet: "veg" },
      { name: "Matta Rice", price: 3.5, diet: "vegan" },
      { name: "Mushroom Rice", price: 5 },
      { name: "Ghee Rice", price: 6 },
    ],
  },
  {
    id: "thali",
    name: "Thali Platter",
    short: "Thali",
    intro: "Your choice of curry, served with rice, vegetables, dal, pickle, naan and pappad.",
    dishes: [
      {
        name: "Ennai Kathrikai Thali",
        price: 13.75,
        diet: "veg",
        spice: 1,
        description: "Baby aubergine simmered in a spicy, tangy sauce.",
      },
      {
        name: "Chicken Roast Thali",
        price: 14.75,
        spice: 2,
        description: "Traditional Kerala chicken roast with a unique blend of spices and coconut milk.",
      },
      {
        name: "Dhaba Lamb Curry Thali",
        price: 15.75,
        spice: 1,
        description: "Diced lamb braised slowly with garlic, ginger and aromatic spices.",
      },
    ],
  },
  {
    id: "open-naan-kebabs",
    name: "Open Naan Kebabs",
    short: "Naan Kebabs",
    intro: "Served on an open naan with salad, mango chutney and curry sauce.",
    dishes: [
      {
        name: "Tandoori Chicken Tikka Kebab",
        price: 12.75,
        spice: 2,
        description: "Chicken thigh marinated with red chilli, garam masala, ginger, garlic and fenugreek, cooked in the clay oven.",
      },
      {
        name: "Tandoori Paneer Tikka Kebab",
        price: 11.75,
        diet: "veg",
        spice: 1,
        description: "Indian cheese marinated with ginger, garlic and garam masala, cooked in the tandoor.",
      },
    ],
  },
  {
    id: "dosa",
    name: "NALA Special Dosa Corner",
    short: "Dosa",
    dishes: [
      { name: "Masala Dosa", price: 6.99, diet: "vegan", spice: 1, description: "Dosa filled with spiced potato." },
      { name: "Cheese Dosa", price: 7.99, diet: "veg", description: "Dosa sprinkled with grated cheese." },
      { name: "Ghee Roast", price: 5.99, diet: "veg", description: "Crispy dosa sprinkled with ghee." },
      {
        name: "Paneer Masala Dosa",
        price: 8.99,
        diet: "veg",
        spice: 1,
        description: "Dosa filled with spiced potato and paneer.",
      },
      {
        name: "Chef’s Angamaly Chicken Dosa",
        price: 10.99,
        spice: 1,
        description: "Dosa filled with NALA’s special chicken curry.",
      },
      { name: "Kids Dosa (Chocolate)", price: 7.99 },
    ],
  },
  {
    id: "desserts",
    name: "Desserts",
    dishes: [
      { name: "Semiya Payasam", price: 6 },
      { name: "Mango Panna Cotta", price: 7 },
      { name: "Gulab Jamun with Vanilla Ice Cream", price: 7 },
      { name: "Choice of Ice Cream", price: 5 },
      { name: "NALA Special Falooda", price: 8 },
    ],
  },
  {
    id: "hot-drinks",
    name: "Hot Drinks",
    dishes: [
      { name: "Chai", price: 2 },
      { name: "Masala Chai", price: 2.5 },
      { name: "Sulaimani", price: 1.5 },
      { name: "Milk Coffee", price: 3 },
      { name: "Black Coffee", price: 2.5 },
    ],
  },
];

const dishes = menu.flatMap((course) => course.dishes);

/** A dish from the menu by name, for sections that show a few of them. */
export function dish(name: string): Dish {
  const found = dishes.find((d) => d.name === name);
  if (!found) throw new Error(`No dish called “${name}” on the menu`);
  return found;
}
