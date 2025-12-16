// import { useParams, useSearchParams } from 'next/navigation';
export default async function ProfilePage({ params, searchParams }: { params: Promise<{ id: string; name: string }>, searchParams: Promise<{ [key: string]: string | string[] | undefined }>    }) {
    console.log(await params);
    console.log(await searchParams);
  return <div>Profile Page</div>;
}
