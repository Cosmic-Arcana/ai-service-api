import type {
  DrawCardsPayload,
  DrawCardsResult,
  DrawnCardView,
  ShuffleOption,
} from './contracts/draw-cards.contract.js';
import type { GetTarotCardPayload, GetTarotCardResult } from './contracts/tarot-card.contract.js';
import { drawCards, DrawnCard } from './draw-cards.js';
import { createDrawSeed, GOLDEN_SEED } from './draw-seed.js';
import { findTarotCard } from './tarot-deck.js';
import { TAROT_SPREADS, type SpreadId } from './tarot-spread.js';

const DEFAULT_SHUFFLE: ShuffleOption = 'fisher-yates';

const toView = ({ position, card, reversed }: DrawnCard): DrawnCardView => ({
  positionKey: position.key,
  positionLabel: position.label,
  cardId: card.id,
  cardName: card.name,
  reversed,
  keywords: card.keywords,
  meaning: reversed ? card.reversed : card.upright,
});

export const drawReading = (payload: DrawCardsPayload): DrawCardsResult => {
  // The payload parser has already rejected spreads outside TAROT_SPREADS; the contract types it as string.
  const spreadId = payload.spreadId as SpreadId;
  const shuffle = payload.shuffle ?? DEFAULT_SHUFFLE;
  const isGolden = shuffle === 'golden-seed';
  const seed = isGolden
    ? GOLDEN_SEED
    : createDrawSeed({
        userId: payload.userId,
        question: payload.question,
        spreadId,
        askedAt: new Date(payload.askedAt),
      });

  const drawn = drawCards(TAROT_SPREADS[spreadId], seed, isGolden ? 'fisher-yates' : shuffle);

  return { spreadId, shuffle, cards: drawn.map(toView) };
};

export const getTarotCard = ({ cardId }: GetTarotCardPayload): GetTarotCardResult => ({
  card: findTarotCard(cardId) ?? null,
});
