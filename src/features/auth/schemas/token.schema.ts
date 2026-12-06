import { z } from "zod";

// The refresh token lives in an HttpOnly cookie and must never appear in a
// response body.
export const TokenSchema = z.object({
  accessToken: z.string(),
});

export type TokenSchemaType = z.infer<typeof TokenSchema>;
