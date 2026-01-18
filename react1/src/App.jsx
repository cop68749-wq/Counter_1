import React from "react";
import "./index.css";
import "./App.css";

function App() {
  let [count, setCount] = React.useState(0);
  let onClickPlus = () => {
    setCount(count + 1)
  }
  let onClickminus = () => {
    setCount(count - 1)
  }
  return (
  <div className="container">
    <div className="App">
          <h2>Счетчик:</h2>
          <h1 className="count">{count}</h1>
      <div className="buttons">
        <button className="btn minus" onClick={onClickminus}>-</button>
        <button className=" btn Plus" onClick={onClickPlus}>+</button>
        <button className="btn reset" onClick={() => setCount(0)}>Збросить</button>
      </div>
    </div>
  </div>
  );
}

export default App;
