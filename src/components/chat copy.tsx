"use client"
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useChat } from '@ai-sdk/react'
import { useEffect, useRef, useState } from "react";

export default function Chat() {
    const containerRef = useRef<HTMLDivElement>(null)
    const { messages, sendMessage } = useChat()
    const [input, setInput] = useState('')
    const handleSend = () => {
        sendMessage({ text: input })
        setInput('')
    }
    useEffect(() => {
        if (containerRef.current) {
            containerRef.current.scrollIntoView({ behavior: 'smooth' })
        }
    }, [messages])
  return (
    // 消息列表 太多了是可以滚动的
    <div className="flex  w-full flex-col min-h-screen items-center justify-center gap-4">
        <div className="flex flex-col gap-4 h-[80vh] overflow-y-auto border-b-2 border-gray-200 w-[90vw]">
            {
                messages.map((message, index) => (
                    <div key={message.id}>
                        <span className="font-bold">{message.role === 'user' ? 'User:' : 'AI:'}</span>
                        {
                            message.parts.map((part, index) => (
                                <div key={message.id + index}>{part.type === 'text' ? part.text : ''}</div>
                            ))
                        }
                    </div>
                ))
            }
            <div ref={containerRef}></div>
        </div>
        <div className="flex gap-2 w-full max-w-md">
        <Textarea className="w-full" placeholder="Enter your message here..." value={input} onChange={(e) => setInput(e.target.value)} />
        <Button onClick={handleSend}>send</Button>
        </div>
    </div>
  );
}