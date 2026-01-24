import { z } from 'zod';
export declare const HealthQuerySchema: z.ZodObject<{
    appMeta: z.ZodPipe<z.ZodOptional<z.ZodCoercedString<unknown>>, z.ZodTransform<boolean, string | undefined>>;
    uptime: z.ZodPipe<z.ZodOptional<z.ZodCoercedString<unknown>>, z.ZodTransform<boolean, string | undefined>>;
}, z.core.$strip>;
export type HealthQuery = z.infer<typeof HealthQuerySchema>;
export declare const HealthResponseSchema: z.ZodObject<{
    status: z.ZodLiteral<"OK">;
    appMeta: z.ZodOptional<z.ZodString>;
    uptime: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
export type HealthResponse = z.infer<typeof HealthResponseSchema>;
