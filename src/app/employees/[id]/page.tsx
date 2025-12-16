export default async function EmployeePageID({ params }: { params: { id: string } }) {
    const { id } = await params
    return <div>Employee Page {id} </div>
}

