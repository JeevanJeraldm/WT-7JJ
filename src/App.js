import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function CalorieTracker() {
  const [name, setName] = useState("");
  const [dailyGoal, setDailyGoal] = useState("");
  const [breakfast, setBreakfast] = useState("");
  const [lunch, setLunch] = useState("");
  const [dinner, setDinner] = useState("");
  const [snacks, setSnacks] = useState("");
  const [totalCalories, setTotalCalories] = useState(null);
  const [remainingCalories, setRemainingCalories] = useState(null);

  const handleCalculate = () => {
    // Validation
    if (
      !name ||
      !dailyGoal ||
      !breakfast ||
      !lunch ||
      !dinner ||
      !snacks ||
      dailyGoal <= 0 ||
      breakfast < 0 ||
      lunch < 0 ||
      dinner < 0 ||
      snacks < 0
    ) {
      alert("Please fill all fields with positive values.");
      return;
    }

    const total =
      parseFloat(breakfast) +
      parseFloat(lunch) +
      parseFloat(dinner) +
      parseFloat(snacks);
    const remaining = parseFloat(dailyGoal) - total;

    setTotalCalories(total);
    setRemainingCalories(remaining);
  };

  return (
    <div className="container mt-4 p-4 border rounded shadow-lg bg-light" style={{ maxWidth: "500px" }}>
      <h2 className="text-center mb-4 text-primary">Calorie Tracker App</h2>

      <div className="form-group mb-3">
        <label>Name:</label>
        <input
          type="text"
          className="form-control"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="form-group mb-3">
        <label>Daily Calorie Goal:</label>
        <input
          type="number"
          className="form-control"
          value={dailyGoal}
          onChange={(e) => setDailyGoal(e.target.value)}
        />
      </div>

      <div className="form-group mb-3">
        <label>Breakfast Calories:</label>
        <input
          type="number"
          className="form-control"
          value={breakfast}
          onChange={(e) => setBreakfast(e.target.value)}
        />
      </div>

      <div className="form-group mb-3">
        <label>Lunch Calories:</label>
        <input
          type="number"
          className="form-control"
          value={lunch}
          onChange={(e) => setLunch(e.target.value)}
        />
      </div>

      <div className="form-group mb-3">
        <label>Dinner Calories:</label>
        <input
          type="number"
          className="form-control"
          value={dinner}
          onChange={(e) => setDinner(e.target.value)}
        />
      </div>

      <div className="form-group mb-3">
        <label>Snacks Calories:</label>
        <input
          type="number"
          className="form-control"
          value={snacks}
          onChange={(e) => setSnacks(e.target.value)}
        />
      </div>

      <button className="btn btn-success w-100 mb-4" onClick={handleCalculate}>
        Calculate Calories
      </button>

      {totalCalories !== null && remainingCalories !== null && (
        <div className="p-3 border rounded bg-white">
          <h5>Results:</h5>
          <p><strong>Name:</strong> {name}</p>
          <p><strong>Daily Calorie Goal:</strong> {dailyGoal}</p>
          <p><strong>Total Calories Consumed:</strong> {totalCalories}</p>
          <p>
            <strong>Remaining Calories:</strong>{" "}
            <span
              style={{
                color: remainingCalories < 0 ? "red" : "green",
                fontWeight: "bold",
              }}
            >
              {remainingCalories}
            </span>
          </p>
          {remainingCalories < 0 ? (
            <p className="text-danger fw-bold">
              You exceeded your daily calorie goal!
            </p>
          ) : (
            <p className="text-success fw-bold">
              You are within your daily goal!
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default CalorieTracker;
