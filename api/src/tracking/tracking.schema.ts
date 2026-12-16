import { z } from 'zod';

const Point = z.object({
  lat: z.number().min(-85).max(85),
  lng: z.number().min(-180).max(180),
  accuracy: z.number().min(0).max(100_000),
  /** km/h, when the phone knows it */
  speed: z.number().min(0).max(300).nullish(),
  /** milliseconds since 1970, on the phone's clock */
  at: z.number().int().positive(),
});

export const PositionBatchSchema = z.object({
  sentAt: z.number().int().positive(),
  points: z.array(Point).max(100),
});
export type PositionBatch = z.infer<typeof PositionBatchSchema>;

export const ConnectSchema = z.object({
  busId: z.string().min(1).max(191),
  label: z.string().trim().max(80).optional(),
});
export type Connect = z.infer<typeof ConnectSchema>;
