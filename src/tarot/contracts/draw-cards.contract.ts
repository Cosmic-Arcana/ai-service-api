import {
  TAROT_SHUFFLE_OPTIONS,
  type DrawTarotCardsRequestV1,
  type DrawTarotCardsResponseV1,
  type DrawnTarotCardV1,
  type TarotShuffleOptionV1,
} from '@cosmic-arcana/contracts';

export const SHUFFLE_OPTIONS = [...TAROT_SHUFFLE_OPTIONS];
export type ShuffleOption = TarotShuffleOptionV1;
export type DrawCardsPayload = DrawTarotCardsRequestV1;
export type DrawnCardView = DrawnTarotCardV1;
export type DrawCardsResult = DrawTarotCardsResponseV1;
