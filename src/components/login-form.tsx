'use client'
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button"
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginForm() {
    const router = useRouter();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const handleLogin = async () => {
        const response = await fetch('/api/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ username, password }),
        });
        const res = await response.json()
        if (res.code === 1) {
            router.push('/home')
        }
    };
    
  return (
    <div className="flex flex-col gap-4">
      <Input 
        type='text' 
        style={{ width: '300px' }} 
        value={username} 
        onChange={(e) => setUsername(e.target.value)} 
        placeholder='请输入用户名' 
      />
      <Input 
        type='password' 
        style={{ width: '300px' }} 
        value={password} 
        onChange={(e) => setPassword(e.target.value)} 
        placeholder='请输入密码' 
      />
      <Button onClick={handleLogin}>登录</Button>
    </div>
  );
}