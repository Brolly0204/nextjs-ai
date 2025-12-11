'use client'
import { useEffect } from "react";
import { redirect } from "next/navigation";

const checkLogin = async () => {
  const res = await fetch('/api/login', { cache: 'no-store' });
  const data = await res.json();
  if (data.code === 1) {
    return true;
  } else {
    return false;
  }
};
export default function Home() {
    useEffect(() => {
      checkLogin().then((res) => {
        if (!res) {
          redirect('/');
        }
      });
    }, []);
  return <div>halo Home page</div>;
}
