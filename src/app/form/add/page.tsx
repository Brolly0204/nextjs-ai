'use client'
import { addEmployee } from '@/helpers/actions'
import { useActionState } from 'react'

export default function AddPage() {
    const [state, formAction, isPending] = useActionState(addEmployee, null)
    console.log(state)
    return (<>
        <h1>Add Page</h1>
       <div>
            <form action={formAction}>
            <input type="text" className="form-control mb-3" id="fullname" placeholder="Enter fullname" name="fullname" />
            <input type="text" className="form-control mb-3" id="position" placeholder="Enter position" name="position" />
            <input type="text" className="form-control mb-3" id="age" placeholder="Enter age" name="age" />
            <button type="submit" className="btn btn-primary" disabled={isPending}>Submit</button>
        </form>
        {
            isPending && <p className='text-primary'>Loading...</p>
        }
        {
            !state?.success ? <p className='text-danger'>{state?.message}</p> : <p className='text-success'>{state?.message}</p>
        }
       </div>
    </>)
}
