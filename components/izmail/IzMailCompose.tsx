"use client";

import {
  ArrowBendDoubleUpLeft,
  ArrowUUpLeft,
  ArrowUUpRight,
  ArrowsOut,
  CalendarBlank,
  CaretDown,
  DotsThreeVertical,
  Image as ImageIcon,
  LinkSimple,
  ListBullets,
  ListNumbers,
  LockKey,
  Minus,
  Paperclip,
  PenNib,
  Smiley,
  TextAa,
  TextAlignLeft,
  TextB,
  TextIndent,
  TextItalic,
  TextT,
  TextUnderline,
  Trash,
  X,
} from "@phosphor-icons/react";

import "./mailcompose.css";

/* ============================================================
   IzMailCompose — a mail compose window, drawn, not screenshotted.

   WHY IT IS DRAWN. The page it was built for (/support) is telling
   somebody how to write one specific email, and every instruction of
   the form "put the ticket number in the subject" is faster to show
   than to say. A screenshot would have done it once; this does it for
   any message, at any width, with the text selectable, the annotations
   readable by a screen reader, and the chrome maintained in one place.

   THE ANNOTATIONS ARE THE POINT. Any run of text in a field or in the
   body can be marked as a `part` — "Ticket number", "Severity", "Name
   and number". Hovering or focusing it lights the run and names it on
   a tag above. That is CSS only: no state, no effect, nothing to
   hydrate, and it works the same from a keyboard because every marked
   run is a <button> in the tab order.

   TWO MODES, ONE WINDOW. `mode="new"` is a message being written from
   nothing — the ticket a customer opens. `mode="reply"` is the same
   window continuing a thread: the message being answered is collapsed
   above it, the recipients arrive already filled, the subject is the
   thread's and cannot be retyped, and the quoted text sits under the
   body as Gmail's "···" chip. The distinction is the whole argument of
   the escalation section — an escalation is a reply, never a new mail —
   so the drawing has to carry it rather than the caption.

   IT STAYS LIGHT IN BOTH THEMES, deliberately. This is a depiction of
   somebody else's application, the same way a photograph of a laptop
   screen stays lit in a dark room. The chrome around it is themed, so
   it sits in the page rather than glaring out of it, but repainting a
   mail client's own interface in site tokens would make it a diagram
   of nothing.

   REUSE: give it `to`, `subject` and `body`, plus `cc`, `thread` and
   `quoted` where they apply. A field or a body line is a string, or an
   array of strings and {t, part} runs. Nothing in here is
   /support-specific.
   ============================================================ */

export type MailRun = string | { t: string; part?: string };
export type MailLine = MailRun | MailRun[];

export type IzMailComposeProps = {
  /** "new" draws a fresh compose window; "reply" continues a thread. */
  mode?: "new" | "reply";
  /** The window's own title bar. Defaults to the mode's own wording. */
  heading?: string;
  /** reply only: the message being answered, collapsed above the box. */
  thread?: { from: string; when: string; line: string };
  to: MailLine;
  /** Left out entirely when absent, the way the Cc row stays hidden until used. */
  cc?: MailLine;
  /** Omitted in reply mode, where the thread owns the subject. */
  subject?: MailLine;
  body: MailLine[];
  /** reply only: what the "···" chip is hiding. */
  quoted?: string;
  send?: string;
  /** A caption under the window, for what the drawing is showing. */
  caption?: string;
};

const runs = (line: MailLine): MailRun[] => (Array.isArray(line) ? line : [line]);

function Runs({ line }: { line: MailLine }) {
  return (
    <>
      {runs(line).map((r, i) =>
        typeof r === "string" ? (
          <span key={i}>{r}</span>
        ) : r.part ? (
          /* A button, not a span with a title: a tooltip only a mouse
             can reach is an illustration with half its content missing.
             `type="button"` because this window is drawn inside a page
             that may one day sit in a form. */
          <button className="izml-part" key={i} type="button" data-part={r.part}>
            <span className="izml-part-t">{r.t}</span>
            <span className="izml-part-tag" aria-hidden="true">
              {r.part}
            </span>
            <span className="izml-sr"> ({r.part})</span>
          </button>
        ) : (
          <span key={i}>{r.t}</span>
        )
      )}
    </>
  );
}

export function IzMailCompose({
  mode = "new",
  heading,
  thread,
  to,
  cc,
  subject,
  body,
  quoted,
  send = "Send",
  caption,
}: IzMailComposeProps) {
  const title = heading ?? (mode === "reply" ? "Reply" : "New Message");

  return (
    <figure className="izml">
      <div className={`izml-win izml-win--${mode}`}>
        <div className="izml-bar">
          <span className="izml-bar-t">{title}</span>
          <span className="izml-bar-ctl" aria-hidden="true">
            <Minus weight="bold" />
            <ArrowsOut />
            <X weight="bold" />
          </span>
        </div>

        {/* The message being answered. Collapsed to one line, because
            what matters is only that it EXISTS: the escalation is going
            onto a thread that already has a number and a history. */}
        {mode === "reply" && thread ? (
          <div className="izml-thread">
            <span className="izml-thread-ava" aria-hidden="true">
              {thread.from.slice(0, 1).toUpperCase()}
            </span>
            <span className="izml-thread-txt">
              <b>{thread.from}</b>
              <span className="izml-thread-line">{thread.line}</span>
            </span>
            <span className="izml-thread-when">{thread.when}</span>
          </div>
        ) : null}

        <div className="izml-fields">
          <div className="izml-row">
            {mode === "reply" ? (
              <span className="izml-reply-mark" aria-label="Reply all">
                <ArrowBendDoubleUpLeft />
              </span>
            ) : (
              <span className="izml-k">To</span>
            )}
            <span className="izml-v">
              <Runs line={to} />
            </span>
            {mode === "reply" ? <span className="izml-caret" aria-hidden="true"><CaretDown /></span> : null}
          </div>

          {cc ? (
            <div className="izml-row">
              <span className="izml-k">Cc</span>
              <span className="izml-v">
                <Runs line={cc} />
              </span>
            </div>
          ) : null}

          {subject ? (
            <div className="izml-row izml-row--subject">
              <span className="izml-v izml-v--subject">
                <Runs line={subject} />
              </span>
            </div>
          ) : null}
        </div>

        <div className="izml-body">
          {body.map((l, i) => (
            <p className="izml-p" key={i}>
              <Runs line={l} />
            </p>
          ))}

          {mode === "reply" && quoted ? (
            <>
              <span className="izml-quote" aria-hidden="true">
                <DotsThreeVertical weight="bold" />
              </span>
              <span className="izml-sr">Quoted text: {quoted}</span>
            </>
          ) : null}
        </div>

        {/* The formatting rail. Every mark here is furniture — it is
            what makes the eye say "mail client" before it reads a word —
            so it is drawn flat, unlit and unclickable. */}
        <div className="izml-format" aria-hidden="true">
          <span className="izml-fmt">
            <span className="izml-fmt-face">
              Sans Serif <CaretDown />
            </span>
            <i className="izml-fmt-sep" />
            <span className="izml-fmt-i">
              <TextT /> <CaretDown />
            </span>
            <i className="izml-fmt-sep" />
            <TextB weight="bold" />
            <TextItalic />
            <TextUnderline />
            <i className="izml-fmt-sep" />
            <span className="izml-fmt-i">
              <TextAa /> <CaretDown />
            </span>
            <i className="izml-fmt-sep" />
            <span className="izml-fmt-i">
              <TextAlignLeft /> <CaretDown />
            </span>
            <ListNumbers />
            <ListBullets />
            <TextIndent />
          </span>
          <span className="izml-undo">
            <ArrowUUpLeft />
            <ArrowUUpRight />
          </span>
        </div>

        <div className="izml-foot">
          <span className="izml-send">
            <span className="izml-send-t">{send}</span>
            <i className="izml-send-sep" aria-hidden="true" />
            <CaretDown aria-hidden="true" />
          </span>

          <span className="izml-tools" aria-hidden="true">
            <i className="izml-tool izml-tool--on">
              <TextAa />
            </i>
            <i className="izml-tool">
              <Paperclip />
            </i>
            <i className="izml-tool">
              <LinkSimple />
            </i>
            <i className="izml-tool">
              <Smiley />
            </i>
            <i className="izml-tool">
              <ImageIcon />
            </i>
            <i className="izml-tool">
              <LockKey />
            </i>
            <i className="izml-tool">
              <PenNib />
            </i>
            <i className="izml-tool">
              <CalendarBlank />
            </i>
          </span>

          <span className="izml-right" aria-hidden="true">
            <i className="izml-tool">
              <DotsThreeVertical />
            </i>
            <i className="izml-tool">
              <Trash />
            </i>
          </span>
        </div>
      </div>

      {caption ? <figcaption className="izml-cap">{caption}</figcaption> : null}
    </figure>
  );
}
