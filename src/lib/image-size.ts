import { readFileSync } from 'node:fs';
import path from 'node:path';

/** Width and height of a file in public/. Used for social cards at build time. */
export function readPublicImageSize(
  src: string
): { width: number; height: number } | null {
  if (!src.startsWith('/') || src.includes('..')) return null;
  const file = path.join(process.cwd(), 'public', src);
  let data: Buffer;
  try {
    data = readFileSync(file);
  } catch {
    return null;
  }
  return pngSize(data) ?? webpSize(data);
}

function pngSize(data: Buffer): { width: number; height: number } | null {
  if (data.length < 24 || data.toString('ascii', 1, 4) !== 'PNG') return null;
  return { width: data.readUInt32BE(16), height: data.readUInt32BE(20) };
}

function webpSize(data: Buffer): { width: number; height: number } | null {
  if (data.length < 30 || data.toString('ascii', 0, 4) !== 'RIFF') return null;
  if (data.toString('ascii', 8, 12) !== 'WEBP') return null;
  const format = data.toString('ascii', 12, 16);
  if (format === 'VP8X' && data.length >= 30) {
    return {
      width: 1 + data.readUIntLE(24, 3),
      height: 1 + data.readUIntLE(27, 3),
    };
  }
  if (format === 'VP8 ' && data.length >= 30) {
    return {
      width: data.readUInt16LE(26) & 0x3fff,
      height: data.readUInt16LE(28) & 0x3fff,
    };
  }
  if (format === 'VP8L' && data.length >= 25) {
    const b0 = data[21];
    const b1 = data[22];
    const b2 = data[23];
    const b3 = data[24];
    return {
      width: 1 + (((b1 & 0x3f) << 8) | b0),
      height: 1 + (((b3 & 0x0f) << 10) | (b2 << 2) | ((b1 & 0xc0) >> 6)),
    };
  }
  return null;
}
