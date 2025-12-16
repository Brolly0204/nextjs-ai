import { addEmployee } from '@/helpers/actions'

export default function AddPage() {
    return (<>
        <h1>Add Page</h1>
       <div>
            <form action={addEmployee}>
            <input type="text" className="form-control mb-3" id="fullname" placeholder="Enter fullname" name="fullname" />
            <input type="text" className="form-control mb-3" id="position" placeholder="Enter position" name="position" />
            <input type="text" className="form-control mb-3" id="age" placeholder="Enter age" name="age" />
            <button type="submit" className="btn btn-primary">Submit</button>
        </form>
       </div>
    </>)
}
