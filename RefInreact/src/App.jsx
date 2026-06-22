import { useRef, useState } from "react";

function App() {
  const [user, setUser] = useState({
    name: "",
    email: "",
  });

  const emailRef = useRef();
  const nameRef = useRef();
  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          console.log(nameRef.current.value, emailRef.current.value);
          //console.log(nameRef.current.value);
        }}
      >
        <input
          value={user.name}
          onChange={(e) => setUser({ ...user, name: e.target.value })}
          ref={nameRef}
          placeholder="Enter name"
        />
        {/* {console.log(user)} */}
        <input
          value={user.email}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
          ref={emailRef}
          placeholder="Enter email"
        />
        <button>Submit</button>
      </form>
    </div>
  );
}

export default App;
