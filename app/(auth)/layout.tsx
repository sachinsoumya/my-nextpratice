"use client";

import { useState , useEffect} from "react";

import Link from "next/link";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [name, setName] = useState(" ");

  useEffect(()=>{

    console.log("template mounts");

    return ()=>{
      console.log("template unmounts");
    }

  },[])

  return (
    <div>

       <Link href="/login"><div>Login</div></Link>

       <Link href="/register"><div>Register</div></Link>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      {children}
    </div>
  );
}
