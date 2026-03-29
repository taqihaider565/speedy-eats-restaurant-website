import menuBurgers from "@/assets/menu-burgers.jpg";
import menuFries from "@/assets/menu-fries.jpg";
import menuDrinks from "@/assets/menu-drinks.jpg";
import menuCombos from "@/assets/menu-combos.jpg";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  badge?: string;
}

export const menuItems: MenuItem[] = [
  { id: "b1", name: "Classic Smash", description: "Double smashed patty, American cheese, pickles, special sauce", price: 8.99, category: "burgers", image: menuBurgers },
  { id: "b2", name: "Bacon Beast", description: "Crispy bacon, cheddar, caramelized onions, BBQ sauce", price: 10.99, category: "burgers", image: menuBurgers, badge: "🔥 Popular" },
  { id: "b3", name: "Spicy Jalapeño", description: "Pepper jack, fresh jalapeños, chipotle mayo, lettuce", price: 9.49, category: "burgers", image: menuBurgers },
  { id: "b4", name: "Mushroom Swiss", description: "Sautéed mushrooms, Swiss cheese, garlic aioli", price: 9.99, category: "burgers", image: menuBurgers },
  { id: "f1", name: "Classic Fries", description: "Golden, crispy, perfectly salted", price: 3.49, category: "fries", image: menuFries },
  { id: "f2", name: "Loaded Cheese Fries", description: "Smothered in cheddar sauce, bacon bits, green onions", price: 5.99, category: "fries", image: menuFries, badge: "⭐ Best Seller" },
  { id: "f3", name: "Sweet Potato Fries", description: "Crispy sweet potato with chipotle dipping sauce", price: 4.49, category: "fries", image: menuFries },
  { id: "d1", name: "Strawberry Shake", description: "Thick, creamy, made with real strawberries", price: 4.99, category: "drinks", image: menuDrinks },
  { id: "d2", name: "Chocolate Shake", description: "Rich chocolate blended with vanilla ice cream", price: 4.99, category: "drinks", image: menuDrinks },
  { id: "d3", name: "Fresh Lemonade", description: "House-squeezed with a hint of mint", price: 2.99, category: "drinks", image: menuDrinks },
  { id: "d4", name: "Iced Tea", description: "Classic brewed, sweetened or unsweetened", price: 2.49, category: "drinks", image: menuDrinks },
  { id: "c1", name: "The OG Combo", description: "Classic Smash + Fries + Drink", price: 12.99, category: "combos", image: menuCombos, badge: "💰 Best Value" },
  { id: "c2", name: "Beast Mode Combo", description: "Bacon Beast + Loaded Fries + Shake", price: 16.99, category: "combos", image: menuCombos },
  { id: "c3", name: "Family Feast", description: "4 Burgers + 2 Large Fries + 4 Drinks", price: 39.99, category: "combos", image: menuCombos },
];

export const categories = [
  { id: "burgers", label: "🍔 Burgers" },
  { id: "fries", label: "🍟 Fries" },
  { id: "drinks", label: "🥤 Drinks" },
  { id: "combos", label: "🎁 Combos" },
];
