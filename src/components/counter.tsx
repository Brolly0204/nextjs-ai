'use client'
import { useState } from 'react'
import { counterServerTrigger } from '../helpers/actions'

export default function Counter({ counterTrigger }: { counterTrigger: () => void }) {
    const [count, setCount] = useState(0)
    return (<div>
        <hr />
        <div>Counter: {count}</div>
        <button onClick={() => {
            setCount(count + 1)
            counterServerTrigger()
        }}>Increment</button>
    </div>);
}
