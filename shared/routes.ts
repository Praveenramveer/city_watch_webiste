import { z } from 'zod';
import { insertCitizenSchema, insertAlertSchema, adminLoginSchema, citizens, alerts } from './schema';

export { insertCitizenSchema, insertAlertSchema, adminLoginSchema, citizens, alerts };

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  unauthorized: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  citizens: {
    register: {
      method: 'POST' as const,
      path: '/api/register',
      input: insertCitizenSchema,
      responses: {
        201: z.object({ message: z.string(), id: z.number() }),
        400: errorSchemas.validation,
      },
    },
  },
  admin: {
    login: {
      method: 'POST' as const,
      path: '/api/admin/login',
      input: adminLoginSchema,
      responses: {
        200: z.object({ success: z.boolean() }),
        401: errorSchemas.unauthorized,
      },
    },
  },
  alerts: {
    create: {
      method: 'POST' as const,
      path: '/api/alerts',
      // Note: Actual input is FormData (multipart/form-data), but we document the fields here
      input: z.any(), 
      responses: {
        201: z.object({ 
          message: z.string(), 
          alert: z.custom<typeof alerts.$inferSelect>(),
          notifiedCount: z.number() 
        }),
        400: errorSchemas.validation,
        401: errorSchemas.unauthorized,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
