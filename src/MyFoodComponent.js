function MyFoodComponent({ name, servSize, calories, fat, protein, carbs }) {
  return (
    <div>
      <div className="container">
        <h2>{name}</h2>
      </div>

      <div className="container">
        <p>Serving weight: {servSize ? servSize.toFixed(0) : "N/A"} g</p>
      </div>

      <div className="container">
        <p>
          Calories:{" "}
          {calories ? calories.toFixed(0) : "N/A (not provided by Edamam)"}
        </p>
      </div>

      <div className="container">
        <p><strong>Nutrients:</strong></p>
      </div>

      <div className="nutrients">
        <ul>
          <li><strong>Protein:</strong> {protein?.toFixed(1) || 0} g</li>
          <li><strong>Fat:</strong> {fat?.toFixed(1) || 0} g</li>
          <li><strong>Carbs:</strong> {carbs?.toFixed(1) || 0} g</li>
        </ul>
      </div>
    </div>
  );
}

export default MyFoodComponent;
