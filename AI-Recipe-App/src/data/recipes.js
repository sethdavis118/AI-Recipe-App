// src/data/recipes.js
// Sample recipe data for the Recipe App

const recipes = [
  {
    id: 1,
    title: "Spaghetti Carbonara",
    ingredients: ["Spaghetti", "Eggs", "Pancetta", "Parmesan", "Pepper"],
    instructions:
      "Cook pasta. Fry pancetta. Mix eggs and cheese. Combine all with pasta.",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80",
    cuisine: "Italian",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: 2,
  },
  {
    id: 2,
    title: "Chicken Stir Fry",
    ingredients: ["Chicken", "Broccoli", "Carrots", "Soy Sauce", "Garlic"],
    instructions: "Cook chicken. Add veggies. Stir in sauce. Serve hot.",
    image:
      "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80",
    cuisine: "Asian",
    prepTime: "10 min",
    cookTime: "15 min",
    servings: 3,
  },
  {
    id: 3,
    title: "Vegetable Curry",
    ingredients: ["Potatoes", "Carrots", "Peas", "Curry Paste", "Coconut Milk"],
    instructions: "Cook veggies. Add curry paste and coconut milk. Simmer.",
    image:
      "https://images.unsplash.com/photo-1464306076886-debede6bbf09?auto=format&fit=crop&w=400&q=80",
    cuisine: "Indian",
    prepTime: "20 min",
    cookTime: "30 min",
    servings: 4,
  },
  {
    id: 4,
    title: "Beef Tacos",
    ingredients: [
      "Beef",
      "Taco Shells",
      "Lettuce",
      "Cheese",
      "Tomato",
      "Salsa",
    ],
    instructions: "Cook beef. Fill shells with beef and toppings. Serve.",
    image:
      "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80",
    cuisine: "Mexican",
    prepTime: "10 min",
    cookTime: "15 min",
    servings: 4,
  },
];

export default recipes;
