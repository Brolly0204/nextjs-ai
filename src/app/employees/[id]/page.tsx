import { notFound } from "next/navigation"

async function getEmployee(id: string) {
    const res = await fetch(`http://localhost:3003/employees/${id}`)
    if (!res.ok) {
        // throw new Error('Could not find employee')
        return notFound()
    }
    return res.json()
}

export default async function EmployeePageID({ params }: { params: { id: string } }) {
    const { id } = await params
    const employee = await getEmployee(id)
    return (<>
        <div>Employee Page {id} </div>
        <h1>fullname: {employee.fullname}</h1>
        <div>
            <h4>position: { employee.position}</h4>
            <h4>age: { employee.age}</h4>
        </div>
    </>)
}

