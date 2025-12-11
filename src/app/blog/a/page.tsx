import Link from 'next/link';

function getData<T = string>() {
    return new Promise<T>((resolve) => {
        setTimeout(() => {
            resolve("data" as unknown as T)
        }, 3000)
    })
}
export default async function APage() {
    // throw new Error("error")
    const data = await getData<number>()
    return (
        <div>
            <h1>A Page</h1>
            <p>{data}</p>
            {/* <Link href="/blog/b">跳转B</Link> */}
            <Link href={{ pathname: '/blog/b', query: {
                id: 1,
                c: 3
            }}}>跳转B</Link>
        </div>
    )
}
