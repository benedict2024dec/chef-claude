import React from "react";
import IngredientsList from "./ingredientList.jsx";
import ClaudeRecipe from "./clauderecipe.jsx";
import { getRecipeFromMistral } from "../ai.js";
import "./main.css";

export default function Main() {
  const [Ingredients, setIngredients] = React.useState([]);

  const [recipe, setrecipe] = React.useState("");
  async function getRecipe() {
    const recipeMarkdown = await getRecipeFromMistral(Ingredients);
    setrecipe(recipeMarkdown);
  }
  const [recipeShown, setRecipeShown] = React.useState([false]);

  function addIngredient(formData) {
    const newIngredient = formData.get("ingredient");
    setIngredients((prevIngredients) => [...prevIngredients, newIngredient]);
  }

  return (
    <main>
      <form
        action={addIngredient}
        className="add-ingredient-form"
      >
        <input
          type="text"
          placeholder="e.g. oregano"
          aria-label="Add ingredient"
          name="ingredient"
        />
        <button>Add ingredient</button>
      </form>
      {Ingredients.length > 0 && (
        <IngredientsList
          ingredients={Ingredients}
          getRecipe={getRecipe}
        />
      )}
      {recipe && <ClaudeRecipe recipe={recipe} />}
    </main>
  );
}

// import React from "react";
// import "./main.css";
// export default function Main() {
//   const [Ingredients, setIngredients] = React.useState([]);

//   const IngredientsListItems = Ingredients.map((ingredient) => (
//     <li key={ingredient}>{ingredient}</li>
//   ));

//   function addIngredient(formData) {
//     const newIngredient = formData.get("ingredient");
//     setIngredients((prevIngredients) => [...prevIngredients, newIngredient]);
//   }

//   return (
//     <main>
//       <form
//         action={addIngredient}
//         className="add-ingredient-form"
//       >
//         <input
//           type="text"
//           placeholder="e.g. oregano"
//           aria-label="Add ingredient"
//           name="ingredient"
//         />
//         <button>Add ingredient</button>
//       </form>
//       {Ingredients.length > 0 && (
//         <section>
//           <h2>Ingredients on hand:</h2>
//           <ul
//             className="ingredients-list"
//             aria-live="polite"
//           >
//             {IngredientsListItems}
//           </ul>
//           {Ingredients.length > 4 ? (
//             <div className="get-recipe-container">
//               <div>
//                 <h3>Ready for a recipe ?</h3>
//                 <p>Generate a recipe from your list of ingredients.</p>
//               </div>
//               <button>Get a recipe</button>
//             </div>
//           ) : null}
//         </section>
//       )}</main>
//   );
// }
