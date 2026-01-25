'use client';
import { useEffect, useRef, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const SSEPage = () => {
  const eventsourceRef = useRef<EventSource>(null);
  const [message, setMessage] = useState<string>('')
  const [messages, setMessages] = useState<Record<string, string | number>[]>([])
  useEffect(() => {
    const es = eventsourceRef.current = new EventSource('/api/sse');

    es.onmessage = (event: MessageEvent) => {
      console.log('Received message:', event.data);
      const parsedData = JSON.parse(event.data);
      if (parsedData.type === 'connected') {
        console.log('SSE connection established.');
        // toast.success('SSE connection established.');
      } else {
        console.log('Received data:', parsedData);
        setMessages((prevMessages) => [...prevMessages, parsedData])
      }
    };
    es.onerror = (error) => {
      console.error('SSE error:', error);
      toast.error('SSE connection error.');
      es.close();
    }
    return () => es.close();
  }, []);

  const send = async (message: string) => {
    if (!message) {
      toast.error('Please enter a message.');
      return;
    }
    const response = await fetch('/api/sse', {
      method: 'POST',
      body: JSON.stringify({ message }),
    });
    const data = await response.json();
    setMessage('');
    console.log(data);
  }

  const sendEmail = async (message: string) => {
    if (!message) {
      toast.error('Please enter a message.');
      return;
    }
    const response = await fetch('/api/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to: ['lwl15311199@163.com'],
        subject: 'Welcome',
        firstName: 'brolly',
        context: message,
      }),
    });
  }

  return (
    <div>
      <ToastContainer />
      <h1>SSE Page</h1>
      <button onClick={() => eventsourceRef.current?.close()}>Close SSE Connection</button>
      <ul>
        {messages.map((message, index) => (
          <li key={index}>{message.context}</li>
        ))}
      </ul>
      <input type="text" placeholder="Enter message" value={message} onChange={(e) => setMessage(e.target.value)} />
      <button onClick={() => send(message)}>Send Request</button>
      <button onClick={() => sendEmail(message)}>Send Email</button>
    </div>
  );
};

export default SSEPage;
