import Link from "next/link";

export default function NotFound() {
  return (
      <div>
          <h1>Employee not found</h1>
        <Link href="/">Back to home</Link>
      </div>
  );
}
