/**
 * @file requestBody.ts
 * @description Safe request body parser enforcing a 16 KB payload cap via Content-Length and a bounded stream reader.
 */

import { NextResponse } from 'next/server';

/** Maximum permissible request body size for POST routes: 16 KB. */
export const MAX_REQUEST_BODY_BYTES = 16_384;

const HTTP_PAYLOAD_TOO_LARGE = 413;
const HTTP_BAD_REQUEST = 400;

export type BoundedBodyResult<T = unknown> =
  | { readonly success: true; readonly data: T }
  | { readonly success: false; readonly response: NextResponse };

function checkContentLengthHeader(request: Request, maxBytes: number): NextResponse | null {
  const lengthHeader = request.headers.get('content-length');
  if (!lengthHeader) {
    return null;
  }
  const parsed = Number.parseInt(lengthHeader, 10);
  if (!Number.isNaN(parsed) && parsed > maxBytes) {
    return NextResponse.json(
      { error: 'Payload Too Large: request body exceeds 16 KB limit.' },
      { status: HTTP_PAYLOAD_TOO_LARGE },
    );
  }
  return null;
}

async function readStreamBounded(
  reader: ReadableStreamDefaultReader<Uint8Array>,
  maxBytes: number,
): Promise<{ buffer?: Uint8Array; errorResponse?: NextResponse }> {
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    for (;;) {
      const result = await reader.read();
      if (result.done) break;
      totalBytes += result.value.byteLength;
      if (totalBytes > maxBytes) {
        await reader.cancel();
        return {
          errorResponse: NextResponse.json(
            { error: 'Payload Too Large: request body exceeds 16 KB limit.' },
            { status: HTTP_PAYLOAD_TOO_LARGE },
          ),
        };
      }
      chunks.push(result.value);
    }
  } finally {
    reader.releaseLock();
  }

  const concatenated = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    concatenated.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return { buffer: concatenated };
}

/**
 * Safely parses a JSON request body with a strict 16 KB cap.
 *
 * @param request - Incoming web request.
 * @param maxBytes - Maximum byte limit (defaults to 16 KB).
 * @returns Parsed JSON body data or an immediate error response (413 or 400).
 */
export async function parseBoundedJsonBody<T = unknown>(
  request: Request,
  maxBytes = MAX_REQUEST_BODY_BYTES,
): Promise<BoundedBodyResult<T>> {
  const headerCheck = checkContentLengthHeader(request, maxBytes);
  if (headerCheck) {
    return { success: false, response: headerCheck };
  }

  if (!request.body) {
    return {
      success: false,
      response: NextResponse.json(
        { error: 'Malformed JSON payload in request body.' },
        { status: HTTP_BAD_REQUEST },
      ),
    };
  }

  const { buffer, errorResponse } = await readStreamBounded(request.body.getReader(), maxBytes);
  if (errorResponse) {
    return { success: false, response: errorResponse };
  }

  try {
    const text = new TextDecoder().decode(buffer);
    const data = JSON.parse(text) as T;
    return { success: true, data };
  } catch {
    return {
      success: false,
      response: NextResponse.json(
        { error: 'Malformed JSON payload in request body.' },
        { status: HTTP_BAD_REQUEST },
      ),
    };
  }
}
