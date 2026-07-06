import React, { useState, useRef } from "react";

const App = () => {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const passRef = useRef(null);

  return (
    <div>
      <input
        ref={passRef}
        type={showPassword ? "text" : "password"}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <span
        style={{ cursor: "pointer" }}
        onClick={() => setShowPassword((prev) => !prev)}
      >
        👁
      </span>
    </div>
  );
};

export default App;
