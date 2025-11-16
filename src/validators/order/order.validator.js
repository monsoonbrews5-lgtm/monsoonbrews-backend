import { z } from "zod";

export const orderCreateSchema = z.object({
  order_number: z.string().min(1),
  customer_id: z.string().uuid(),
  user_id: z.string().uuid(),
  shipping_address_id: z.string().uuid().optional(),
  items: z
    .array(
      z.object({
        product_variant_id: z.string().uuid(),
        qty: z.number().int().positive()
      })
    )
    .min(1)
});

export const orderStatusSchema = z.object({
  status: z.enum(["draft", "placed", "paid", "processing", "completed", "cancelled"])
});


