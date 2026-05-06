import {
  AfterViewChecked,
  Component,
  ElementRef,
  Input,
  ViewChild,
  inject,
  signal
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ChatService } from '../../../core/services/chat.service';
import { PersonaService } from '../../../core/services/persona.service';
import { AuthService } from '../../../core/services/auth.service';
import { ChatMessage } from '../../../core/models/message.model';
import { Persona } from '../../../core/models/persona.model';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss'
})
export class ChatComponent implements AfterViewChecked {
  private readonly chatService = inject(ChatService);
  private readonly personaService = inject(PersonaService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);

  @Input() personaId = '';
  @ViewChild('messageContainer') private messageContainer?: ElementRef<HTMLDivElement>;

  readonly persona = signal<Persona | null>(null);
  readonly chatId = signal<string>('');
  readonly messages = signal<ChatMessage[]>([]);
  readonly loading = signal(true);
  readonly sending = signal(false);
  readonly draft = signal('');
  readonly errorMessage = signal<string | null>(null);
  readonly remainingQuota = signal<number | null>(null);

  private shouldScrollToBottom = true;

  constructor() {
    this.route.queryParams.subscribe((q) => {
      const cid = q['c'] as string | undefined;
      this.bootstrap(cid);
    });
  }

  ngAfterViewChecked(): void {
    if (this.shouldScrollToBottom && this.messageContainer) {
      const el = this.messageContainer.nativeElement;
      el.scrollTop = el.scrollHeight;
      this.shouldScrollToBottom = false;
    }
  }

  private async bootstrap(existingChatId?: string): Promise<void> {
    if (!this.personaId) return;

    // โหลด persona info
    this.personaService.listAvailablePersonas().subscribe((all) => {
      this.persona.set(all.find((p) => p.id === this.personaId) ?? null);
    });

    // โหลด usage
    this.chatService.getTodayUsage().subscribe({
      next: (u) => this.remainingQuota.set(Math.max(0, u.limit - u.used)),
      error: () => {}
    });

    if (existingChatId) {
      this.chatId.set(existingChatId);
      this.loadHistory(existingChatId);
    } else {
      // create chat
      this.chatService.createChat(this.personaId).subscribe({
        next: (chat) => {
          this.chatId.set(chat.id);
          this.loading.set(false);
        },
        error: (err) => {
          this.errorMessage.set(err?.error?.error ?? 'ไม่สามารถเริ่มแชทได้');
          this.loading.set(false);
        }
      });
    }
  }

  private loadHistory(chatId: string): void {
    this.chatService.getMessages(chatId).subscribe({
      next: (list) => {
        this.messages.set(list);
        this.loading.set(false);
        this.shouldScrollToBottom = true;
      },
      error: () => this.loading.set(false)
    });
  }

  send(): void {
    const text = this.draft().trim();
    if (!text || !this.chatId() || this.sending()) return;

    if ((this.remainingQuota() ?? 1) <= 0) {
      this.errorMessage.set('คุณใช้สิทธิ์การแชทครบแล้วสำหรับวันนี้ (200 ครั้ง)');
      return;
    }

    // optimistic
    this.messages.update((m) => [
      ...m,
      { role: 'user', content: text, createdAt: new Date().toISOString() }
    ]);
    this.draft.set('');
    this.sending.set(true);
    this.errorMessage.set(null);
    this.shouldScrollToBottom = true;

    this.chatService.sendMessage(this.chatId(), text).subscribe({
      next: (resp) => {
        this.messages.update((m) => [...m, resp.message]);
        this.remainingQuota.set(resp.remainingQuota);
        this.sending.set(false);
        this.shouldScrollToBottom = true;
      },
      error: (err) => {
        if (err?.status === 429) {
          this.errorMessage.set('เกินโควต้า 200 request/วัน');
          this.remainingQuota.set(0);
        } else {
          this.errorMessage.set(err?.error?.error ?? 'ส่งข้อความไม่สำเร็จ');
        }
        this.sending.set(false);
      }
    });
  }

  back(): void {
    this.router.navigate(['/personas']);
  }

  onKeydown(e: KeyboardEvent): void {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      this.send();
    }
  }
}
