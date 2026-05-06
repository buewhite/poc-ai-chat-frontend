export type ChatRole = 'user' | 'assistant';

export interface ChatMessage {
  id?: string;
  role: ChatRole;
  content: string;
  createdAt?: string;
}

export interface Chat {
  id: string;
  userId: string;
  personaId: string;
  title: string;
  createdAt: string;
  updatedAt: string;
}

export interface SendMessageResponse {
  message: ChatMessage;
  remainingQuota: number;
}
