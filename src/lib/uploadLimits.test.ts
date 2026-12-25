import { describe, expect, it } from 'vitest';
import { MAX_EXTRACTED_UPLOAD_BYTES, MAX_UPLOAD_BYTES, exceededUploadLimit } from './uploadLimits';

/** A File that reports `size` bytes (none allocated). */
function fileOf(name: string, type: string, size: number): File {
  const file = new File(['x'], name, { type });
  Object.defineProperty(file, 'size', { value: size });
  return file;
}

describe('exceededUploadLimit', () => {
  it('states the limits the API enforces', () => {
    expect(MAX_EXTRACTED_UPLOAD_BYTES).toBe(51_000_000);
    expect(MAX_UPLOAD_BYTES).toBe(104_857_600);
  });

  it.each([
    ['a PDF', 'a.pdf', 'application/pdf'],
    ['plain text', 'a.txt', 'text/plain'],
    ['a type with parameters', 'a.csv', 'text/csv; charset=utf-8'],
    ['a Word document', 'a.docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
    ['no type and a document extension', 'a.pdf', ''],
    ['no type and an unknown extension', 'a.xyz', ''],
    ['no type and no extension', 'README', ''],
    ['a generic binary type', 'a.bin', 'application/octet-stream'],
  ])('%s: accepted at 51,000,000 bytes, refused one byte over', (_label, name, type) => {
    expect(exceededUploadLimit(fileOf(name, type, 51_000_000))).toBeNull();
    expect(exceededUploadLimit(fileOf(name, type, 51_000_001))).toBe('document');
  });

  it.each([
    ['an image', 'a.png', 'image/png'],
    ['audio', 'a.mp3', 'audio/mpeg'],
    ['a video', 'a.mp4', 'video/mp4'],
    ['an archive', 'a.zip', 'application/zip'],
    ['no type and a video extension', 'A.MP4', ''],
    ['a generic binary type and an archive extension', 'a.zip', 'application/octet-stream'],
    ['a text type with no text extracted', 'a.texi', 'text/x-texinfo'],
    ['a type the list does not know (left to the API)', 'a.foo', 'application/x-foo'],
  ])('%s: accepted at 100 MiB, refused one byte over', (_label, name, type) => {
    expect(exceededUploadLimit(fileOf(name, type, 51_000_001))).toBeNull();
    expect(exceededUploadLimit(fileOf(name, type, MAX_UPLOAD_BYTES))).toBeNull();
    expect(exceededUploadLimit(fileOf(name, type, MAX_UPLOAD_BYTES + 1))).toBe('any');
  });

  it('a document over 100 MiB is reported against the limit for any file', () => {
    expect(exceededUploadLimit(fileOf('a.pdf', 'application/pdf', MAX_UPLOAD_BYTES + 1))).toBe('any');
  });
});
