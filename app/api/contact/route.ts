import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

/**
 * Input sanitization helpers
 */
function sanitizeString(input: string): string {
  return (
    input
      // Remove any HTML tags
      .replace(/<[^>]*>/g, "")
      // Remove potential script injection patterns
      .replace(/javascript:/gi, "")
      .replace(/on\w+=/gi, "")
      // Normalize whitespace
      .replace(/\s+/g, " ")
      // Trim
      .trim()
  );
}

function sanitizeEmail(email: string): string {
  return email.toLowerCase().trim();
}

/**
 * Contact form validation schema
 */
const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be less than 100 characters")
    .transform(sanitizeString),
  email: z
    .string()
    .email("Invalid email address")
    .max(254, "Email must be less than 254 characters")
    .transform(sanitizeEmail),
  inquiryType: z.enum([
    "general",
    "booking",
    "collaboration",
    "teaching",
    "press",
    "other",
  ]),
  subject: z
    .string()
    .max(200, "Subject must be less than 200 characters")
    .transform(sanitizeString)
    .optional(),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(5000, "Message must be less than 5000 characters")
    .transform(sanitizeString),
  // Honeypot field - should always be empty (validated manually to return success silently)
  website: z.string().optional(),
});

/**
 * Rate limiting (simple in-memory implementation)
 * In production, use Redis or similar
 */
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT = 5; // requests
const RATE_WINDOW = 60 * 1000; // 1 minute

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_WINDOW });
    return true;
  }

  if (record.count >= RATE_LIMIT) {
    return false;
  }

  record.count++;
  return true;
}

/**
 * POST /api/contact
 * Handles contact form submissions
 */
export async function POST(request: NextRequest) {
  try {
    // Get client IP for rate limiting
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0] ||
      request.headers.get("x-real-ip") ||
      "unknown";

    // Check rate limit
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { success: false, error: "Too many requests. Please try again later." },
        { status: 429 },
      );
    }

    // Parse and validate body
    const body = await request.json();
    const result = contactSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Validation failed",
          details: result.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const { name, email, inquiryType, subject, message, website } = result.data;

    // Honeypot check - if website field is filled, it's likely a bot
    if (website) {
      // Silently accept but don't process
      return NextResponse.json({ success: true });
    }

    // Get Web3Forms key from environment (server-side only, never use NEXT_PUBLIC_ for secrets)
    const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY;

    if (!web3FormsKey) {
      console.error("Web3Forms access key not configured");
      return NextResponse.json(
        { success: false, error: "Contact form is not configured" },
        { status: 500 },
      );
    }

    // Submit to Web3Forms
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: web3FormsKey,
        name,
        email,
        inquiry_type: inquiryType,
        subject: subject || `${inquiryType} Inquiry from ${name}`,
        message,
        // Metadata
        from_name: "Creative Stack Contact Form",
        replyto: email,
      }),
    });

    const data = await response.json();

    if (data.success) {
      return NextResponse.json({ success: true });
    } else {
      console.error("Web3Forms error:", data);
      return NextResponse.json(
        { success: false, error: "Failed to send message" },
        { status: 500 },
      );
    }
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { success: false, error: "An unexpected error occurred" },
      { status: 500 },
    );
  }
}

/**
 * Handle unsupported methods
 */
export async function GET() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}
