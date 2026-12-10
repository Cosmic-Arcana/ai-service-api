export interface MessageMeta {
  idempotencyKey?: string;
  issuedAt?: string;
  origin?: string;
  authorization?: string;
}

/**
 * Every TCP message is wrapped in this envelope. The transport has no header concept, so the
 * bearer token travels in the metadata; the correlation id travels in the Nest packet metadata.
 */
export interface MessageEnvelope<TData = unknown> {
  meta?: MessageMeta;
  data: TData;
}

export const isMessageEnvelope = (value: unknown): value is MessageEnvelope =>
  typeof value === 'object' && value !== null && 'data' in value;
