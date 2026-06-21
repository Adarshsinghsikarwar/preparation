import { debounce, throttle } from "lodash";

const App = () => {
  const handleDebounce = debounce(() => {
    console.log("Debounce function called");
  }, 1000);

  const handleThrottle = throttle(() => {
    console.log("Throttle function called");
  }, 1000);
  return (
    <div>
      <h1>Debounce and Throttling using Lodash</h1>
      <button onClick={handleDebounce}>Debounce</button>
      <button onClick={handleThrottle}>Throttle</button>
    </div>
  );
};

export default App;
