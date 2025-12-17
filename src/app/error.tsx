'use client'
export default function Error({ error, reset }: { error: Error, reset: () => void }) {
    return (
        <div>
            <h1>Error</h1>
            <p>{error.message || 'Try again later'}</p>
            <button onClick={reset}>Retry</button>
        </div>
    )
}
