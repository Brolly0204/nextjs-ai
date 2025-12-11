import LoginForm from '@/components/login-form';
import Image from 'next/image';
import Chat from '@/components/chat';


const getUser = async () => {
  const res = await fetch('http://localhost:3000/api/user');
  return res.json();
};

export default async function Home() {
  // const user = await getUser();
  // console.log('home', user);
  const handleLogin = () => {
    console.log('login');
  };
  
  return (
    <div className="flex flex-col min-h-screen items-center justify-center gap-4">
      <Chat />
    </div>
  );
}
