import type { TarotCard } from '../tarot-card.js';

export interface GetTarotCardPayload {
  cardId: string;
}

export interface GetTarotCardResult {
  card: TarotCard | null;
}
