export interface ClaudeConfig {
  apiKey: string;
  model: string;
  maxTokens: number;
  systemPromptPrefix: string;
  dailyRequestLimit: number;
  updatedAt?: string;
  updatedBy?: string;
}
