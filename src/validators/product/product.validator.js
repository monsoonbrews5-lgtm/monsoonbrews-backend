import { z } from "zod";

export const productCreateSchema = z.object({
  sku: z.string().min(1),
  title: z.string().min(1),
  slug: z.string().min(1),
  short_description: z.string().optional(),
  long_description: z.string().optional(),
  product_type: z.enum(["coffee", "pod", "equipment", "service"]),
  category_id: z.string().uuid().optional(),
  is_active: z.boolean().optional()
});

export const productUpdateSchema = productCreateSchema.partial();

export const categoryCreateSchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1),
  parent_id: z.string().uuid().nullable().optional()
});

export const categoryUpdateSchema = categoryCreateSchema.partial();

export const inventoryUpsertSchema = z.object({
  product_variant_id: z.string().uuid(),
  location: z.string().min(1),
  quantity_available: z.number().int().nonnegative().optional(),
  quantity_reserved: z.number().int().nonnegative().optional(),
  reorder_threshold: z.number().int().nonnegative().optional()
});

export const inventoryAdjustSchema = z.object({
  deltaQty: z.number().int()
});


