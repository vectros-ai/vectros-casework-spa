// ---------------------------------------------------------------------------
// Shared upload limits — the client-side file-size guard for case-document
// upload.
//
// The API refuses a file over these limits. Checking here first gives the user
// the reason before any request is made.
// ---------------------------------------------------------------------------

/** The most bytes any file can have (100 MiB). */
export const MAX_UPLOAD_BYTES = 100 * 1024 * 1024;

/**
 * The most bytes a file can have when its text could be extracted: a document
 * format, or a file whose type is not recognized. Images, audio, video and
 * archives of a recognized type keep the higher limit.
 */
export const MAX_EXTRACTED_UPLOAD_BYTES = 51_000_000;

/** Document formats, besides `text/*`, that the API extracts text from. */
const DOCUMENT_TYPES: ReadonlySet<string> = new Set([
  'application/epub+zip',
  'application/json',
  'application/msword',
  'application/pdf',
  'application/rtf',
  'application/vnd.ms-excel',
  'application/vnd.ms-outlook',
  'application/vnd.ms-powerpoint',
  'application/vnd.oasis.opendocument.presentation',
  'application/vnd.oasis.opendocument.spreadsheet',
  'application/vnd.oasis.opendocument.text',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/xml',
  'application/yaml',
  'message/rfc822',
]);

/** The `text/*` types the API does not extract text from. */
const NEVER_EXTRACTED_TEXT_TYPES: ReadonlySet<string> = new Set(['text/x-texinfo', 'text/xml-external-parsed-entity']);

/**
 * The extensions the API reads as an image, audio, video or archive type when a
 * file comes without a type. Any other extension means a document or unknown.
 */
const NEVER_EXTRACTED_EXTENSIONS: ReadonlySet<string> = new Set([
  'gif', 'heic', 'heif', 'jpeg', 'jpg', 'png', 'tif', 'tiff', 'webp',
  'm4a', 'mp3', 'wav',
  'mov', 'mp4', 'webm',
  'zip',
]);

/**
 * True when the API is certain to treat the file as one it could extract text
 * from. A type this list does not know returns false: the API then decides, so
 * the check never refuses a file the API would take.
 */
function isExtracted(file: File): boolean {
  const type = (file.type.split(';')[0] ?? '').trim().toLowerCase();
  if (type === '' || type === 'application/octet-stream') {
    const name = file.name.trim();
    const dot = name.lastIndexOf('.');
    return dot < 0 || !NEVER_EXTRACTED_EXTENSIONS.has(name.slice(dot + 1).toLowerCase());
  }
  return (type.startsWith('text/') && !NEVER_EXTRACTED_TEXT_TYPES.has(type)) || DOCUMENT_TYPES.has(type);
}

/** Which size limit the file is over: `any` file's, a `document`'s, or none. */
export function exceededUploadLimit(file: File): 'any' | 'document' | null {
  if (file.size > MAX_UPLOAD_BYTES) return 'any';
  if (file.size > MAX_EXTRACTED_UPLOAD_BYTES && isExtracted(file)) return 'document';
  return null;
}

/** The message that names the limit a file is over. */
export const TOO_LARGE_MESSAGE = {
  any: 'addCaseDocument.fileTooLarge',
  document: 'addCaseDocument.documentTooLarge',
} as const;
