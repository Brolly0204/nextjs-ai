'use server'
import { Resend } from 'resend';
import { EmailTemplate } from '@/components/email-template';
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



const resend = new Resend(process.env.RESEND_API_KEY);

interface SendEmailParams {
  to: string[];
  subject: string;
  firstName: string;
    context: string;
}

export async function sendEmail({ to, subject, firstName, context }: SendEmailParams) {
  try {
    const { data, error } = await resend.emails.send({
      from: 'Acme <onboarding@resend.dev>',
      to,
      subject,
      react: EmailTemplate({ firstName, context }),
    });

    if (error) {
      throw new Error(error.message || 'Failed to send email');
    }

    return { success: true, data };
  } catch (error) {
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}