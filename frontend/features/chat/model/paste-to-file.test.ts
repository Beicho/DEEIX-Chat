import { equal } from "node:assert/strict";

import {
  LONG_PASTE_TEXT_THRESHOLD,
  buildPastedTextFileName,
  draftAfterUpload,
  preparePastedDraft,
  shouldConvertPasteToTextFile,
} from "./paste-to-file";

equal(shouldConvertPasteToTextFile("a".repeat(LONG_PASTE_TEXT_THRESHOLD - 1)), false);
equal(shouldConvertPasteToTextFile("a".repeat(LONG_PASTE_TEXT_THRESHOLD)), true);
equal(shouldConvertPasteToTextFile(`  ${"a".repeat(LONG_PASTE_TEXT_THRESHOLD)}  `), true);
equal(buildPastedTextFileName(new Date("2026-06-10T12:34:56Z")), "pasted-text-20260610-123456.txt");

const paste = preparePastedDraft("a selection b", 2, 11, "pasted text");
equal(paste.withText, "a pasted text b");
equal(draftAfterUpload(paste.withText, paste), "a  b");
equal(draftAfterUpload(`${paste.withText} edited`, paste), "a  b edited");
equal(draftAfterUpload(`prefix ${paste.withText}`, paste), "prefix a  b");
equal(draftAfterUpload("a edited text b", paste), "a edited text b");
equal(draftAfterUpload(paste.withText.repeat(2), paste), paste.withText.repeat(2));
equal(draftAfterUpload("other draft", paste), "other draft");
