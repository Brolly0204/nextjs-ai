import { sendEmail } from "@/helpers/actions";

export async function POST(req: Request) {
    const { to, subject, firstName, context } = await req.json();   
    const { success, data, error } = await sendEmail({ to, subject, firstName, context });
    if (success) {
        return Response.json({ success, data, context });
    } else {
        return Response.json({ success, error }, { status: 400 });
    }
}