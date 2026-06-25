import { z } from 'zod';

const phoneRegex = /^[+]?[0-9 ()-]{7,20}$/;

/**
 * Enquiry validation schema. Phone is the only mandatory field (per the
 * constitution / spec). Cross-field rule: checkOut must be on/after checkIn when
 * both are present. The honeypot `company` must remain empty.
 */
export const enquirySchema = z
  .object({
    name: z.string().trim().max(120).optional().or(z.literal('')),
    phone: z
      .string()
      .trim()
      .min(1, 'Phone number is required.')
      .regex(phoneRegex, 'Enter a valid phone number.')
      .refine((v) => v.replace(/\D/g, '').length >= 7, 'Enter a valid phone number.'),
    email: z
      .string()
      .trim()
      .email('Enter a valid email address.')
      .max(254)
      .optional()
      .or(z.literal('')),
    roomType: z.string().max(60).optional().or(z.literal('')),
    preferredBranch: z.string().max(120).optional().or(z.literal('')),
    checkIn: z.string().optional().or(z.literal('')),
    checkOut: z.string().optional().or(z.literal('')),
    guests: z
      .union([z.coerce.number().int().min(1).max(20), z.literal('')])
      .optional(),
    message: z.string().trim().max(2000).optional().or(z.literal('')),
    sourcePage: z.string().max(200).optional(),
    // Honeypot: must be empty.
    company: z.string().max(0, 'Unexpected value.').optional().or(z.literal('')),
    _renderedAt: z.number().optional(),
  })
  .refine(
    (data) => {
      if (data.checkIn && data.checkOut) {
        return new Date(data.checkOut) >= new Date(data.checkIn);
      }
      return true;
    },
    { message: 'Check-out must be on or after check-in.', path: ['checkOut'] },
  );

export type EnquiryInput = z.infer<typeof enquirySchema>;
