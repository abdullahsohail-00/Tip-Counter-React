import "./index.css";
import React, { useState } from "react";

// 🔹 Main Calculator Component
function Calculator() {
  const [billAmount, setBillAmount] = useState();
  const [yourService, setYourService] = useState(0);
  const [friendService, setFriendService] = useState(0);

  const averageService = (yourService + friendService) / 2;
  const tip = billAmount * averageService;

  const handleReset = () => {
    setBillAmount(0);
    setYourService(0);
    setFriendService(0);
  };

  return (
    <div className="calculator-container">
      {/* Bill Input */}
      <BillInput billAmount={billAmount} setBillAmount={setBillAmount} />

      {/* Your Service */}
      <ServiceSelect
        label="How did you like the service?"
        value={yourService}
        setValue={setYourService}
      />

      {/* Friend's Service */}
      <ServiceSelect
        label="How did your friend like the service?"
        value={friendService}
        setValue={setFriendService}
      />

      {/* Result */}
      <Result billAmount={billAmount} tip={tip} />

      {/* Reset */}
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}

export default Calculator;

// 🔹 Component for Bill Input
function BillInput({ billAmount, setBillAmount }) {
  return (
    <div>
      <h1>How much was the bill?</h1>
      <input
        type="number"
        placeholder="Bill Amount"
        value={billAmount}
        onChange={(e) => setBillAmount(Number(e.target.value))}
      />
    </div>
  );
}

// 🔹 Component for Service Selection
function ServiceSelect({ label, value, setValue }) {
  return (
    <div>
      <h2>{label}</h2>
      <select value={value} onChange={(e) => setValue(Number(e.target.value))}>
        <option value="0">Select Service</option>
        <option value="0.2">Excellent - 20%</option>
        <option value="0.1">Good - 10%</option>
        <option value="0.05">Average - 5%</option>
        <option value="0">Poor - 0%</option>
      </select>
    </div>
  );
}

// 🔹 Component for Results
function Result({ billAmount, tip }) {
  return (
    <h3>
      Bill: ${billAmount || 0} <br />
      Tip: ${tip.toFixed(2)} <br />
      Total: ${(billAmount + tip).toFixed(2)}
    </h3>
  );
}
