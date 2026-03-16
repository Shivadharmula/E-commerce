import React from "react";

function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div style={{ margin: "10px 0" }}>
      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ padding: "8px", width: "100%" }}
      />
    </div>
  );
}

export default SearchBar;
