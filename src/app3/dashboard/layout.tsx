export default function Layout({ children, analytics, posts }: {
    children: React.ReactNode, analytics: React.ReactNode, posts: React.ReactNode }) {
  return <div>{children}{analytics}{posts}</div>;
}
