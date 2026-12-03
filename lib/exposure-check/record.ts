import "server-only";

import { appendFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";

import type { CheckResult } from "./engine.ts";
import { leadRecord } from "./lead-record.ts";

/* ============================================================
   WHAT IS KEPT FROM A CHECK — and the promise that bounds it.

   The page says, in writing, in the Method section:

     "We record the domain checked and a summary of the result; we never
      store response contents."

   That sentence is the contract. FOUR FIELDS leave this function:
   domain, verdict, headline counts, timestamp. No host list, no
   evidence, no final URLs, no headers, no bodies, no IP address, no
   user agent.

   IF ANYONE WIDENS THIS, THE PAGE COPY CHANGES IN THE SAME COMMIT.
   A Zero Trust vendor caught overstating its own data handling loses
   considerably more than this tool will ever earn. The copy lives in
   components/izpages/exposure/exposure-copy.ts, and
   lib/exposure-check/record.test.ts fails if the two disagree.

   WHY THE DOMAIN IS WORTH KEEPING AT ALL. A domain that checked itself
   and came back with four surfaces InstaSafe would remove is a
   self-qualified account arriving with its own exposure data. That is
   better fuel for an ABM sequence than any firmographic list, and it is
   the commercial reason this page exists.

   WHERE IT GOES. One JSON object per line, appended to a file. Not a
   database, because there is no database on this box, and not Zoho,
   because a Zoho lead needs a person and this has none — nobody filled
   in a form, so creating a CRM record would invent a contact who does
   not exist. Picking the file up and loading it into the CRM alongside
   a real enquiry is a deliberate human step.

   Set EXPOSURE_CHECK_RECORD to an absolute path to put the file
   somewhere that survives a redeploy. The default sits under the repo
   root in a gitignored folder: it survives `git reset --hard`, which
   deploy.sh runs, but NOT a fresh clone. Treat it as a buffer to be
   drained, not as storage.

   THE FOUR-FIELD SELECTION itself lives in lead-record.ts, where a test
   can import it without tripping `server-only`.
   ============================================================ */

const DEFAULT_PATH = join(process.cwd(), ".data", "exposure-check.jsonl");

/**
 * Persist the record. Never throws: a visitor's result must not fail
 * because the disk is full or the path is wrong. A failure is logged
 * once, without the domain, because the error path is not a place to
 * start keeping data the happy path does not keep.
 */
export async function recordLead(result: CheckResult): Promise<void> {
  if (process.env.EXPOSURE_CHECK_RECORD === "off") return;

  const path = process.env.EXPOSURE_CHECK_RECORD?.trim() || DEFAULT_PATH;
  try {
    await mkdir(dirname(path), { recursive: true });
    await appendFile(path, JSON.stringify(leadRecord(result)) + "\n", "utf8");
  } catch (e) {
    console.error(
      "[exposure-check] could not write the result record:",
      e instanceof Error ? e.message : e,
    );
  }
}
