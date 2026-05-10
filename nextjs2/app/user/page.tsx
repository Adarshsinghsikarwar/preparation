import axios from "axios";
// "use client";
// import { useEffect, useState } from "react";

// export default function User() {
//   const [loading, setLoading] = useState(true);
//   const [data, setData] = useState([]);

//   useEffect(() => {
//     axios.get("https://fakestoreapi.com/users").then((res) => {
//       setData(res.data);
//       setLoading(false);
//     });
//   }, []);

//   if (loading) {
//     return <div>Loading...</div>;
//   }

//   return (
//     <div>
//       <h1>User Page</h1>
//       {data.map((user: { id: number; name: { firstname: string } }) => (
//         <div key={user.id}>
//           <h2>{user.name.firstname}</h2>
//         </div>
//       ))}
//     </div>
//   );
// }

export default async function User() {
  const response = await axios.get("https://fakestoreapi.com/users");

  await new Promise((resolve) => setTimeout(resolve, 2000));
  const data = response.data;

  return (
    <div>
      <h1>User Page</h1>
      {data.map((user: { id: number; name: { firstname: string } }) => (
        <div key={user.id}>
          <h2>{user.name.firstname}</h2>
        </div>
      ))}
    </div>
  );
}
