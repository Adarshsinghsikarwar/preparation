import React, { useState } from "react";

const App = () => {
  const [devices, setDevices] = useState([
    {
      id: 1,
      isOn: false,
    },
    {
      id: 2,
      isOn: true,
    },
  ]);

  function disable(idx) {
    setDevices((prev) =>
      prev.map((item) =>
        item.id == idx ? { ...item, isOn: !item.isOn } : item
      )
    );
  }
  return (
    <div>
      {devices.map((item) => (
        <div key={item.id}>
          <span>Device {item.id}</span>
          <br />
          <span>{item.isOn ? "🟢 ON" : "🔴 OFF"}</span>
          <br />
          <button onClick={() => disable(item.id)}>
            Status : {item.isOn.toString()}
          </button>
        </div>
      ))}
    </div>
  );
};

export default App;
