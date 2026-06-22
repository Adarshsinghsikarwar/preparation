import React from "react";

const Child = React.memo(({ increment }) => {
  console.log("Child rendered");

  return <button onClick={increment}>Increment</button>;
});

export default Child;
