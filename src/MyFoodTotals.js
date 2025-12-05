function MyFoodTotals({ totals }) {
  return (
    <div>
      <div className="container">
        <h2>Total Nutrients</h2>
      </div>

      <div className="nutrients">
        <ul>
          <li><strong>Total Calories:</strong> {totals.calories.toFixed(0)}</li>
          <li><strong>Total Protein:</strong> {totals.protein.toFixed(1)} g</li>
          <li><strong>Total Fat:</strong> {totals.fat.toFixed(1)} g</li>
          <li><strong>Total Carbs:</strong> {totals.carbs.toFixed(1)} g</li>
        </ul>
      </div>
    </div>
  );
}

export default MyFoodTotals;
