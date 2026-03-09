import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:4000/api/data")
      .then((res) => res.json())
      .then((data) => setData(data.message));
  });

  return (
    <>
      <h1>Welcome to deployment</h1>
      <h2>data: {data}</h2>
    </>
  );
}

export default App;
