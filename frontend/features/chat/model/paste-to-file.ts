export const LONG_PASTE_TEXT_THRESHOLD = 4000;

function padDatePart(value: number, size = 2): string {
  return String(value).padStart(size, "0");
}

export function shouldConvertPasteToTextFile(text: string, threshold = LONG_PASTE_TEXT_THRESHOLD): boolean {
  return text.trim().length >= threshold;
}

export function buildPastedTextFileName(date = new Date()): string {
  const year = date.getUTCFullYear();
  const month = padDatePart(date.getUTCMonth() + 1);
  const day = padDatePart(date.getUTCDate());
  const hour = padDatePart(date.getUTCHours());
  const minute = padDatePart(date.getUTCMinutes());
  const second = padDatePart(date.getUTCSeconds());
  return `pasted-text-${year}${month}${day}-${hour}${minute}${second}.txt`;
}

export function createPastedTextFile(text: string, date = new Date()): File {
  return new File([text], buildPastedTextFileName(date), {
    type: "text/plain;charset=utf-8",
    lastModified: date.getTime(),
  });
}

export type PastedDraft = { withText: string; withoutText: string };

export function preparePastedDraft(draft: string, start: number, end: number, text: string): PastedDraft {
  const before = draft.slice(0, start);
  const after = draft.slice(end);
  return { withText: before + text + after, withoutText: before + after };
}

// Remove the pasted part only if it still matches the text that was uploaded.
export function draftAfterUpload(draft: string, paste?: PastedDraft): string {
  if (!paste || !paste.withText) return draft;
  const index = draft.indexOf(paste.withText);
  if (index < 0 || index !== draft.lastIndexOf(paste.withText)) return draft;
  return draft.slice(0, index) + paste.withoutText + draft.slice(index + paste.withText.length);
}
