"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Check, Mail } from "lucide-react";
import { SectionLabel } from "@/components/shared/PagePrimitives";
import { Sparkle } from "@/components/ui/Sparkle";
import { blogPosts } from "@/data/blog-posts";
import { ease } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ── Category → chip tone ────────────────────────────────────── */

const TONE: Record<string, string> = {
  "Creator Tips": "accent",
  "Brand Strategy": "pink",
  "Industry News": "blue",
  "Case Studies": "yellow",
};
const TOPICS = Object.keys(TONE);
const TILE: Record<string, { bg: string; fg: string }> = {
  "Creator Tips": { bg: "var(--accent)", fg: "#0a0a0a" },
  "Brand Strategy": { bg: "var(--accent2)", fg: "#fff" },
  "Industry News": { bg: "var(--accent3)", fg: "#fff" },
  "Case Studies": { bg: "var(--accent4)", fg: "#0a0a0a" },
};

const initialsOf = (name: string) => name.split(" ").map((w) => w[0]).join("");

/* ── Page ────────────────────────────────────────────────────── */

export const BlogPage = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");

  const featured = blogPosts[0];
  const rest = blogPosts.slice(1);
  const filtered = activeCategory === "All" ? rest : rest.filter((p) => p.category === activeCategory);
  // Widen the first card so the last grid row is never a lonely orphan (3-col desktop grid)
  const wide = filtered.length % 3 === 1 ? "full" : filtered.length % 3 === 2 ? "two" : null;

  useGSAP(
    () => {
      const tl = gsap.timeline({ delay: 0.15 });
      tl.fromTo(".hero-word",  { opacity: 0, y: 48, rotate: 2 }, { opacity: 1, y: 0, rotate: 0, duration: 0.9, ease: ease.cinematic, stagger: 0.07, overwrite: "auto", clearProps: "transform,opacity" });
      tl.fromTo(".hero-fade",  { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: ease.out, stagger: 0.08, overwrite: "auto" }, "-=0.5");
      tl.fromTo(".hero-cover", { opacity: 0, y: 40, rotate: 2 }, { opacity: 1, y: 0, rotate: 0, duration: 1, ease: ease.out, overwrite: "auto" }, 0.2);
    },
    { scope: ref },
  );

  // re-runs when the filter swaps cards, so new cards get their reveal
  useGSAP(
    () => {
      gsap.utils.toArray<Element>(".bl-reveal").forEach((el) => {
        gsap.fromTo(el,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, ease: ease.out, overwrite: "auto",
            scrollTrigger: { trigger: el, start: "top 92%", toggleActions: "play none none reverse" } },
        );
      });

      gsap.utils.toArray<Element>(".bl-photo").forEach((el) => {
        gsap.fromTo(el.querySelector(".bl-photo-img"),
          { scale: 1.18 },
          { scale: 1, ease: ease.scrub, scrollTrigger: { trigger: el, start: "top bottom", end: "center center", scrub: true } },
        );
      });
    },
    { scope: ref, dependencies: [activeCategory], revertOnUpdate: true },
  );

  return (
    <div ref={ref} className="min-h-screen bg-(--color-bg) text-(--color-fg)">

      {/* ── Hero: masthead left, featured cover right ─────────── */}
      <section className="relative pt-32 md:pt-36 pb-20 md:pb-28 px-6 md:px-10 overflow-hidden bracket-frame">
        <Sparkle size={48} fill="var(--accent2)" className="absolute top-28 left-[46%] rotate-12 opacity-70 pointer-events-none hidden lg:block" />

        <div className="max-w-[80rem] mx-auto grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-14 lg:gap-16 items-center">
          <div>
            <div className="hero-fade flex items-center gap-4 mb-8">
              <SectionLabel>The Icons Journal</SectionLabel>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-(--color-muted-fg)">Vol. I · Weekly</span>
            </div>

            <h1 className="font-display italic leading-[0.88] tracking-tight" aria-label="Stories & Insights." style={{ fontSize: "clamp(3.25rem, 7.5vw, 7.5rem)" }}>
              <span className="hero-word inline-block align-bottom mr-[0.14em]">Stories</span>
              <span className="hero-word inline-block align-bottom text-(--color-accent)">&amp;</span>
              <br />
              <span className="hero-word inline-block align-bottom">Insights.</span>
            </h1>

            <p className="hero-fade mt-8 text-[clamp(1.05rem,1.5vw,1.3rem)] leading-relaxed text-(--color-muted-fg) max-w-[36ch]">
              Field notes from the creator economy: what&apos;s working, what&apos;s not, and what&apos;s next.
            </p>

            <dl className="hero-fade mt-10 pt-6 border-t-2 border-(--color-fg) grid grid-cols-3 gap-4 max-w-[30rem]">
              {([ ["14.2K", "Readers"], ["48", "Issues"], ["4 min", "Avg. read"] ] as [string, string][]).map(([val, label]) => (
                <div key={label}>
                  <dt className="sr-only">{label}</dt>
                  <dd className="font-display italic text-[clamp(1.6rem,2.6vw,2.25rem)] leading-none tabular-nums">{val}</dd>
                  <dd className="font-mono text-[10px] uppercase tracking-[0.22em] mt-2 text-(--color-muted-fg)" aria-hidden>{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Featured cover */}
          <div className="hero-cover relative">
            <div aria-hidden className="absolute inset-0 rounded-[24px] border-2 border-(--color-fg) bg-(--accent4) rotate-[3deg] translate-x-3 translate-y-2" />
            <Link
              href={`/blog/${featured.slug}`}
              className="bl-photo group relative isolate flex flex-col justify-end overflow-hidden rounded-[24px] border-2 border-(--color-fg) min-h-[480px] lg:min-h-[580px] p-7 md:p-9 transition-transform duration-300 hover:-translate-x-1 hover:-translate-y-1"
              style={{ boxShadow: "8px 8px 0 0 var(--color-fg)", color: "#f5f1ea" }}
            >
              <img src={featured.img} alt="" className="bl-photo-img absolute inset-0 -z-10 w-full h-full object-cover" />
              <div aria-hidden className="absolute inset-0 -z-10" style={{ background: "linear-gradient(to top, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.45) 38%, rgba(10,10,10,0) 58%)" }} />
              <div className="absolute top-6 left-6 flex gap-2">
                <span className="chip !text-[10px] !px-3 !py-1" data-tone="ink">✦ Featured</span>
                <span className="chip !text-[10px] !px-3 !py-1" data-tone={TONE[featured.category]}>{featured.category}</span>
              </div>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.6rem)] leading-[1.02] max-w-[22ch]">{featured.title}</h2>
              <p className="mt-3 text-[1rem] leading-relaxed opacity-80 max-w-[48ch] line-clamp-2">{featured.excerpt}</p>
              <div className="mt-6 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full border-2 border-[#f5f1ea]/60 flex items-center justify-center font-display text-[0.8rem]">{initialsOf(featured.author)}</span>
                  <span className="leading-tight">
                    <span className="block text-[0.9rem] font-medium">{featured.author}</span>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] opacity-70">{featured.readTime} · {featured.date}</span>
                  </span>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#0a0a0a] bg-(--color-accent) px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#0a0a0a]" style={{ boxShadow: "3px 3px 0 0 #0a0a0a" }}>
                  Read the story
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Topics (the filter) + articles ───────────────────── */}
      <section id="articles" className="border-t border-(--color-border) px-6 md:px-10 py-20 md:py-28">
        <div className="max-w-[80rem] mx-auto">

          <div className="bl-reveal flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <SectionLabel>Browse by topic</SectionLabel>
              <h2 className="mt-4 font-display italic text-[clamp(2.25rem,5vw,4rem)] leading-[0.92] tracking-[-0.03em]">
                {activeCategory === "All" ? "Everything we've written." : activeCategory + "."}
              </h2>
            </div>
            <div className="flex items-center gap-4" aria-live="polite">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-(--color-muted-fg)">
                {filtered.length} {filtered.length === 1 ? "story" : "stories"}
              </span>
              {activeCategory !== "All" && (
                <button
                  onClick={() => setActiveCategory("All")}
                  className="rounded-full border-2 border-(--color-fg) px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors duration-200 hover:bg-(--color-fg) hover:text-(--color-bg) cursor-pointer"
                >
                  Show all ×
                </button>
              )}
            </div>
          </div>

          {/* Topic tiles */}
          <div className="bl-reveal grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-5 gap-y-14 pt-10 mb-14">
            {TOPICS.map((topic) => {
              const posts = rest.filter((p) => p.category === topic);
              const on = activeCategory === topic;
              const dim = activeCategory !== "All" && !on;
              return (
                <button
                  key={topic}
                  aria-pressed={on}
                  onClick={() => setActiveCategory(on ? "All" : topic)}
                  className="group relative h-[170px] md:h-[190px] text-left cursor-pointer [perspective:900px] transition-opacity duration-300"
                  style={{ opacity: dim ? 0.55 : 1 }}
                >
                  {/* Folder back + tab */}
                  <span aria-hidden className="absolute left-0 top-0 h-6 w-[44%] rounded-t-[12px] border-2 border-b-0 border-(--color-fg) brightness-[0.82]" style={{ background: TILE[topic].bg }} />
                  <span aria-hidden className="absolute inset-x-0 bottom-0 top-[22px] rounded-[16px] rounded-tl-none border-2 border-(--color-fg) brightness-[0.82]" style={{ background: TILE[topic].bg }} />

                  {/* Stories inside: slide up when the folder opens */}
                  {posts.slice(0, 2).map((p, k) => (
                    <img
                      key={p.slug}
                      src={p.img}
                      alt=""
                      loading="lazy"
                      className={`absolute bottom-7 w-[46%] aspect-[4/3] object-cover rounded-[8px] border-2 border-(--color-fg) transition-[translate,rotate] duration-500 ease-[cubic-bezier(.2,.9,.3,1.25)] motion-reduce:transition-none ${k ? "left-[44%] delay-75" : "left-[12%]"} ${
                        on
                          ? `-translate-y-[85%] ${k ? "rotate-[7deg]" : "-rotate-[6deg]"}`
                          : `translate-y-0 group-hover:-translate-y-[85%] ${k ? "rotate-[2deg] group-hover:rotate-[7deg]" : "-rotate-[2deg] group-hover:-rotate-[6deg]"}`
                      }`}
                    />
                  ))}

                  {/* Front flap: tips forward from its bottom edge */}
                  <span
                    className={`absolute inset-x-0 bottom-0 h-[74%] rounded-[16px] border-2 border-(--color-fg) p-4 md:p-5 flex flex-col justify-between origin-bottom transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.2,.9,.3,1.1)] motion-reduce:transition-none ${
                      on ? "[transform:rotateX(-32deg)]" : "group-hover:[transform:rotateX(-32deg)]"
                    }`}
                    style={{
                      background: TILE[topic].bg,
                      color: TILE[topic].fg,
                      boxShadow: on ? "6px 6px 0 0 var(--color-fg)" : "3px 3px 0 0 var(--color-fg)",
                    }}
                  >
                    <span className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
                      <span className="tabular-nums">{posts.length} {posts.length === 1 ? "story" : "stories"}</span>
                      <span className="w-7 h-7 rounded-full border-2 border-current flex items-center justify-center">
                        {on ? <Check className="w-3.5 h-3.5" /> : <ArrowUpRight className="w-3.5 h-3.5" />}
                      </span>
                    </span>
                    <span className="font-display italic text-[clamp(1.3rem,2.2vw,1.9rem)] leading-[0.95]">{topic}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((post, i) => {
                const span = i === 0 && wide ? (wide === "full" ? "sm:col-span-2 lg:col-span-3" : "sm:col-span-2") : "";
                const row = i === 0 && wide ? "lg:flex-row" : "";
                return (
                  <Link key={post.slug} href={`/blog/${post.slug}`} className={`bl-reveal group flex flex-col ${row} ${span} rounded-[20px] border-2 border-(--color-fg) overflow-hidden bg-(--color-panel) transition-transform duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5`} style={{ boxShadow: "6px 6px 0 0 var(--color-fg)" }}>
                    {/* Photo */}
                    <div className={`bl-photo relative aspect-[4/3] overflow-hidden border-b-2 border-(--color-fg) ${row ? "lg:aspect-auto lg:w-[55%] lg:min-h-[340px] lg:border-b-0 lg:border-r-2" : ""}`}>
                      <img src={post.img} alt="" loading="lazy" className="bl-photo-img absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]" />
                      <div aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.45), transparent 50%)" }} />
                      <span className="chip absolute top-4 left-4 !text-[9px] !px-2.5 !py-1" data-tone={TONE[post.category]}>{post.category}</span>
                      <span className="absolute bottom-4 right-4 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest px-3 py-1 rounded-full bg-(--color-accent) text-[#0a0a0a] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                        Read <ArrowUpRight className="w-3 h-3" />
                      </span>
                    </div>
                    {/* Meta */}
                    <div className={`flex flex-col gap-2.5 flex-1 p-5 ${row ? "lg:p-9 lg:justify-center lg:gap-4" : ""}`}>
                      <h3 className={`font-display leading-[1.15] group-hover:text-(--color-accent) transition-colors duration-200 ${row ? "text-[clamp(1.25rem,2.4vw,2.1rem)]" : "text-[1.25rem]"}`}>
                        {post.title}
                      </h3>
                      <p className={`text-[0.9rem] text-(--color-muted-fg) leading-relaxed ${row ? "lg:text-[1.05rem]" : "line-clamp-2"}`}>
                        {post.excerpt}
                      </p>
                      <div className={`flex items-center justify-between pt-3 border-t border-(--color-border) ${row ? "mt-2" : "mt-auto"}`}>
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full gradient-cool flex items-center justify-center font-display text-[10px] text-(--color-fg)/60 border border-(--color-border) shrink-0">
                            {initialsOf(post.author)}
                          </div>
                          <span className="text-[11px] text-(--color-muted-fg)">{post.author}</span>
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-(--color-muted-fg)">{post.readTime}</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-24 border border-(--color-border) rounded-2xl">
              <p className="font-display text-[1.5rem] mb-2">Nothing here yet.</p>
              <p className="text-[0.875rem] text-(--color-muted-fg) mb-6">Try a different category.</p>
              <button
                onClick={() => setActiveCategory("All")}
                className="font-mono text-[10px] uppercase tracking-widest px-4 py-2 rounded-full border border-(--color-fg) hover:bg-(--color-fg) hover:text-(--color-bg) transition-all duration-200 cursor-pointer"
              >
                Show all
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── Newsletter + CTA ──────────────────────────────────── */}
      <section className="relative py-24 px-6 md:px-12 bracket-frame border-t border-(--color-border)"
        style={{ background: "var(--color-bg)" }}>
        <div className="max-w-[56rem] mx-auto relative">
          <Sparkle size={56} fill="var(--accent2)" className="absolute -top-4 -left-4 md:-left-10 -rotate-12 pointer-events-none" />
          <Sparkle size={44} fill="var(--accent4)" className="absolute -bottom-4 -right-4 md:-right-10 rotate-12 pointer-events-none" />

          <div className="bl-reveal sticker relative isolate overflow-hidden p-10 md:p-16 flex flex-col gap-8" data-tone="ink" style={{ color: "#f5f1ea" }}>
            <img src="/assets/blog/roster.webp" alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover -z-10" />
            <div aria-hidden className="absolute inset-0 -z-10" style={{ background: "linear-gradient(100deg, rgba(10,10,10,0.88) 0%, rgba(10,10,10,0.7) 55%, rgba(10,10,10,0.35) 100%)" }} />
            <div className="font-mono text-[11px] tracking-[0.32em] uppercase opacity-60 flex items-center gap-2">
              <span>✦</span><span>weekly dispatch</span><span>✦</span>
            </div>

            <div className="flex flex-col md:flex-row md:items-end gap-8 md:gap-16">
              <div className="flex-1 flex flex-col gap-4">
                <h2 className="font-display italic text-[clamp(2rem,5vw,4rem)] leading-[0.92] tracking-[-0.03em]">
                  Read what the industry won&apos;t tell you.
                </h2>
                <p className="font-script text-[1.25rem] md:text-[1.5rem] opacity-70">
                  — free. no spam. unsubscribe in one click.
                </p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {([ ["Free forever","accent"], ["No spam","blue"], ["Unsubscribe anytime","pink"] ] as [string,string][]).map(([label, tone]) => (
                    <span key={label} className="chip !text-[10px] !px-3 !py-1" data-tone={tone}>{label}</span>
                  ))}
                </div>
              </div>

              <div className="w-full md:w-80 shrink-0">
                {subscribed ? (
                  <div className="sticker p-8 flex flex-col items-center text-center gap-4" data-tone="accent">
                    <span className="font-display italic text-[3rem] leading-none" style={{ color: "var(--color-fg)" }}>✓</span>
                    <div>
                      <p className="font-display italic text-[1.5rem] mb-1">You&apos;re on the list.</p>
                      <p className="font-script text-[1.125rem] opacity-65">— watch your inbox every week.</p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={(e) => { e.preventDefault(); if (email) setSubscribed(true); }} className="flex flex-col gap-3">
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: "rgba(245,241,234,0.5)" }} />
                      <input
                        type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@studio.com"
                        className="w-full pl-11 pr-4 py-4 rounded-xl text-[0.875rem] focus:outline-none transition-all duration-300"
                        style={{
                          background: "rgba(245,241,234,0.12)",
                          border: "1.5px solid rgba(245,241,234,0.35)",
                          color: "#f5f1ea",
                        }}
                      />
                    </div>
                    <button type="submit" className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-mono text-[11px] uppercase tracking-[0.18em] transition-all duration-200 cursor-pointer group"
                      style={{ background: "var(--color-accent)", color: "var(--color-fg)", border: "1.5px solid var(--color-accent)" }}>
                      Subscribe — it&apos;s free
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                    <p className="font-mono text-[9px] uppercase tracking-widest text-center"
                      style={{ color: "rgba(245,241,234,0.55)" }}>
                      joined by 14,200 creators &amp; operators
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
