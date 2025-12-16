'use client'
import { useReducer, useState } from 'react';

// 使用useReducer替代useState，使状态初始化更加确定
function countReducer(state: number, action: { type: string; payload?: number }) {
  switch (action.type) {
    case 'INCREMENT':
      return state + 1
    case 'SET':
      return action.payload ?? state
    default:
      return state
  }
}

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  const [count, dispatch] = useReducer(countReducer, 0)
  
  return (
    <div>
      <h1>Blog 布局组件</h1>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>+1</button>
      <h1>数量： {count}</h1>
      <hr />
      {children}
    </div>
  )
}