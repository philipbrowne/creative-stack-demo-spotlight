import { z } from "zod";

/**
 * Contact Form Validation Schema
 *
 * @description
 * A Zod schema for validating contact form submissions. Provides comprehensive
 * validation with user-friendly error messages for each field. This schema
 * handles both client-side validation (React Hook Form) and server-side
 * validation (API routes).
 *
 * Features:
 * - Name validation with length limits
 * - Email format validation and normalization
 * - Enum-based inquiry type selection
 * - Optional subject with length limits
 * - Message body with reasonable limits
 * - Honeypot field for basic bot detection
 *
 * @example
 * ```ts
 * // Client-side with React Hook Form
 * import { useForm } from 'react-hook-form';
 * import { zodResolver } from '@hookform/resolvers/zod';
 *
 * const form = useForm<ContactFormData>({
 *   resolver: zodResolver(contactFormSchema),
 *   defaultValues: { inquiryType: 'general' }
 * });
 *
 * // Server-side validation
 * export async function POST(request: Request) {
 *   const body = await request.json();
 *   const result = contactFormSchema.safeParse(body);
 *
 *   if (!result.success) {
 *     return Response.json({ errors: result.error.flatten() }, { status: 400 });
 *   }
 *
 *   // Process validated data
 *   await sendEmail(result.data);
 * }
 * ```
 *
 * @see {@link ContactFormData} - TypeScript type inferred from this schema
 * @see {@link inquiryTypeOptions} - Display labels for inquiry types
 */
export const contactFormSchema = z.object({
  /**
   * User's full name
   * @minimum 2 characters
   * @maximum 100 characters
   */
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be less than 100 characters")
    .trim(),
  /**
   * User's email address (normalized to lowercase)
   * @format email
   * @maximum 254 characters (RFC 5321)
   */
  email: z
    .string()
    .email("Please enter a valid email address")
    .max(254, "Email must be less than 254 characters")
    .trim()
    .toLowerCase(),
  /**
   * Type of inquiry for routing purposes
   */
  inquiryType: z.enum(
    ["general", "booking", "collaboration", "teaching", "press", "other"],
    { message: "Please select an inquiry type" },
  ),
  /**
   * Optional subject line for the inquiry
   * @minimum 5 characters
   * @maximum 200 characters
   */
  subject: z
    .string()
    .min(5, "Subject must be at least 5 characters")
    .max(200, "Subject must be less than 200 characters")
    .trim()
    .optional(),
  /**
   * Main message body
   * @minimum 10 characters
   * @maximum 5000 characters
   */
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(5000, "Message must be less than 5000 characters")
    .trim(),
  /**
   * Honeypot field for spam detection - should always be empty.
   * Bots typically fill all fields, so a non-empty value indicates spam.
   * @private
   */
  website: z.string().max(0, "Bot detected").optional(),
});

/**
 * TypeScript type for validated contact form data.
 *
 * @description
 * Inferred type from the contactFormSchema. Use this type for form state,
 * API request/response typing, and any function that handles contact form data.
 *
 * @example
 * ```ts
 * // Type-safe form handler
 * async function handleSubmit(data: ContactFormData) {
 *   await fetch('/api/contact', {
 *     method: 'POST',
 *     body: JSON.stringify(data)
 *   });
 * }
 *
 * // Type-safe state
 * const [formData, setFormData] = useState<ContactFormData | null>(null);
 * ```
 */
export type ContactFormData = z.infer<typeof contactFormSchema>;

/**
 * Inquiry type options for the contact form dropdown.
 *
 * @description
 * An array of value/label pairs for populating the inquiry type select field.
 * The values match the enum defined in contactFormSchema. The labels are
 * user-friendly display strings.
 *
 * Marked as `const` to preserve literal types for TypeScript inference.
 *
 * @example
 * ```tsx
 * // Populate a select dropdown
 * <select {...register('inquiryType')}>
 *   <option value="">Select an option...</option>
 *   {inquiryTypeOptions.map(option => (
 *     <option key={option.value} value={option.value}>
 *       {option.label}
 *     </option>
 *   ))}
 * </select>
 *
 * // With a UI library
 * <Select
 *   options={inquiryTypeOptions}
 *   getOptionLabel={o => o.label}
 *   getOptionValue={o => o.value}
 * />
 * ```
 */
export const inquiryTypeOptions = [
  { value: "general", label: "General Inquiry" },
  { value: "booking", label: "Booking / Hire" },
  { value: "collaboration", label: "Collaboration" },
  { value: "teaching", label: "Lessons / Teaching" },
  { value: "press", label: "Press / Media" },
  { value: "other", label: "Other" },
] as const;

/**
 * Get display label for inquiry type.
 *
 * @description
 * Converts an inquiry type value (stored in database/form) to its
 * human-readable label. Useful for displaying submitted form data,
 * admin panels, or email notifications.
 *
 * If the value is not found in the options, returns the original value
 * as a fallback to prevent display errors.
 *
 * @param value - The inquiry type value (e.g., "general", "booking")
 * @returns The human-readable label (e.g., "General Inquiry", "Booking / Hire"),
 *          or the original value if no matching option is found
 *
 * @example
 * ```ts
 * // Get display label
 * getInquiryTypeLabel("general")      // => "General Inquiry"
 * getInquiryTypeLabel("booking")      // => "Booking / Hire"
 * getInquiryTypeLabel("collaboration") // => "Collaboration"
 *
 * // Unknown value fallback
 * getInquiryTypeLabel("unknown")      // => "unknown"
 *
 * // Display in admin panel
 * <td>Type: {getInquiryTypeLabel(submission.inquiryType)}</td>
 *
 * // Email notification
 * const emailSubject = `New ${getInquiryTypeLabel(data.inquiryType)} from ${data.name}`;
 * ```
 */
export function getInquiryTypeLabel(value: string): string {
  const option = inquiryTypeOptions.find((opt) => opt.value === value);
  return option?.label || value;
}
