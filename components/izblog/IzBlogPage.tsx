"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Article } from "@phosphor-icons/react";
import { IzNav } from "@/components/home2/IzNav";
import { IzFooterGrid } from "@/components/home2/IzFooterGrid";
import { izFontVars } from "@/lib/iz-fonts";
import type { BlogIndexData } from "@/lib/ghost";
import { IzBlogCard } from "./IzBlogCard";

/* ============================================================
   /blog — the index.

   Posts are fetched whole on the server (see lib/ghost.ts) and handed
   down as one array, so filtering is a local array filter with no
   round trip and the chip counts are exact rather than estimated.
   ~330 cards is more DOM than any visitor wants at once, so the list
   reveals in pages of PAGE_SIZE and the counter always states the real
   total — a "load more" that hides how much is left reads as an
   endless scroll, which this deliberately is not.

   Theme boilerplate matches ScaffoldPage / IzSolutionsPage exactly,
   including the shared `is-theme` storage key, so a visitor who picked
   dark elsewhere on the site keeps it here.

   WHY THE FULL LIST AT THE BOTTOM EXISTS. "Load more" is a button with
   no href, and the chips filter an array in memory. Both are fine for a
   reader and useless to a crawler: the HTML this route serves contained
   24 links to 330 posts, so the site passed no internal link equity to
   306 of them and any new post depended entirely on Ghost's own
   sitemap being submitted. The index below carries every post as a real
   anchor, grouped by topic, in the server-rendered markup. It is not a
   fallback for the grid — it is the part search engines read.

   Keep it out of any client-side filtering. The moment its contents
   depend on state, it stops being in the HTML.
   ============================================================ */

type Theme = "dark" | "paper";

const PAGE_SIZE = 24;

export function IzBlogPage({ posts, tags }: BlogIndexData) {
  const [theme, setTheme] = useState<Theme>("paper");
  useEffect(() => {
    try {
      const t = localStorage.getItem("is-theme");
      setTheme(t === "dark" ? "dark" : "paper");
    } catch {}
  }, []);
  const onThemeChange = (t: Theme) => {
    setTheme(t);
    try {
      localStorage.setItem("is-theme", t);
    } catch {}
  };

  const [active, setActive] = useState<string | null>(null);
  const [shown, setShown] = useState(PAGE_SIZE);

  const filtered = useMemo(
    () => (active ? posts.filter((p) => p.tags.some((t) => t.slug === active)) : posts),
    [posts, active]
  );

  const pick = (slug: string | null) => {
    setActive(slug);
    setShown(PAGE_SIZE);
  };

  const visible = filtered.slice(0, shown);
  const remaining = filtered.length - visible.length;

  /* Every post, once, under one topic. A post carrying three tags would
     otherwise appear three times and turn 330 links into 700-odd; the
     first tag that is a real editorial topic (i.e. one the chip row
     knows about) wins, and anything left over collects under "More". */
  const byTopic = useMemo(() => {
    const known = new Map(tags.map((t) => [t.slug, t.name]));
    const groups = new Map<string, { name: string; posts: typeof posts }>();
    for (const post of posts) {
      const topic = post.tags.find((t) => known.has(t.slug));
      const slug = topic ? topic.slug : "more";
      const name = topic ? known.get(topic.slug)! : "More";
      const group = groups.get(slug) ?? { name, posts: [] };
      group.posts.push(post);
      groups.set(slug, group);
    }
    /* Chip order, so the two lists agree; "More" always last. */
    const ordered = tags.map((t) => t.slug).filter((slug) => groups.has(slug));
    if (groups.has("more")) ordered.push("more");
    return ordered.map((slug) => ({ slug, ...groups.get(slug)! }));
  }, [posts, tags]);

  return (
    <div className={`iz ${izFontVars}`} data-theme={theme} data-system="orange">
      <IzNav theme={theme} onThemeChange={onThemeChange} />

      {/* ---------- hero ---------- */}
      <section className="izbl-hero iz-railed">
        <div className="iz-wrap izbl-herowrap">
          <span className="izbl-eyebrow">
            <Article weight="regular" aria-hidden="true" />
            Blog
          </span>
          <h1 className="izbl-h1">
            Insights From the <em>Zero Trust Front Line.</em>
          </h1>
          <p className="izbl-sub">
            Product thinking, threat analysis and migration playbooks from the InstaSafe team —
            {" "}{posts.length} posts, newest first.
          </p>
          <p className="izbl-note">
            Posts open on instasafe.com/blog
            <ArrowUpRight weight="bold" aria-hidden="true" />
          </p>
        </div>
      </section>

      {/* ---------- filter row + grid ---------- */}
      <section className="izbl-body iz-railed">
        <div className="iz-wrap">
          <div className="izbl-filters">
            <div className="izbl-chips" role="group" aria-label="Filter posts by topic">
              <button
                type="button"
                className="izbl-chip"
                aria-pressed={active === null}
                onClick={() => pick(null)}
              >
                All
                <i>{posts.length}</i>
              </button>
              {tags.map((t) => (
                <button
                  key={t.slug}
                  type="button"
                  className="izbl-chip"
                  aria-pressed={active === t.slug}
                  onClick={() => pick(t.slug)}
                >
                  {t.name}
                  <i>{t.count}</i>
                </button>
              ))}
            </div>

            <p className="izbl-count" aria-live="polite">
              Showing {visible.length} of {filtered.length}
            </p>
          </div>

          {visible.length > 0 ? (
            <ul className="izbl-grid">
              {visible.map((p) => (
                <IzBlogCard key={p.slug} post={p} />
              ))}
            </ul>
          ) : (
            <p className="izbl-empty">No posts carry this topic yet.</p>
          )}

          {remaining > 0 && (
            <div className="izbl-more">
              <button
                type="button"
                className="izbl-morebtn"
                onClick={() => setShown((n) => n + PAGE_SIZE)}
              >
                Load {Math.min(remaining, PAGE_SIZE)} more
                <i>{remaining} left</i>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ---------- every article, as real links ---------- */}
      <section className="izbl-all iz-railed" aria-labelledby="izbl-all-title">
        <div className="iz-wrap">
          <h2 id="izbl-all-title" className="izbl-alltitle">
            Every article
          </h2>
          <p className="izbl-allsub">
            All {posts.length} posts, by topic. Each one opens on instasafe.com/blog.
          </p>

          {byTopic.map((group) => (
            <div className="izbl-alltopic" key={group.slug}>
              <h3 className="izbl-alltopich">
                {group.name}
                <i>{group.posts.length}</i>
              </h3>
              <ul className="izbl-alllist">
                {group.posts.map((post) => (
                  <li key={post.slug}>
                    <a href={post.url}>{post.title}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <IzFooterGrid />
    </div>
  );
}
