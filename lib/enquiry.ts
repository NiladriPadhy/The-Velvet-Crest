import { siteConfig } from '@/data/site';
import type { EnquirySubmission } from '@/lib/types';

export type EnquiryResult = { ok: true } | { ok: false; error: string };

const GENERIC_ERROR =
  'We could not send your enquiry just now. Please try again, or call us directly.';

/**
 * Submit an enquiry to the Google Apps Script Web App.
 *
 * Transport strategy (see contracts/enquiry-endpoint.md):
 *  1. POST as a CORS "simple request" (no custom Content-Type → no preflight)
 *     and read the JSON response to surface a real success/error state.
 *  2. If the response cannot be read (opaque/blocked), fall back to a `no-cors`
 *     POST and treat a resolved fetch as optimistic success.
 *
 * The endpoint URL is public by design; no secrets are sent.
 */
export async function submitEnquiry(payload: EnquirySubmission): Promise<EnquiryResult> {
  const endpoint = siteConfig.enquiryEndpoint;

  if (!endpoint || endpoint.includes('REPLACE_WITH_DEPLOYMENT_ID')) {
    return {
      ok: false,
      error:
        'The enquiry service is not configured yet. Please call us directly and we will assist you.',
    };
  }

  const body = JSON.stringify(payload);

  // Attempt 1: readable response.
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      // Intentionally NO custom Content-Type → stays a simple request.
      body,
    });
    if (res.ok) {
      try {
        const data = (await res.json()) as { ok?: boolean; error?: string };
        if (data?.ok === true) return { ok: true };
        // Server reported a failure. Do NOT surface raw backend error strings to
        // end users (e.g. spreadsheet/config errors) — show a friendly message
        // and let the visitor retry or call us.
        if (data?.ok === false) {
          return { ok: false, error: GENERIC_ERROR };
        }
      } catch {
        // Response not readable as JSON — fall through to optimistic success.
        return { ok: true };
      }
    }
  } catch {
    // Network/opaque failure — try the no-cors fallback below.
  }

  // Attempt 2: no-cors fallback (opaque response; cannot read body).
  try {
    await fetch(endpoint, { method: 'POST', mode: 'no-cors', body });
    return { ok: true };
  } catch {
    return { ok: false, error: GENERIC_ERROR };
  }
}
