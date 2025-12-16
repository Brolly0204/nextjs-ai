'use client'
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

export default function BPage() {
    const params = useSearchParams()
    const id = params.get('id')
    const c = params.get('c')
    const ids = params.getAll('id')
    console.log('ids', ids)
    return (
        <div>
            <h1>B Page</h1>
            <Link href="/blog/a">跳转A {id} {c}  ids: {ids}</Link>
        </div>
    )
}
