import Image from "next/image";
// "use client";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Home() {

  const router = useRouter();
  return (
    <div className="text-3xl font-bold">
      Todo Appliaction

      {/* <button onClick={()=> router.push("/signup") }>signup</button> */}
      <Link href="/signup">signup to the Todo Application</Link>
      <Link href={"/signin"}>signin to the Todo Application</Link>
    </div>
  );
}
