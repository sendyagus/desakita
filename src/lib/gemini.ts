import { api, type ChatTurn } from './api'

export type { ChatTurn }

export async function generateGeminiResponse(
  history: ChatTurn[],
  userMessage: string
): Promise<string> {
  const { reply } = await api.chat(userMessage, history)
  return reply
}
