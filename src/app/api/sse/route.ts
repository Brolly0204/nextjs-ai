const clients = new Set<ReadableStreamDefaultController>();
export async function GET(request: Request) {
    let client: ReadableStreamDefaultController | null = null;
    const stream = new ReadableStream({
        start(controller) {
          client = controller;
           clients.add(controller);
           controller.enqueue(encode(`data: ${JSON.stringify({ type: 'connected' })}\n\n`));
        },
        cancel() {
            console.log('SSE stream cancelled');
            if (client) {
              clients.delete(client);
            }
        }
    });
    return new Response(stream, {
        headers: {
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache no-transform',
            'Connection': 'keep-alive',
        },
    });     
}

export async function POST(request: Request) {
    const { message } = await request.json();
    boradcastMessage({ type: 'message', context: message });
    return new Response(JSON.stringify({ message: 'Message sent' }), {
        status: 200,
    });
}


const encode = (str: string) => new TextEncoder().encode(str);

export function boradcastMessage(message: any) {
    const data = `data: ${JSON.stringify(message)}\n\n`;
  for (const client of clients) {
    try {
      client.enqueue(encode(data));
    } catch (error) {
      console.error('Error sending message to client:', error);
    }
  }   
}