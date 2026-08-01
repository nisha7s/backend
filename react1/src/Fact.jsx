import React, { useState } from "react";

function Fact() {
  const [fact, setFact] = useState("");

  async function fetchData() {
    const data = await fetch("https://uselessfacts.jsph.pl/api/v2/facts/random");
    const response = await data.json();

    console.log(response);

    setFact(response.text);
  }

  return (
    <div>
      <h2>Random Fact</h2>

      <button onClick={fetchData}>
        Get Fact
      </button>

      <p>{fact}</p>
    </div>
  );
}

export default Fact;