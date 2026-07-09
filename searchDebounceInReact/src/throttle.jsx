import { useEffect } from "react";

function App() {
  useEffect(() => {
    const throttle = (fn, delay) => {
      let last = 0;

      return () => {
        const now = Date.now();

        if (now - last >= delay) {
          last = now;
          fn();
        }
      };
    };

    const handleScroll = throttle(() => {
      console.log("Scroll");
    }, 1000);

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return <div style={{ height: "300vh" }}>Scroll</div>;
}
