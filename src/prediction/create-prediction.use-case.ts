import type { DrawCardsPayload, DrawCardsResult } from '../tarot/contracts/draw-cards.contract.js';
import { drawReading } from '../tarot/tarot-use-cases.js';
import type { InterpretationResult, ReadingInterpreterPort } from './reading-interpreter.port.js';

export interface PredictionResult {
  draw: DrawCardsResult;
  interpretation: InterpretationResult;
}

export const createPrediction = async (
  payload: DrawCardsPayload,
  interpreter: ReadingInterpreterPort,
): Promise<PredictionResult> => {
  const draw = drawReading(payload);
  const interpretation = await interpreter.interpret({
    question: payload.question,
    cards: draw.cards,
  });
  return { draw, interpretation };
};
