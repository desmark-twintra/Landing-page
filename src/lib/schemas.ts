import { z } from "zod";
import { products } from "@/content/products";
import { isCartable, MAX_KG, MIN_KG } from "./cart";

const PRODUCT_NAMES = products.map((p) => p.name) as [string, ...string[]];

export const BUYER_TYPES = [
  "Wholesaler / Distributor",
  "Retailer",
  "Food Processor / Manufacturer",
  "Hotel, Restaurant or Caterer",
  "Overseas Importer / Exporter",
  "Other",
] as const;

/** Optional free-text field that also accepts an empty string from the form. */
const optionalText = z.string().trim().max(160).optional().or(z.literal(""));

/** Digits, spaces and +()- — loose enough for international formats, still validated. */
const PHONE_PATTERN = /^[0-9()+\-\s]{7,20}$/;
const optionalPhone = z
  .string()
  .trim()
  .regex(PHONE_PATTERN, "Enter a valid phone number")
  .optional()
  .or(z.literal(""));

/** A positive number, up to 2 decimal places — matches the field's `inputMode="numeric"`. */
const QUANTITY_PATTERN = /^\d{1,7}(\.\d{1,2})?$/;
const optionalQuantity = z
  .string()
  .trim()
  .regex(QUANTITY_PATTERN, "Enter a number, e.g. 500")
  .optional()
  .or(z.literal(""));

const MESSAGE_MAX = "Please keep this under 2000 characters";

/**
 * Single source of truth for the enquiry payload. Shared by the contact form,
 * the quote drawer, the cart page and the API route.
 *
 * This is the general enquiry, sent with an empty cart: with no products listed,
 * the message is all there is to go on, so it is required.
 */
export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name")
    .max(80, "That name looks too long"),
  company: optionalText,
  email: z.email("Enter a valid email address"),
  phone: optionalPhone,
  buyerType: z.enum(BUYER_TYPES, "Select the option that fits you best"),
  product: z.enum(PRODUCT_NAMES).optional().or(z.literal("")),
  quantity: optionalQuantity,
  deliveryLocation: optionalText,
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more — at least 10 characters")
    .max(2000, MESSAGE_MAX),
  /** Honeypot: real users never fill this. Any value must pass validation, so
      the API route can accept it silently instead of tipping off the bot. */
  website: z.string().optional(),
});

/** The same form with a cart behind it: the products speak for themselves. */
export const cartEnquiryFormSchema = enquirySchema.extend({
  message: z.string().trim().max(2000, MESSAGE_MAX),
});

/** What the API accepts when a cart is attached. */
export const cartEnquirySchema = cartEnquiryFormSchema.extend({
  items: z
    .array(
      z.object({
        slug: z.string().refine(isCartable, "Unknown product"),
        quantity: z.number().int().min(MIN_KG).max(MAX_KG),
      }),
    )
    .min(1)
    .max(products.length),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const enquiryDefaults: EnquiryInput = {
  name: "",
  company: "",
  email: "",
  phone: "",
  buyerType: "Wholesaler / Distributor",
  product: "",
  quantity: "",
  deliveryLocation: "",
  message: "",
  website: "",
};
