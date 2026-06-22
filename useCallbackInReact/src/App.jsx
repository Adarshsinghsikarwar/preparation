import { useMemo, useState } from "react";

function App() {
  const [search, setSearch] = useState("");
  const [count, setCount] = useState(0);

  const products = ["Apple", "Banana", "Orange", "Mango"];

  const filteredProducts = useMemo(() => {
    console.log("Filtering products...");
    return products.filter(product =>
      product.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search..."
      />

      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>

      <ul>
        {filteredProducts.map(product => (
          <li key={product}>{product}</li>
        ))}
      </ul>
    </>
  );
}

export default App;