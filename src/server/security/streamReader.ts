/**
 * @file streamReader.ts
 * @description Safe streaming response reader enforcing byte limits to protect against memory exhaustion.
 */

import { FetchAllowlistError } from './fetchAllowlistTypes';

function checkContentLengthHeader(response: Response, maxBytes: number): void {
  const lengthHeader = response.headers.get('content-length');
  if (!lengthHeader) {
    return;
  }
  const parsed = Number.parseInt(lengthHeader, 10);
  if (!Number.isNaN(parsed) && parsed > maxBytes) {
    throw new FetchAllowlistError(
      `Response content-length ${String(parsed)} exceeds ${String(maxBytes)} byte cap.`,
      'RESPONSE_TOO_LARGE',
      response.status,
    );
  }
}

async function collectStreamChunks(
  reader: ReadableStreamDefaultReader<Uint8Array>,
  maxBytes: number,
  status: number,
): Promise<{ chunks: Uint8Array[]; totalBytes: number }> {
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    for (;;) {
      const result = await reader.read();
      if (result.done) {
        break;
      }
      totalBytes += result.value.byteLength;
      if (totalBytes > maxBytes) {
        await reader.cancel();
        throw new FetchAllowlistError(
          `Response body size exceeds ${String(maxBytes)} byte cap.`,
          'RESPONSE_TOO_LARGE',
          status,
        );
      }
      chunks.push(result.value);
    }
  } finally {
    reader.releaseLock();
  }

  return { chunks, totalBytes };
}

/**
 * Reads a response body safely with a strict running byte counter.
 *
 * @param response - Response object to read.
 * @param maxBytes - Maximum byte limit.
 * @returns Decoded UTF-8 string.
 */
export async function readResponseBodyWithLimit(
  response: Response,
  maxBytes: number,
): Promise<string> {
  checkContentLengthHeader(response, maxBytes);

  if (!response.body) {
    const text = await response.text();
    const byteLength = new TextEncoder().encode(text).length;
    if (byteLength > maxBytes) {
      throw new FetchAllowlistError(
        `Response body size ${String(byteLength)} exceeds ${String(maxBytes)} byte cap.`,
        'RESPONSE_TOO_LARGE',
        response.status,
      );
    }
    return text;
  }

  const reader = response.body.getReader();
  const { chunks, totalBytes } = await collectStreamChunks(reader, maxBytes, response.status);
  const buffer = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    buffer.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(buffer);
}
