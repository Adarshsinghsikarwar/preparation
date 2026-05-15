// "use client";
import { getServerSession } from "next-auth";
import { SessionProvider, signIn, signOut, useSession } from "next-auth/react";

// export default function Home() {
//   return (
//     <SessionProvider>
//       <RealHome />
//     </SessionProvider>
//   );
// }

// function RealHome() {
//   const session = useSession();
//   return (
//     <div>
//       Hello, Next.js!
//       {session.status === "authenticated" && (
//         <button onClick={() => signOut()}>Sign out</button>
//       )}
//       {session.status === "unauthenticated" && (
//         <button onClick={() => signIn()}>Sign in</button>
//       )}
//     </div>
//   );
// }

export default async function Home() {
  const session = await getServerSession();
  return (
    <div>
      Hello, Next.js!
      {session && <button onClick={() => signOut()}>Sign out</button>}
      {!session && <button onClick={() => signIn()}>Sign in</button>}
    </div>
  );
}
