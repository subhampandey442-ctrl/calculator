import React, { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput(input + value);
  };

  const calculate = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };

  const clear = () => {
    setInput("");
  };

  return (
    <div className="container">
      <div className="calculator">
        <h1>✨ Calculator</h1>

        <input type="text" value={input} readOnly />

        <div className="buttons">
          {["1","2","3","+"].map((btn) => (
            <button onClick={() => handleClick(btn)}>{btn}</button>
          ))}

          {["4","5","6","-"].map((btn) => (
            <button onClick={() => handleClick(btn)}>{btn}</button>
          ))}

          {["7","8","9","*"].map((btn) => (
            <button onClick={() => handleClick(btn)}>{btn}</button>
          ))}

          <button onClick={() => handleClick("0")}>0</button>
          <button className="clear" onClick={clear}>C</button>
          <button className="equal" onClick={calculate}>=</button>
          <button onClick={() => handleClick("/")}>/</button>
        </div>
      </div>
    </div>
  );
}

export default App;