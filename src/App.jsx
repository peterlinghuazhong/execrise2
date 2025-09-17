import React, { useState, useMemo } from "react";

const App = () => {
  const [numbers] = useState([2, 4, 6, 8, 10, 12, 14, 16, 18, 20]);
  const [searchValue, setSearchValue] = useState("");
  const [found, setFound] = useState(false);

  // Preprocess into a Set once (O(n))
  const numberSet = useMemo(() => new Set(numbers), [numbers]);

  const handleSearch = () => {
    setFound(numberSet.has(parseInt(searchValue)));
    console.log(searchValue);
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
