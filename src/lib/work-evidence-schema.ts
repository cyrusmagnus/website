import { z } from "astro/zod";

export const workClaimStatusSchema = z.enum([
  "audit-finding",
  "recommendation",
  "prepared",
  "test-verified",
  "production-verified",
  "measured-seo-result",
]);

export const workClaimSchema = z
  .object({
    status: workClaimStatusSchema,
    statement: z.string().trim().min(1),
    metric: z.string().trim().min(1).optional(),
    period: z.string().trim().min(1).optional(),
    sourceId: z
      .string()
      .regex(/^[A-Za-z0-9][A-Za-z0-9._:-]*$/)
      .optional(),
  })
  .superRefine((claim, context) => {
    if (claim.status !== "measured-seo-result") return;
    for (const field of ["metric", "period", "sourceId"] as const) {
      if (!claim[field]) {
        context.addIssue({
          code: "custom",
          message: `Measured SEO results require ${field}`,
          path: [field],
        });
      }
    }
  });

export const workEvidenceTableSchema = z
  .object({
    caption: z.string().trim().min(1),
    period: z.string().trim().min(1),
    unit: z.string().trim().min(1),
    metric: z.string().trim().min(1).optional(),
    sourceId: z
      .string()
      .regex(/^[A-Za-z0-9][A-Za-z0-9._:-]*$/)
      .optional(),
    status: workClaimStatusSchema,
    headers: z.array(z.string().trim().min(1)).min(2),
    rows: z
      .array(
        z.object({
          label: z.string().trim().min(1),
          values: z.array(z.string().trim().min(1)).min(1),
        }),
      )
      .min(1),
  })
  .superRefine((table, context) => {
    if (table.status === "measured-seo-result") {
      for (const field of ["metric", "sourceId"] as const) {
        if (!table[field]) {
          context.addIssue({
            code: "custom",
            message: `Measured SEO tables require ${field}`,
            path: [field],
          });
        }
      }
    }

    table.rows.forEach((row, index) => {
      if (row.values.length !== table.headers.length - 1) {
        context.addIssue({
          code: "custom",
          message: "Each evidence row must match the table columns",
          path: ["rows", index, "values"],
        });
      }
    });
  });
