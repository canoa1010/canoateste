import { z } from 'zod';

export const addToCartSchema = z.object({
  variantId: z.string().min(1),
  quantity: z.number().int().min(1).max(99)
});

export const checkoutSchema = z.object({
  addressId: z.string().min(1),
  shippingMethod: z.string().min(1),
  paymentMethod: z.enum(['CARD', 'PIX', 'BOLETO']),
  couponCode: z.string().optional()
});

export const reviewSchema = z.object({
  productId: z.string().min(1),
  rating: z.number().int().min(1).max(5),
  comment: z.string().max(1000).optional()
});
