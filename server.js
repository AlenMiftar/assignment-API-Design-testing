import express from "express";

const app = express();

app.use(express.json());

const PORT = 3000;

// Sample Data
let recipes = [
  {
    id: 1,
    name: "Classic Pancakes",
    cuisine: "American",
    prepTime: "15 mins",
  },
  {
    id: 2,
    name: "Spaghetti Carbonara",
    cuisine: "Italian",
    prepTime: "20 mins",
  },
  {
    id: 3,
    name: "Guacamole",
    cuisine: "Mexican",
    prepTime: "10 mins",
  },
];

app.get("/recipes", (req, res) => {
  res.json(recipes);
});

app.get("/recipes/:id", (req, res) => {
  const recipeId = parseInt(req.params.id);
  const recipe = recipes.find((r) => r.id === recipeId);
  if (!recipe) {
    return res.status(404).json({ message: "Recipe not found" });
  }
  res.json({ recipe });
});

app.post("/recipes", (req, res) => {
  const newRecipe = {
    id: recipes.length + 1,
    name: req.body.name,
    cuisine: req.body.cuisine,
    prepTime: req.body.prepTime,
  };
  recipes.push(newRecipe);
  res.json({ message: "Recipe added successfully!", recipe: newRecipe });
});

app.put("/recipes/:id", (req, res) => {
  const recipeId = parseInt(req.params.id);
  const recipe = recipes.find((r) => r.id === recipeId);
  if (!recipe) {
    return res.status(404).json({ message: "Recipe not found" });
  }
  recipe.name = req.body.name || recipe.name;
  recipe.cuisine = req.body.cuisine || recipe.cuisine;
  recipe.prepTime = req.body.prepTime || recipe.name;
  res.json({ message: "Recipe updated successfully!", recipe });
});

app.delete("/recipes/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const recipeToDelete = recipes.find((r) => r.id === id);
  if (!recipeToDelete) {
    return res.status(404).json({ message: "Recipe not found" });
  }

  recipes = recipes.filter((r) => r.id !== id);

  res.json({ message: "Recipe deleted successfully!", recipe: recipeToDelete });
});

app.listen(PORT, () => {
  console.log(`Recipe Box API running at http://localhost:${PORT}`);
});
