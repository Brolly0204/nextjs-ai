'use server'
import axios from 'axios'
const sleep = (ms = 1000) => new Promise((resolve) => setTimeout(resolve, ms));

export const counterServerTrigger = async () => {
    console.log('server triggered')
}

export const addEmployee = async (prevState: any, formData: FormData) => {
    await sleep() 
    try {  
        if (formData.get('fullname') === '') {
            throw new Error('Fullname is required');
        }
        await axios.post('http://localhost:3003/employees', {
            fullname: formData.get('fullname'),
            position: formData.get('position'),
            age: Number(formData.get('age'))
        })
        return {success: true, message: 'add success'}
    } catch (e) {
        return {success: false, message: e.message}
    }
}
