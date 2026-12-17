"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowUpRight,
  Mail,
  Instagram,
  Twitter,
  Linkedin,
  Clock,
  Sparkles,
  Briefcase,
  Newspaper,
  MessageCircle,
  Check,
} from "lucide-react";
import { SectionShell } from "@/components/shared/PagePrimitives";
import { Sparkle } from "@/components/ui/Sparkle";
import { AnimatedLogo } from "@/components/shared/AnimatedLogo";
import { FaqCards } from "@/components/shared/FaqCards";
import { PickYourSide } from "@/components/shared/PickYourSide";
import { ease } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ─── Data ──────────────────────────────────────────────────────── */

const offices = [
  { city: "New York", country: "USA", address: "112 Greene St, SoHo", img: "/assets/contact/office-nyc.webp" },
  { city: "Dubai",    country: "UAE", address: "DIFC, Gate Avenue",   img: "/assets/contact/office-dubai.webp" },
  { city: "Lisbon",   country: "PT",  address: "Rua da Boavista 84",  img: "/assets/contact/office-lisbon.webp" },
];

const faqs = [
  {
    q: "How fast do you respond?",
    a: "We aim for a real response within 24 hours, Monday through Friday. Most messages get a reply same-day during business hours in New York or Dubai.",
  },
  {
    q: "I'm a creator — how do I get on the platform?",
    a: "Use the form above and pick 'I'm a creator'. We'll send you the full application within a day. Vetting usually takes 48 hours after you submit.",
  },
  {
    q: "What's the minimum budget for a brand campaign?",
    a: "Starter is $299/mo with a 14-day free trial and covers 3 active campaigns. Growth is $799/mo for 10 campaigns and a dedicated campaign manager. Bigger teams get a custom Enterprise plan.",
  },
  {
    q: "Do you work outside the US, UAE, and EU?",
    a: "Yes — we run campaigns across 40+ markets through our creator network. The team is split between New York, Dubai, and Lisbon, but our roster is global.",
  },
  {
    q: "How does payment to creators work?",
    a: "Creators are paid within 48 hours of brand approval. Icons takes 0% from the creator side — our revenue comes from the brand-side service fee.",
  },
];

const subjectOptions = [
  { value: "creator", label: "I'm a creator",       hint: "Join the roster or ask about payouts", Icon: Sparkles,      placeholder: "Tell us about your channels, audience and what you create…" },
  { value: "brand",   label: "I represent a brand", hint: "Plan a campaign or talk pricing",      Icon: Briefcase,     placeholder: "What are you launching, who's it for, and roughly what budget?" },
  { value: "press",   label: "Press & media",       hint: "Interviews, stories, assets",          Icon: Newspaper,     placeholder: "Your outlet, the story angle and your deadline…" },
  { value: "other",   label: "Something else",      hint: "Partnerships, careers, anything",      Icon: MessageCircle, placeholder: "Tell us what's on your mind…" },
];

const FIELD =
  "w-full rounded-xl border-2 border-(--color-border) bg-(--color-bg) px-4 py-3.5 font-sans text-[1rem] text-(--color-fg) " +
  "placeholder:text-(--color-muted-fg) outline-none transition-[border-color,box-shadow] duration-200 " +
  "hover:border-(--color-fg)/50 focus:border-(--color-fg) focus:shadow-[3px_3px_0_0_var(--color-accent)]";
const LABEL = "font-mono text-[11px] font-semibold uppercase tracking-[0.2em]";

const Step = ({ n, title, id }: { n: number; title: string; id?: string }) => (
  <div className="flex items-center gap-3 mb-4">
    <span
      className="w-7 h-7 shrink-0 rounded-full flex items-center justify-center font-mono text-[11px] font-semibold border-2 border-(--color-fg)"
      style={{ background: "var(--color-accent)", color: "#0a0a0a" }}
    >
      {n}
    </span>
    <h3 id={id} className="font-display italic text-[1.25rem] leading-none">{title}</h3>
  </div>
);

/* ─── Styles ─────────────────────────────────────────────────────── */

const PAGE_STYLES = `
  .ct-form-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  @media (min-width: 1024px) {
    .ct-form-grid { grid-template-columns: 1fr 360px; gap: 2.5rem; }
  }

  .ct-offices-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  @media (min-width: 768px) {
    .ct-offices-grid { grid-template-columns: repeat(3, 1fr); }
  }
`;

/* ─── Page ───────────────────────────────────────────────────────── */

export const ContactPage = () => {
  const ref    = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const [sent, setSent]       = useState(false);
  const [form, setForm]       = useState({ name: "", email: "", subject: "", message: "" });

  useGSAP(
    () => {
      // Hero words — fromTo so elements are never pre-hidden if animation interrupts
      gsap.fromTo(".ct-word",
        { opacity: 0, y: 40, rotate: 2 },
        { opacity: 1, y: 0, rotate: 0, duration: 0.85, ease: "power3.out", stagger: 0.07, delay: 0.1, overwrite: "auto" },
      );
      gsap.fromTo(".ct-hero-sub",  { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", delay: 0.55, overwrite: "auto" });
      gsap.fromTo(".ct-hero-meta", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", stagger: 0.1, delay: 0.7, overwrite: "auto" });

      // Scroll reveals
      gsap.utils.toArray<Element>(".ct-reveal").forEach((el) => {
        gsap.from(el, {
          y: 40, opacity: 0, duration: 0.85, ease: ease.out,
          scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none reverse" },
        });
      });

      // Magnetic submit button
      const btn = btnRef.current;
      if (!btn) return;
      const onMove  = (e: MouseEvent) => {
        const r = btn.getBoundingClientRect();
        gsap.to(btn, {
          x: (e.clientX - r.left - r.width  / 2) * 0.25,
          y: (e.clientY - r.top  - r.height / 2) * 0.25,
          duration: 0.4, ease: "power2.out",
        });
      };
      const onLeave = () => gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1,0.4)" });
      btn.addEventListener("mousemove",  onMove);
      btn.addEventListener("mouseleave", onLeave);
      return () => {
        btn.removeEventListener("mousemove",  onMove);
        btn.removeEventListener("mouseleave", onLeave);
      };
    },
    { scope: ref },
  );

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSent(true); };

  // Hero shortcut: preselect step 1 and bring the form into view (window.scrollTo, since Lenis ignores scrollIntoView)
  const pickRoute = (subject: string) => {
    setForm((f) => ({ ...f, subject }));
    const el = document.getElementById("ct-form");
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 110, behavior: "smooth" });
  };

  return (
    <div ref={ref} className="min-h-screen bg-(--color-bg) text-(--color-fg)">
      <style>{PAGE_STYLES}</style>

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section
        className="relative pt-36 pb-20 md:pb-24 px-6 md:px-12 overflow-hidden bracket-frame"
        style={{ background: "var(--color-bg)" }}
      >
        <Sparkle size={52} fill="var(--accent2)" className="absolute top-16 right-[10%] rotate-12 opacity-60 pointer-events-none" />
        <Sparkle size={38} fill="var(--accent4)" className="absolute bottom-16 left-[8%] -rotate-6 opacity-55 pointer-events-none" />

        <div className="max-w-[80rem] mx-auto grid lg:grid-cols-[1fr_auto] items-center gap-12">
          <div>
          <div className="font-mono text-[12px] tracking-[0.32em] uppercase mb-8 opacity-50">
            contact
          </div>

          <h1
            className="font-display italic leading-[0.88] tracking-[-0.03em] mb-8"
            style={{ fontSize: "clamp(3rem,8vw,7rem)" }}
          >
            {["Let's", "talk."].map((word, i) => (
              <span
                key={i}
                className="ct-word inline-block align-bottom mr-[0.22em] last:mr-0"
                style={i === 1 ? { color: "var(--color-accent)" } : undefined}
              >
                {word}
              </span>
            ))}
          </h1>

          <p className="ct-hero-sub text-[clamp(1.05rem,1.5vw,1.3rem)] leading-relaxed text-(--color-muted-fg) max-w-[38ch] mb-8">
            Creator, brand, press or just curious. Pick a lane and a real person gets back to you.
          </p>

          <div className="ct-hero-sub flex flex-wrap gap-3 mb-10">
            {subjectOptions.map(({ value, label, Icon }) => (
              <button
                key={value}
                type="button"
                onClick={() => pickRoute(value)}
                className="group inline-flex items-center gap-2 rounded-full border-2 border-(--color-fg) bg-(--color-panel) px-4 py-2.5 font-sans text-[0.9rem] font-medium transition-[transform,background-color] duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-(--color-accent) hover:text-[#0a0a0a] cursor-pointer"
                style={{ boxShadow: "3px 3px 0 0 var(--color-fg)" }}
              >
                <Icon className="w-4 h-4" />
                {label}
                <ArrowUpRight className="w-3.5 h-3.5 opacity-50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <span className="ct-hero-meta chip" data-tone="accent">
              <Clock className="w-3.5 h-3.5" />
              Avg. response in 24 hrs
            </span>
            <a
              href="mailto:hello@icons.studio"
              className="ct-hero-meta font-display italic text-[1.25rem] md:text-[1.5rem] hover:text-(--color-accent) transition-colors duration-200"
            >
              hello@icons.studio
            </a>
          </div>
          </div>

          <AnimatedLogo size={150} className="hidden lg:block pr-6" />
        </div>
      </section>

      {/* ── FORM + INFO ──────────────────────────────────────────── */}
      <section className="px-6 md:px-12 py-20 border-t border-(--color-border) bracket-frame">
        <div className="max-w-[80rem] mx-auto ct-form-grid">

          {/* Form */}
          <div id="ct-form" className="ct-reveal">
            {sent ? (
              <div className="sticker p-10 md:p-14 flex flex-col items-start gap-6" data-tone="accent">
                <span className="font-display italic text-[4.5rem] leading-none">✓</span>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display italic text-[1.875rem] leading-tight">Message received.</h3>
                  <p className="font-script text-[1.25rem] opacity-75">
                    — we&apos;ll get back to you within 24 hours.
                  </p>
                </div>

                {/* Contextual next step */}
                <div className="w-full border-t border-current/20 pt-6 flex flex-col gap-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-60">
                    While you wait
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {form.subject === "creator" ? (
                      <>
                        <Link href="/talents/apply" className="btn-ghost group text-[0.875rem]" style={{ color: "var(--color-fg)", borderColor: "var(--color-fg)", boxShadow: "3px 3px 0 0 var(--color-fg)" }}>
                          Start your application
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                        <Link href="/talents" className="font-mono text-[11px] uppercase tracking-[0.18em] underline underline-offset-2 opacity-60 hover:opacity-100 transition-opacity self-center" style={{ color: "var(--color-fg)" }}>
                          Browse the roster
                        </Link>
                      </>
                    ) : form.subject === "brand" ? (
                      <>
                        <Link href="/brief-builder" className="btn-ghost group text-[0.875rem]" style={{ color: "var(--color-fg)", borderColor: "var(--color-fg)", boxShadow: "3px 3px 0 0 var(--color-fg)" }}>
                          Build a brief now
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                        <Link href="/talents" className="font-mono text-[11px] uppercase tracking-[0.18em] underline underline-offset-2 opacity-60 hover:opacity-100 transition-opacity self-center" style={{ color: "var(--color-fg)" }}>
                          Browse creators
                        </Link>
                      </>
                    ) : (
                      <>
                        <Link href="/brief-builder" className="btn-ghost group text-[0.875rem]" style={{ color: "var(--color-fg)", borderColor: "var(--color-fg)", boxShadow: "3px 3px 0 0 var(--color-fg)" }}>
                          Run a campaign
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                        <Link href="/talents" className="font-mono text-[11px] uppercase tracking-[0.18em] underline underline-offset-2 opacity-60 hover:opacity-100 transition-opacity self-center" style={{ color: "var(--color-fg)" }}>
                          Explore creators
                        </Link>
                      </>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => { setSent(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                  className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-40 hover:opacity-70 transition-opacity cursor-pointer"
                >
                  Send another →
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-[18px] border-2 border-(--color-fg) p-6 md:p-10 flex flex-col gap-10"
                style={{ background: "var(--color-panel-2)", boxShadow: "8px 8px 0 0 var(--color-fg)" }}
              >
                <div>
                  <h2 className="font-display italic text-[clamp(1.75rem,3vw,2.5rem)] leading-tight">Send us a message</h2>
                  <p className="font-sans text-[15px] text-(--color-muted-fg) mt-2">
                    Takes about a minute. A real person replies within 24 hours.
                  </p>
                </div>

                {/* 1 — who: drives the placeholder and the follow-up links */}
                <div>
                  <Step n={1} title="What brings you here?" id="subject-label" />
                  <div role="radiogroup" aria-labelledby="subject-label" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {subjectOptions.map(({ value, label, hint, Icon }) => {
                      const on = form.subject === value;
                      return (
                        <button
                          key={value}
                          type="button"
                          role="radio"
                          aria-checked={on}
                          onClick={() => setForm((f) => ({ ...f, subject: value }))}
                          className="group relative flex items-start gap-3 text-left rounded-2xl border-2 p-4 cursor-pointer transition-[background,box-shadow,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2"
                          style={
                            on
                              ? { background: "var(--color-accent)", color: "#0a0a0a", borderColor: "var(--color-fg)", boxShadow: "4px 4px 0 0 var(--color-fg)", transform: "translate(-2px,-2px)" }
                              : { background: "var(--color-bg)", borderColor: "var(--color-border)" }
                          }
                        >
                          <span
                            className="w-10 h-10 shrink-0 rounded-full flex items-center justify-center border-2"
                            style={{ borderColor: on ? "#0a0a0a" : "var(--color-border)", background: on ? "#f5f1ea" : "transparent" }}
                          >
                            <Icon className="w-4 h-4" />
                          </span>
                          <span className="flex flex-col gap-0.5 pr-6">
                            <span className="font-display italic text-[1.125rem] leading-tight">{label}</span>
                            <span className="font-sans text-[13px] leading-snug opacity-70">{hint}</span>
                          </span>
                          {on && <Check className="absolute top-4 right-4 w-4 h-4" strokeWidth={3} />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2 — contact details */}
                <div>
                  <Step n={2} title="How do we reach you?" />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {[
                      { id: "name",  label: "Full name",     type: "text",  placeholder: "e.g. Sara Malik",   auto: "name"  },
                      { id: "email", label: "Email address", type: "email", placeholder: "you@company.com", auto: "email" },
                    ].map(({ id, label, type, placeholder, auto }) => (
                      <div key={id} className="flex flex-col gap-2">
                        <label htmlFor={id} className={LABEL}>{label}</label>
                        <input
                          id={id} required type={type} placeholder={placeholder} autoComplete={auto}
                          value={form[id as keyof typeof form]}
                          onChange={(e) => setForm((f) => ({ ...f, [id]: e.target.value }))}
                          className={FIELD}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3 — message */}
                <div>
                  <Step n={3} title="What's it about?" />
                  <label htmlFor="message" className={`${LABEL} block mb-2`}>Message</label>
                  <textarea
                    id="message" required rows={5}
                    placeholder={subjectOptions.find((o) => o.value === form.subject)?.placeholder ?? "Tell us what's on your mind…"}
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    className={`${FIELD} resize-y min-h-[140px] leading-relaxed`}
                  />
                </div>

                <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t-2 border-dashed border-(--color-border)">
                  <p className="font-sans text-[14px] text-(--color-muted-fg)" aria-live="polite">
                    {form.subject ? "We reply within 24 hours, always." : "Pick what brings you here (step 1) to send."}
                  </p>
                  <button
                    ref={btnRef}
                    type="submit"
                    disabled={!form.subject}
                    className="btn-primary self-start sm:self-auto disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Send message
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Info panel — dark sticker */}
          <aside
            className="ct-reveal relative overflow-hidden rounded-3xl border-2 border-(--color-fg) flex flex-col justify-end min-h-[560px] p-8 md:p-10"
            style={{ boxShadow: "6px 6px 0 0 var(--color-fg)", background: "#0a0a0a" }}
          >
            <img src="/assets/contact/desk.webp" alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
            <div aria-hidden className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(to top, rgba(10,10,10,0.94) 0%, rgba(10,10,10,0.7) 45%, rgba(10,10,10,0.1) 75%)" }} />
            <span className="absolute top-5 left-5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] px-3 py-1 rounded-full" style={{ background: "var(--color-accent)", color: "#0a0a0a" }}>
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#0a0a0a" }} />
              A real human replies
            </span>
            <div className="relative space-y-8">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.28em] mb-3"
                  style={{ color: "rgba(245,241,234,0.6)" }}>
                  Email us
                </p>
                <a
                  href="mailto:hello@icons.studio"
                  className="inline-flex items-center gap-2 font-display italic text-[1.25rem] transition-opacity duration-200 hover:opacity-75"
                  style={{ color: "#f5f1ea" }}
                >
                  <Mail className="w-4 h-4 shrink-0" /> hello@icons.studio
                </a>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.28em] mb-3"
                  style={{ color: "rgba(245,241,234,0.6)" }}>
                  Press &amp; media
                </p>
                <a
                  href="mailto:press@icons.studio"
                  className="inline-flex items-center gap-2 font-display italic text-[1.25rem] transition-opacity duration-200 hover:opacity-75"
                  style={{ color: "#f5f1ea" }}
                >
                  <Mail className="w-4 h-4 shrink-0" /> press@icons.studio
                </a>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.28em] mb-4"
                  style={{ color: "rgba(245,241,234,0.6)" }}>
                  Follow along
                </p>
                <div className="flex items-center gap-3">
                  {[
                    { Icon: Instagram, label: "Instagram", href: "https://instagram.com/icons" },
                    { Icon: Twitter,   label: "Twitter",   href: "https://x.com/icons" },
                    { Icon: Linkedin,  label: "LinkedIn",  href: "https://linkedin.com/company/icons-studio" },
                  ].map(({ Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full flex items-center justify-center transition-opacity duration-200 hover:opacity-60"
                      style={{
                        border: "1px solid rgba(245,241,234,0.3)",
                        color: "#f5f1ea",
                      }}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

          </aside>
        </div>
      </section>

      {/* ── OFFICES ──────────────────────────────────────────────── */}
      <SectionShell eyebrow="Find us" title="Three offices, one team." className="bracket-frame">
        <div className="ct-offices-grid pb-3 pr-3">
          {offices.map((o) => (
            <article key={o.city} className="ct-reveal group sticker flex flex-col gap-6 p-4 pb-7" data-tone="cream">
              <div className="aspect-[4/3] rounded-xl relative overflow-hidden border-2 border-(--color-fg)">
                <img src={o.img} alt={`${o.city} street`} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]" />
                <span
                  className="absolute top-3 right-3 font-mono text-[9px] uppercase tracking-[0.2em] px-2 py-0.5 rounded-full"
                  style={{ background: "var(--color-accent)", color: "#0a0a0a" }}
                >
                  {o.country}
                </span>
              </div>
              <div className="px-3">
                <h3 className="font-display italic text-[1.875rem] leading-tight mb-1">{o.city}</h3>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-60">{o.address}</p>
              </div>
            </article>
          ))}
        </div>
      </SectionShell>

      {/* ── Trust strip ─────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden px-8 md:px-14 py-20 md:py-28 border-t border-(--color-border)"
        style={{ background: "var(--color-bg)", color: "var(--color-fg)" }}
      >
        <div className="max-w-[64rem] mx-auto">
          <div className="ct-reveal flex items-center gap-3 mb-8">
            <span
              className="font-mono text-[10px] uppercase tracking-[0.35em]"
              style={{ color: "color-mix(in srgb, var(--color-fg) 50%, transparent)" }}
            >
              ✦ What brands say
            </span>
          </div>

          <blockquote
            className="ct-reveal font-display italic leading-[1.08] mb-8"
            style={{ fontSize: "clamp(1.5rem,3.5vw,2.75rem)", color: "var(--color-fg)" }}
          >
            &ldquo;We reached out on a Tuesday and had three creators filming by Friday. No agency has ever moved that fast for us.&rdquo;
          </blockquote>
          <div className="ct-reveal flex items-center gap-4 mb-14">
          <img src="/assets/contact/portrait-director.webp" alt="" loading="lazy" className="w-14 h-14 rounded-full object-cover border-2" style={{ borderColor: "var(--color-accent)" }} />
          <cite
            className="font-mono text-[11px] tracking-[0.15em] not-italic block"
            style={{ color: "color-mix(in srgb, var(--color-fg) 50%, transparent)" }}
          >
            — Marketing Director, lifestyle brand (200+ employees)
          </cite>
          </div>

          <div className="ct-reveal grid grid-cols-3 gap-px" style={{ background: "color-mix(in srgb, var(--color-fg) 12%, transparent)" }}>
            {[
              { value: "24h", label: "Reply time, weekdays" },
              { value: "98%", label: "Client satisfaction" },
              { value: "3", label: "Global offices" },
            ].map((s) => (
              <div
                key={s.label}
                className="flex flex-col items-center justify-center py-8 px-3 text-center"
                style={{ background: "var(--color-bg)" }}
              >
                <span
                  className="font-display italic leading-none mb-1.5"
                  style={{ fontSize: "clamp(1.75rem,3vw,2.5rem)", color: "var(--color-fg)" }}
                >
                  {s.value}
                </span>
                <span
                  className="font-mono text-[9px] uppercase tracking-[0.2em]"
                  style={{ color: "color-mix(in srgb, var(--color-fg) 50%, transparent)" }}
                >
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────── */}
      <section className="px-6 md:px-12 py-24 md:py-32 border-t border-(--color-border) bracket-frame">
        <div className="max-w-[80rem] mx-auto grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 lg:gap-20">

          {/* Left: heading + escape hatch, sticks while you read */}
          <div className="lg:sticky lg:top-32 self-start flex flex-col gap-8">
            <div className="ct-reveal">
              <div className="font-mono text-[12px] tracking-[0.32em] uppercase mb-4 opacity-50">faq</div>
              <h2 className="font-display italic text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.92] tracking-[-0.03em]">
                Quick <span className="text-(--color-accent)">answers.</span>
              </h2>
              <p className="mt-5 text-[1.05rem] leading-relaxed text-(--color-muted-fg) max-w-[34ch]">
                The five things people ask us most, answered straight.
              </p>
            </div>

            <a
              href="mailto:hello@icons.studio"
              className="ct-reveal group flex items-center gap-4 rounded-[18px] border-2 border-(--color-fg) bg-(--color-panel) p-5 transition-transform duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5"
              style={{ boxShadow: "5px 5px 0 0 var(--color-fg)" }}
            >
              <span className="w-12 h-12 shrink-0 rounded-full border-2 border-(--color-fg) bg-(--color-accent) text-[#0a0a0a] flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </span>
              <span className="flex-1">
                <span className="block font-display italic text-[1.25rem] leading-tight">Still stuck?</span>
                <span className="block text-[0.9rem] text-(--color-muted-fg)">hello@icons.studio. A human replies within 24h.</span>
              </span>
              <ArrowUpRight className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Right: accordion cards */}
          <FaqCards items={faqs} revealClassName="ct-reveal" />
        </div>
      </section>

      <PickYourSide revealClassName="ct-reveal" />

    </div>
  );
};
