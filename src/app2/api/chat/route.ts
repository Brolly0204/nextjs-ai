import { type NextRequest, NextResponse } from 'next/server'
import { streamText, convertToModelMessages } from 'ai'
import { createDeepSeek } from '@ai-sdk/deepseek'

const deepseek = createDeepSeek({ apiKey: process.env.DEEPSEEK_API_KEY })

export async function POST(request: NextRequest) {
    const { messages } = await request.json()
    console.log(messages)
    const result = streamText({
        model: deepseek('deepseek-chat'),
        messages: convertToModelMessages(messages),
        system: '你是一个高级程序员，请根据用户的问题给出回答', //系统提示词
    })
    return result.toUIMessageStreamResponse()
}