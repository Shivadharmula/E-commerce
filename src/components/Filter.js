import React from "react";

function Filter({ minPrice, maxPrice, setMinPrice, setMaxPrice }) {
  return (
    <div style={{ margin: "10px 0" }}>
      <label>Min Price: </label>
      <input
        type="number"
        value={minPrice}
        onChange={(e) => setMinPrice(e.target.value)}
        style={{ marginRight: "10px", padding: "5px" }}
      />
      <label>Max Price: </label>
      <input
        type="number"
        value={maxPrice}
        onChange={(e) => setMaxPrice(e.target.value)}
        style={{ padding: "5px" }}
      />
    </div>
  );
}

export default Filter;
