import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Chat, ChatMessage, SendMessageResponse } from '../models/message.model';

@Injectable({ providedIn: 'root' })
export class ChatService {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiBaseUrl;

  createChat(personaId: string): Observable<Chat> {
    return this.http.post<Chat>(`${this.base}/chats`, { personaId });
  }

  listChats(): Observable<Chat[]> {
    return this.http.get<Chat[]>(`${this.base}/chats`);
  }

  getMessages(chatId: string): Observable<ChatMessage[]> {
    return this.http.get<ChatMessage[]>(`${this.base}/chats/${chatId}/messages`);
  }

  sendMessage(chatId: string, content: string): Observable<SendMessageResponse> {
    return this.http.post<SendMessageResponse>(
      `${this.base}/chats/${chatId}/messages`,
      { content }
    );
  }

  getTodayUsage(): Observable<{ used: number; limit: number }> {
    return this.http.get<{ used: number; limit: number }>(`${this.base}/usage/today`);
  }
}
