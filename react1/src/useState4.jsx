import { useState } from "react";

export default function App() {
  const fruits = ["Apple", "Mango", "Banana"];

  const [selected, setSelected] = useState([]);

  const handleCheckbox = (fruit) => {
    if (selected.includes(fruit)) {
      // Uncheck
      setSelected(selected.filter((item) => item !== fruit));
    } else {
      // Check
      setSelected([...selected, fruit]);
    }
  };

  return (
    <div>
      {fruits.map((fruit) => (
        <div key={fruit}>
          <input
            type="checkbox"
            checked={selected.includes(fruit)}
            onChange={() => handleCheckbox(fruit)}
          />
          {fruit}
        </div>
      ))}

      <h3>Selected: {selected.length}</h3>
    </div>
  );
}
