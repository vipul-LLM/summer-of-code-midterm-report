import { useState } from "react";
import "./App.css";
function App() {
  const [selectedNumber, setSelectedNumber] = useState(null);
  const [diceNumber, setDiceNumber] = useState(1);
  const [score, setScore] = useState(0);
  const [error, setError] = useState("");
  const [showRules, setShowRules] = useState(false);
  const [isRolling, setIsRolling] = useState(false);

 const rollDice = () => {
  if (!selectedNumber) {
    setError("Please select a number first");
    return;
  }

  setError("");
  setIsRolling(true);

  const animation = setInterval(() => {
    setDiceNumber(
      Math.floor(Math.random() * 6) + 1
    );
  }, 30);

  setTimeout(() => {
    clearInterval(animation);

    const finalNumber =
      Math.floor(Math.random() * 6) + 1;

    setDiceNumber(finalNumber);

    if (finalNumber === selectedNumber) {
      setScore((prev) => prev + selectedNumber);
    } else {
      setScore((prev) => prev - 2);
    }

    setSelectedNumber(null);
    setIsRolling(false);

  }, 1000);
};
  const resetScore = () => {
    setScore(0);
  };

  
   return (
  <div className="container">
    <h1 className="score">Score: {score}</h1>

    {error && <p className="error">{error}</p>}

    <h2 className="heading">Select Your Number</h2>

    <div className="number-container">
      {[1, 2, 3, 4, 5, 6].map((num) => (
        <button
          key={num}
          className={
            selectedNumber === num
              ? "number-btn active"
              : "number-btn"
          }
          onClick={() => setSelectedNumber(num)}
        >
          {num}
        </button>
      ))}
    </div>

    <h3 className="selected">
      Selected Number: {selectedNumber || "None"}
    </h3>

    <h1 className="dice">{diceNumber}</h1>

    <div className="btn-group">
      <button onClick={rollDice}>Roll Dice</button>

      <button onClick={resetScore}>
        Reset Score
      </button>

      <button
        onClick={() => setShowRules(!showRules)}
      >
        {showRules ? "Hide Rules" : "Show Rules"}
      </button>
    </div>

    {showRules && (
      <div className="rules">
        <h3>Rules</h3>
        <ul>
          <li>Select a number from 1-6</li>
          <li>Roll the dice</li>
          <li>
            If your number matches, gain points
            equal to that number
          </li>
          <li>
            If it doesn't match, lose 2 points
          </li>
        </ul>
      </div>
    )}
  </div>
);

}

export default App;