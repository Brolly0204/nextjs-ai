export default async function CarsPage({ params }: { params: Promise<{ slug: string[] }> }) {
  console.log(await params);
  return <div>Cars Page</div>;
}
