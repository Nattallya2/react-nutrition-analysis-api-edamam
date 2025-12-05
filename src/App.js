import { useState } from "react";
import "./App.css";
import icon from "./icon-search.png";
import MyFoodComponent from "./MyFoodComponent";
import MyFoodTotals from "./MyFoodTotals";

function App() {
  const MY_ID = "58145dd1";
 const MY_KEY = "c36e083ad5b6392a3267cd72c2ff3cc6";

  const [mySearch, setMySearch] = useState("");
  const [ingredients, setIngredients] = useState([]);
  const [nutrition, setNutrition] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const foodSearch = (e) => {
    setMySearch(e.target.value);
  };

  const finalSearch = async (e) => {
    e.preventDefault();
    const ingrArray = mySearch.split(",").map((i) => i.trim());

    if (!ingrArray.length) {
      alert("Please enter ingredients separated by commas.");
      return;
    }

    setIngredients(ingrArray);
    await getNutrition(ingrArray);
  };

  const getNutrition = async (items) => {
    setIsLoading(true);

    try {
      const response = await fetch(
        `https://api.edamam.com/api/nutrition-details?app_id=${MY_ID}&app_key=${MY_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: "My Recipe",
            ingr: items,
          }),
        }
      );

      const data = await response.json();

      if (data.error) {
        alert("Ingredient not recognized. Try again.");
        setIsLoading(false);
        return;
      }

      setNutrition(data);
    } catch (error) {
      alert("API error. Try again.");
    }

    setIsLoading(false);
  };

  return (
    <div className="App">
      <div className="container">
        <h1>Edamam Nutrition Calculator</h1>
      </div>

      <div className="container">
        <form onSubmit={finalSearch}>
          <input
            className="search"
            placeholder="Example: 1 cup rice, 2 eggs"
            onChange={foodSearch}
            value={mySearch}
          />
        </form>
      </div>

      <div className="container">
        <button onClick={finalSearch}>
          <img src={icon} alt="search" className="icon" />
        </button>
      </div>

      {isLoading && (
        <div class="lds-roller"><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div></div>
      )}

    
      {!isLoading && nutrition?.ingredients && (
        <>
          {nutrition.ingredients.map((item, index) => (
            <MyFoodComponent
              key={index}
              name={ingredients[index]}
              calories={item.parsed[0]?.nutrients?.ENERC_KCAL?.quantity}
              protein={item.parsed[0]?.nutrients?.PROCNT?.quantity}
              fat={item.parsed[0]?.nutrients?.FAT?.quantity}
              carbs={item.parsed[0]?.nutrients?.CHOCDF?.quantity}
              servSize={item.parsed[0]?.weight}
            />
          ))}

         <MyFoodTotals
            totals={{
              calories: Object.values(nutrition.ingredients).reduce(
                (sum, item) =>
                  sum + (item.parsed?.[0]?.nutrients?.ENERC_KCAL?.quantity || 0),
                0
              ),
              protein: Object.values(nutrition.ingredients).reduce(
                (sum, item) =>
                  sum + (item.parsed?.[0]?.nutrients?.PROCNT?.quantity || 0),
                0
              ),
              fat: Object.values(nutrition.ingredients).reduce(
                (sum, item) =>
                  sum + (item.parsed?.[0]?.nutrients?.FAT?.quantity || 0),
                0
              ),
              carbs: Object.values(nutrition.ingredients).reduce(
                (sum, item) =>
                  sum + (item.parsed?.[0]?.nutrients?.CHOCDF?.quantity || 0),
                0
              ),
            }}
          />

        </>
      )}
    </div>
  );
}

export default App;
