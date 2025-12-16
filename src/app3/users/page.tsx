"use client";
import { useRouter } from 'next/navigation';

export default function UsersPage() {
    const router = useRouter();
    const redirectUser = () => {
        router.push('/')
    }
  return <div>Users Page <button onClick={redirectUser}>Go to Home</button></div>;
}
