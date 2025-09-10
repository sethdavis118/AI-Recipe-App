import { useState } from "react";
import "./App.css";
import recipes from "./data/recipes";
import RecipeDetails from "./components/RecipeDetails";

function App() {
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [search, setSearch] = useState("");

  // Filter recipes by title, ingredient, or cuisine
  const filteredRecipes = recipes.filter((recipe) => {
    const searchLower = search.toLowerCase();
    return (
      recipe.title.toLowerCase().includes(searchLower) ||
      recipe.cuisine?.toLowerCase().includes(searchLower) ||
      recipe.ingredients.some((ing) => ing.toLowerCase().includes(searchLower))
    );
  });

  return (
    <div className="app-container">
      <h1>Recipe App</h1>
      <div className="recipe-list">
        <h2>Recipes</h2>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "18px",
          }}
        >
          <input
            type="text"
            placeholder="Search by title, ingredient, or cuisine..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              flex: 1,
              padding: "8px 12px",
              borderRadius: "8px",
              border: "1px solid #6366f1",
              fontSize: "1rem",
              background: "#eef2ff",
              color: "#222",
              outline: "none",
              marginRight: "8px",
            }}
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              style={{
                background: "#6366f1",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                padding: "8px 14px",
                fontSize: "1rem",
                cursor: "pointer",
              }}
              aria-label="Clear search"
            >
              Clear
            </button>
          )}
        </div>
        <ul>
          {filteredRecipes.length > 0 ? (
            filteredRecipes.map((recipe) => (
              <li key={recipe.id}>
                <button onClick={() => setSelectedRecipe(recipe)}>
                  {recipe.title}
                </button>
              </li>
            ))
          ) : (
            <li style={{ color: "#888", fontStyle: "italic" }}>
              No recipes found.
            </li>
          )}
        </ul>
      </div>
      <RecipeDetails recipe={selectedRecipe} />
    </div>
  );
}

export default App;
