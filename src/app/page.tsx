import Counter from '@/components/counter'
import Nav from '@/components/nav'
import axios from 'axios'
import Link from 'next/link'

interface Employee {
  id: number
  age: number
  fullname: string
  position: string
}

export default async function Home() {
  const response = await axios.get<Employee[]>('http://localhost:3003/employees')
  console.log(response.data)
  const employees = response.data.map((employee) => {
    return (<div key={employee.id} className="col">
      <div className="card">
        <div className="card-body">
          <h3>{employee.fullname}</h3>
          <hr/>
          <p>{employee.position}</p>
          <p>{employee.age}</p>
          <Link className="btn btn-primary" href={`/employees/${employee.id}`}>View Details</Link>
        </div>
      </div>
    </div>)
  })

  const counterTrigger = async () => {
    "use server"
    console.log('Counter triggered')
  }

  return (
    <main>
      <div className="mb-4">
        <Link href="/streaming-demo" className="btn btn-secondary">
          查看流式传输演示
        </Link>
      </div>
      <h1>Employees: </h1>
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-3">
        {employees}
      </div>
      <Counter counterTrigger={counterTrigger} />
    </main>
  )
}