import React, { useRef, useState } from "react";

const App = () => {
  const [text, setText] = useState("");
  const textRef = useRef();

  function handle(e) {
    if (e.target.value.length <= 100) {
      setText(e.target.value);
    }
  }

  return (
    <div>
      <textarea value={text} onChange={handle} ref={textRef}></textarea>
      <p>{text.length % 100}</p>
    </div>
  );
};

export default App;
