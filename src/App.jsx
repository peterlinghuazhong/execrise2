import React, { useState } from "react";

const App = () => {
  // Store numbers in a Set instead of an array
  const [numbers] = useState(new Set([2, 4, 6, 8, 10, 12, 14, 16, 18, 20]));
  const [searchValue, setSearchValue] = useState("");
  const [found, setFound] = useState(false);

  const handleSearch = () => {
    const value = parseInt(searchValue, 10);
    // Set.has() runs in O(n)
    setFound(numbers.has(value));
  };

  return (
    <div>
      <h1>Optimize Searching</h1>
      <input
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
      {found ? <p>Number Found!</p> : <p>Number Not Found</p>}
    </div>
  );
};

export default App;
