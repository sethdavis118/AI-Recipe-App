// src/components/RecipeDetails.jsx
import React from "react";

function RecipeDetails({ recipe }) {
  if (!recipe) {
    return <p>Select a recipe to see details.</p>;
  }

  return (
    <div className="recipe-details">
      <h2>{recipe.title}</h2>
      <h3>Ingredients:</h3>
      <ul>
        {recipe.ingredients.map((ing, idx) => (
          <li key={idx}>{ing}</li>
        ))}
      </ul>
      <h3>Instructions:</h3>
      <p>{recipe.instructions}</p>
      {recipe.image && (
        <img
          src={recipe.image}
          alt={recipe.title}
          style={{ maxWidth: "320px", borderRadius: "12px", marginTop: "18px" }}
        />
      )}
      <div style={{ marginTop: "12px", color: "#555", fontSize: "0.98rem" }}>
        <span>
          <strong>Cuisine:</strong> {recipe.cuisine}
        </span>
        <br />
        <span>
          <strong>Prep Time:</strong> {recipe.prepTime}
        </span>
        <br />
        <span>
          <strong>Cook Time:</strong> {recipe.cookTime}
        </span>
        <br />
        <span>
          <strong>Servings:</strong> {recipe.servings}
        </span>
      </div>
    </div>
  );
}

export default RecipeDetails;
