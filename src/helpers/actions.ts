'use server'
import axios from 'axios'

export const counterServerTrigger = async () => {
    console.log('server triggered')
}

export const addEmployee = async (formData: FormData) => {
    axios.post('http://localhost:3003/employees', {
        fullname: formData.get('fullname'),
        position: formData.get('position'),
        age: Number(formData.get('age'))
    })
}
