import { api, type ChatTurn } from './api'

export type { ChatTurn }

export interface ChatResponse {
  reply: string
  recommendations?: { id: number; name: string }[]
}

export async function generateGeminiResponse(
  history: ChatTurn[],
  userMessage: string
): Promise<ChatResponse> {
  const data = await api.chat(userMessage, history)
  return {
    reply: data.reply,
    recommendations: data.recommendations,
  }
}
