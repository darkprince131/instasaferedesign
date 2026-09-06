import type { ReactNode } from "react";

/* The accent phrase of a heading, placed where it actually is.

   Every head in the kit takes `heading` + `emphasis` and used to render
   them as heading-then-em, which reads correctly only when the phrase
   is the sentence's last words. The content master's headlines put the
   accent in the middle as often as at the end ("…sits behind THE LEAST
   GOVERNED PATH in the company."), and appending produced the phrase
   twice. So: if the phrase occurs inside the heading, wrap it in place;
   if it does not, keep the old behaviour and append it. Data written
   either way renders once. */
export function emph(heading: string, phrase?: string): ReactNode {
  if (!phrase) return heading;
  const i = heading.indexOf(phrase);
  if (i < 0) {
    return (
      <>
        {heading}
        <em> {phrase}</em>
      </>
    );
  }
  return (
    <>
      {heading.slice(0, i)}
      <em>{phrase}</em>
      {heading.slice(i + phrase.length)}
    </>
  );
}
