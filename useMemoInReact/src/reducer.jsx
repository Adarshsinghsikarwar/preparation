import { useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };

    default:
      return state;
  }
}

const reducer = () => {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  <h2>Count : {state.count}</h2>;
  <button onClick={() => dispatch({ type: "increment" })}>+</button>;
  return <div></div>;
};

export default reducer;
