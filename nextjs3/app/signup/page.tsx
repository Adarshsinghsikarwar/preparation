"use client";
import axios from "axios"

export default function Signup() {
  return (
    <div>
      <div>
        <input type="text" placeholder="username" />
        <input type="password" placeholder="password" />

        <button onClick={() => {
            axios.post("/api/signup", {
        }}>Signup</button>
      </div>
    </div>
  );
}
