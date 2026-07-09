import React, { useEffect, useState } from "react";

const App = () => {
  const [search, setSearch] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => {
      console.log("Api Call : ", search);
    }, 1000);

    return () => clearInterval(timer);
  }, [search]);
  return (
    <div>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
};

export default App;
