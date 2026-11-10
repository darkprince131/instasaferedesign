"use client";

/* ============================================================
   IzGhHosts — the GitHub destinations that have to leave through
   the gateway, so that the one address on GitHub's IP allow list is
   the only address your organisation is ever seen from.

   NOT A <pre>. The draft wrote this as a code block, and a code
   block at 375px either scrolls sideways or shrinks its own type.
   The content is not code: it is a table of two short strings, so
   it is a list of two short strings and it reflows.

   The footnote is load-bearing and belongs IN the component rather
   than in the page copy: this list goes stale when GitHub changes
   its estate, and the reader needs to be told to check the meta
   endpoint every time they see the list, not once on the page.
   ============================================================ */

export type GhHost = { host: string; carries: string };

export function IzGhHosts({
  label,
  hosts,
  foot,
}: {
  label: string;
  hosts: GhHost[];
  foot: string;
}) {
  return (
    <div className="izgh-hosts">
      <p className="izgh-hosts-lab">
        {label}
        <i aria-hidden="true">_</i>
      </p>
      <ul className="izgh-hosts-list">
        {hosts.map((h) => (
          <li key={h.host}>
            <b>{h.host}</b>
            <span>{h.carries}</span>
          </li>
        ))}
      </ul>
      <p className="izgh-hosts-foot">{foot}</p>
    </div>
  );
}
