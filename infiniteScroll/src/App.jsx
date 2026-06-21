import { useEffect, useState } from "react";

const App = () => {
  const [products, setProducts] = useState([]);
  const [skip, setSkip] = useState(0);
  const limit = 10;
  const [loading, setLoading] = useState(false);

  async function fetchProducts() {
    setLoading(true);

    const res = await fetch(
      `https://dummyjson.com/products?limit=${limit}&skip=${skip}`
    );

    const data = await res.json();

    setProducts((prev) => [...prev, ...data.products]);
    setLoading(false);
  }

  async function fetchProducts1() {
    setLoading(true);
    const res = await fetch(
      `https://dummyjson.com/products?limit=${limit}&skip=${skip}`
    );

    const data = res.json();

    setProducts((prev) => [...prev, ...data.products]);
    setLoading(false);
  }

  // Fetch products whenever skip changes
  useEffect(() => {
    fetchProducts();
  }, [skip]);

 

  // Add scroll listener
  useEffect(() => {
    function handleScroll() {
      if (
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 100 &&
        !loading
      ) {
        setSkip((prev) => prev + limit);
      }
    }

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [loading]);

  return (
    <div>
      <h1>Products</h1>

      {products.map((product) => (
        <div
          key={product.id}
          style={{
            border: "1px solid gray",
            margin: "10px",
            padding: "10px",
          }}
        >
          <h3>{product.title}</h3>
          <p>${product.price}</p>
        </div>
      ))}

      {loading && <h3>Loading...</h3>}
    </div>
  );
};

export default App;
