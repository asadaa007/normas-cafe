// Auto-generated from live normascafe.com menu — 98 items

export interface MenuItem {
  name: string;
  price: string;
  description?: string;
  featured?: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  items: MenuItem[];
}

export const breakfastMenu: MenuCategory[] = [
  {
    id: "breakfast-favorites",
    name: "Breakfast Favorites",
    items: [
      { name: "Norma’s Cafe Favorite", price: "$10.95", description: "Two eggs, any style, with ham, bacon, or sausage. Served with hash browns or grits, homemade biscuits or toast." },
      { name: "Country Breakfast", price: "$13.72", description: "Two eggs with chicken-fried steak or chicken-fried chicken with cream gravy, hash browns or grits, homemade biscuits or toast.", featured: true },
      { name: "Ol’ Number 7", price: "$13.95", description: "Biscuit, three scrambled eggs, bacon, and hash browns smothered in sausage gravy, topped with melted cheddar, jalapeños, tomatoes, and another biscuit. No substitutions." },
      { name: "CBGB", price: "$15.01", description: "Crispy chicken tenders and bacon stacked over a homemade biscuit, scrambled eggs, hash browns, and cheddar cheese, smothered in cream gravy." },
    ],
  },
  {
    id: "omelets",
    name: "Omelets",
    items: [
      { name: "Ham and Cheese Omelet", price: "$12.93", description: "Smoked ham, cheddar cheese." },
      { name: "Veggie Omelet", price: "$12.93", description: "Mushrooms, onions, bell pepper, tomato, Swiss cheese." },
      { name: "Florentine Omelet", price: "$14.23", description: "Spinach, bacon, cream cheese." },
      { name: "Western Omelet", price: "$14.23", description: "Smoked ham, onions, bell pepper, cheddar cheese." },
      { name: "Meat-Lover's Omelet", price: "$14.23", description: "Smoked ham, bacon, sausage, cheddar cheese." },
      { name: "Super Turkey Omelet", price: "$14.78", description: "Smoked turkey, mushrooms, onions, bell pepper, broccoli, tomato, Swiss cheese." },
      { name: "Texas Trainer's Scramble", price: "$14.78", description: "Egg whites, smoked turkey, mushrooms, onions, bell peppers, tomatoes, cheddar cheese, fresh salsa, served with fruit cup and whole wheat toast." },
    ],
  },
  {
    id: "mexican-style-breakfast",
    name: "Mexican-Style Breakfast",
    items: [
      { name: "Migas", price: "$11.96", description: "Scrambled eggs with tortilla chips, jalapeño peppers, tomato and onions, Jack and cheddar cheese. Served with freshly made salsa. Add Chorizo 3.13" },
      { name: "Breakfast Tacos", price: "$13.95", description: "Two flour tortilla tacos stuffed with scrambled eggs and your choice of bacon, sausage or chorizo. Served with freshly made salsa." },
      { name: "Chilaquiles", price: "$13.95", description: "Two eggs scrambled with tortilla chips, jalapenos, tomatoes, onions, Jack and cheddar cheese, homemade ranchero sauce and your choice of chicken or chorizo." },
    ],
  },
  {
    id: "pancakes-waffles-and-french-toast",
    name: "Pancakes, Waffles, and French Toast",
    items: [
      { name: "Short Stack (2)", price: "$7.48" },
      { name: "Short Stack with Bacon, Ham or Sausage", price: "$11.08" },
      { name: "Stack (3)", price: "$8.50" },
      { name: "Stack with Bacon, Ham or Sausage", price: "$12.10" },
      { name: "French Toast", price: "$8.50", description: "Add seasonal fruit $1.48" },
      { name: "French Toast with Bacon, Ham or Sausage", price: "$12.10" },
      { name: "Belgian Waffle", price: "$8.50" },
      { name: "Belgian Waffle with Bacon, Ham or Sausage", price: "$12.10" },
      { name: "Big Ole Cinnamon Roll", price: "$6.97" },
    ],
  },
  {
    id: "homemade-biscuits-cereal-more",
    name: "Homemade Biscuits, Cereal & More",
    items: [
      { name: "Biscuits and Gravy", price: "$6.00" },
      { name: "Biscuit", price: "$1.99" },
      { name: "English Muffin", price: "$2.31" },
      { name: "Two Eggs", price: "$6.00", description: "Any style with homemade biscuits or toast" },
      { name: "Two Eggs with Ham, Bacon or Sausage", price: "$9.33" },
      { name: "Grits Small", price: "$1.96" },
      { name: "Grits Large", price: "$3.97" },
      { name: "Oatmeal", price: "$3.51" },
    ],
  }
];

export const lunchDinnerMenu: MenuCategory[] = [
  {
    id: "appetizers",
    name: "Appetizers",
    items: [
      { name: "Fried Pickles", price: "$8.27", description: "Dill pickle chips lightly battered and fried golden brown, served with homemade ranch dressing." },
      { name: "Cheese Sticks", price: "$8.73", description: "Italian breaded cheese sticks served with ranch on the side" },
      { name: "Fried Mushrooms", price: "$9.47", description: "Mushrooms lightly battered and fried golden brown, served with homemade ranch dressing." },
      { name: "Onion Rings", price: "$9.47", description: "Half pound of hand-battered onion rings made the old fashioned way and fried golden brown" },
      { name: "Buffalo Bites", price: "$9.75", description: "Fresh chicken tenders cut bite size, lightly battered and served in buffalo sauce." },
    ],
  },
  {
    id: "blue-plate",
    name: "Blue Plate",
    items: [
      { name: "Chicken Fried Steak", price: "$13.90", description: "Our eNORMAus award-winning chicken fried steak, seasoned, double-dipped, fried golden brown and smothered with cream gravy.", featured: true },
      { name: "Chicken Fried Chicken", price: "$13.90", description: "Our eNORMAus award-winning chicken breast, fried golden brown and smothered with cream gravy.", featured: true },
      { name: "Chicken and Dressing", price: "$12.98", description: "Slow-cooked shredded chicken over Norma's Cafe cornbread dressing, smothered in giblet gravy." },
      { name: "Meat Loaf", price: "$13.90", description: "Scratch-made Texas-style meatloaf covered with savory tomato sauce." },
      { name: "Chicken Tenders", price: "$13.90", description: "Fresh chicken tenders lightly battered and fried golden brown, served with cream gravy or honey mustard; add spicy buffalo sauce 99¢." },
      { name: "Veggie Plate", price: "$12.24", description: "Pick four of your favorite veggies." },
    ],
  },
  {
    id: "salads",
    name: "Salads",
    items: [
      { name: "Chicken Caesar Salad", price: "$13.95", description: "Hand-cut romaine lettuce tossed in creamy Caesar dressing, sprinkled with Parmesan cheese, topped with homemade croutons and grilled chicken." },
      { name: "Crispy Chicken Chopped Club Salad", price: "$14.92", description: "Crispy chicken, bacon, boiled eggs, tomato and homemade croutons. Chopped and tossed in our signature Honey Dijon Dressing." },
      { name: "Norma's Signature Chicken Salad", price: "$14.92", description: "Choice of chicken, mixed greens, diced tomatoes, onions, boiled eggs, shredded cheddar cheese, homemade croutons, choice of dressing; buffalo style add 99¢." },
    ],
  },
  {
    id: "sandwiches",
    name: "Sandwiches",
    items: [
      { name: "BLT", price: "$10.81", description: "Crisp bacon on Texas toast, served with lettuce, tomato and mayonnaise. Add a fried egg 1.52" },
      { name: "Grilled Chicken Sandwich", price: "$13.35", description: "Juicy grilled chicken breast, served with lettuce, tomato and mayonnaise." },
      { name: "Buffalo Chicken Sandwich", price: "$14.50", description: "Chicken fried chicken dipped in spicy buffalo sauce, served with lettuce, tomato and mayonnaise." },
      { name: "Chicken Fried Chicken BLT", price: "$15.01", description: "Chicken fried chicken with crisp bacon, lettuce, tomato and mayonnaise on Texas toast." },
      { name: "Honey Mustard Chicken Sandwich", price: "$15.01", description: "Grilled chicken in honey mustard with Swiss cheese, bacon, lettuce, tomato and mayonnaise." },
      { name: "The Club", price: "$15.98", description: "Smoked turkey and ham with crisp bacon, cheese, lettuce, tomato and mayonnaise." },
      { name: "Peanut Butter and Jelly", price: "$6.97", description: "Every child’s favorite." },
      { name: "Grilled Cheese", price: "$7.99", description: "Cheesy sandwich on Texas toast, served with a pickle spear. Add ham or turkey 2.26" },
    ],
  },
  {
    id: "burgers",
    name: "Burgers",
    items: [
      { name: "Patty Melt", price: "$13.90", description: "Half-pound twin patties on toasted rye with grilled onions and Swiss cheese." },
      { name: "Famous Double Cheeseburger", price: "$14.46", description: "Half-pound twin patties, American cheese, lettuce, tomato, pickle, onion, mustard." },
      { name: "Swiss Mushroom Burger", price: "$14.73", description: "Half-pound patty with sauteed mushrooms, Swiss cheese, mayonnaise." },
      { name: "Bacon Cheeseburger", price: "$14.73", description: "Half-pound patty with crisp bacon, American cheese, lettuce, tomato, pickle, onion, mustard." },
      { name: "Bacon Mac and Cheese Burger", price: "$15.89", description: "Half-pound patty with bacon, mac and cheese scoop, American cheese, lettuce, tomato, pickle, onion, mustard." },
      { name: "Rise and Shine Burger", price: "$15.98", description: "Cheeseburger topped with hash browns, bacon, fried egg, American cheese, lettuce, tomato, mayonnaise." },
    ],
  },
  {
    id: "favorites",
    name: "Favorites",
    items: [
      { name: "Grilled Chicken Breast", price: "$13.35", description: "Two juicy chicken breasts grilled to perfection." },
      { name: "Catfish", price: "$13.90", description: "Two catfish fillets fried golden brown, served with hushpuppies and tartar sauce." },
      { name: "Pork Chops", price: "$15.01", description: "Two center-cut boneless chops, grilled or fried." },
      { name: "Pot Roast", price: "$15.24", description: "Slow-cooked roast with carrots, onions, potatoes and brown gravy." },
      { name: "Sirloin Chopped Steak", price: "$15.43", description: "Certified chopped sirloin with mushrooms, onions and brown gravy." },
      { name: "Monterey Chicken", price: "$15.43", description: "Two chicken breasts topped with green onions, mushrooms, tomatoes and Jack cheese." },
      { name: "Ribeye Steak Dinner", price: "$21.99", description: "Eight-ounce ribeye with Texas toast and onion rings add four fried shrimp 4.99" },
    ],
  },
  {
    id: "sides",
    name: "Sides",
    items: [

    ],
  },
  {
    id: "la-carte-veggies-daily",
    name: "À la Carte Veggies – Daily",
    items: [
      { name: "Hand-Peeled Mashed Potatoes", price: "$3.33" },
      { name: "Pinto Beans", price: "$3.33" },
      { name: "Black-Eyed Peas", price: "$3.33" },
      { name: "Buttered Corn", price: "$3.33" },
      { name: "Green Beans", price: "$3.33" },
      { name: "Mac and Cheese", price: "$3.33" },
      { name: "Turnip Greens", price: "$3.33" },
      { name: "Glazed Carrots", price: "$3.33" },
      { name: "Steamed Broccoli", price: "$3.33" },
      { name: "Tossed Salad", price: "$3.33" },
      { name: "Dinner Salad", price: "$3.33" },
      { name: "Soup of the Day", price: "$3.33" },
    ],
  },
  {
    id: "la-carte-specials-occasionally",
    name: "À la Carte Specials – Occasionally",
    items: [
      { name: "Cabbage", price: "$3.33" },
      { name: "Corn on the Cob", price: "$3.33" },
      { name: "Coleslaw", price: "$3.33" },
      { name: "Potato Salad", price: "$3.33" },
      { name: "Navy Beans", price: "$3.33" },
      { name: "Lima Beans", price: "$3.33" },
      { name: "Steamed Broccoli", price: "$3.33" },
      { name: "Candied Yams", price: "$3.33" },
      { name: "Yellow Squash", price: "$3.33" },
      { name: "Green Bean Casserole", price: "$3.33" },
      { name: "Fried Okra", price: "$3.33" },
      { name: "Fried Squash", price: "$3.33" },
      { name: "Broccoli Rice and Cheese Casserole", price: "$3.33" },
    ],
  },
  {
    id: "veggie-plate",
    name: "Veggie Plate",
    items: [
      { name: "Pick Four Veggies", price: "$12.24", description: "Choose any four sides listed above." },
    ],
  },
  {
    id: "life-s-too-short-eat-dessert-first",
    name: "Life's Too Short, Eat Dessert First!",
    items: [
      { name: "Mile-High Pies (By the Slice)", price: "$4.71", description: "Lemon, Coconut, Chocolate. Ask your server about seasonal and special offerings.", featured: true },
      { name: "Seasonal Cobblers", price: "$4.53 CUP | $5.96 BOWL", description: "Add vanilla bean ice cream for $1.99" },
      { name: "Fruit and Seasonal Pies (By the Slice)", price: "$5.96", description: "Apple, Cherry, Pumpkin, Pecan. Ask your server about seasonal offerings." },
      { name: "Mouth-watering Cakes (By the Slice)", price: "$6.97", description: "German Chocolate, Carrot, Chocolate. Availabilty changes daily; please check with server." },
      { name: "Big Ol' Cinnamon Roll", price: "$6.97", description: "Scratch-made, big as a plate." },
      { name: "Whole Pies (Boxed to go)", price: "$19.95 - $22.96", description: "Pie availability changes daily; please check with your server." },
    ],
  }
];

export const allMenuCategories = [...breakfastMenu, ...lunchDinnerMenu];
export const totalMenuItems = 98;
