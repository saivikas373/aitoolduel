import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About AI Tool Duel | Our Mission",
  description:
    "AI Tool Duel is an independent AI tool review site. Learn about our mission to help people choose the right AI tools through honest, unbiased comparisons.",
  alternates: {
    canonical: "https://www.aitoolduel.com/about",
  },
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14">

      {/* Hero */}
      <div className="mb-12">
        <div className="inline-flex items-center gap-2 bg-parchment text-ink-muted-80 border border-hairline rounded-pill px-4 py-1.5 text-sm font-semibold mb-5">
          Independent · Unbiased · Founded 2026
        </div>
        <h1 className="text-4xl font-bold text-ink mb-4">
          About AI Tool Duel
        </h1>
        <p className="text-xl text-ink-muted-48 leading-relaxed">
          We compare AI tools side by side so you can make confident decisions — without wading through hype, paid placements, or vague "it depends" answers.
        </p>
      </div>

      <div className="space-y-10 text-ink-muted-80 leading-relaxed">

        <section>
          <h2 className="text-xl font-bold text-ink mb-3">Who We Are</h2>
          <p>
            AI Tool Duel is an independent AI tool review and comparison website founded in
            2026. We cover tools for writing, coding, image generation, research,
            productivity, and more.
          </p>
          <p className="mt-3">
            We are not affiliated with any AI company. We don't accept payment for
            editorial coverage, and our comparison verdicts are never influenced by
            advertising relationships. When we say one tool beats another, it's
            because we think it is the better choice, not because someone paid us to say so.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink mb-3">Our Mission</h2>
          <p>
            The AI tools landscape is moving faster than any individual can track. New
            models launch weekly, pricing changes constantly, and the marketing from AI
            companies is — understandably — optimistic to a fault. Cutting through that
            noise to find the tool that actually solves your specific problem is harder
            than it should be.
          </p>
          <p className="mt-3">
            Our mission is simple: <strong>help people choose the right AI tools through
            honest, practical comparisons.</strong> We believe the best way to do that is
            to present the information clearly and give you a direct
            recommendation — while being transparent about the trade-offs. We won't
            tell you "both tools are great, it depends on your use case" and leave you
            where you started. We'll tell you which one wins, and why.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink mb-3">What We Do</h2>
          <p>
            Each comparison looks at what matters most to real users, such as features,
            pricing, speed, ease of use, and value for money, with a side-by-side table,
            pros and cons, and a pick guide for different types of users. Our comparisons
            are drafted with the help of AI and are not based on hands-on lab testing, so
            treat ratings as editorial opinion.
          </p>
          <p className="mt-3">
            Beyond comparisons, we build free tools — like our AI Text Detector and AI
            Prompt Generator — to help you get more out of AI tools once you've chosen
            one. Everything on the site is free to use with no account required.
          </p>
          <p className="mt-3">
            AI tools change rapidly, and some details here may be out of date. Check the
            official site for current pricing and limits before you buy, and tell us if you
            spot a mistake so we can fix it.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink mb-3">Why Trust Us</h2>
          <ul className="space-y-3">
            <li className="flex gap-3">
              <span className="text-primary font-bold shrink-0 mt-0.5">✓</span>
              <span><strong>No paid placements.</strong> We don't accept money to feature or rank any tool. Our recommendations are earned, not bought.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold shrink-0 mt-0.5">✓</span>
              <span><strong>Open about our process.</strong> We tell you how our comparisons are made, including where we use AI.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold shrink-0 mt-0.5">✓</span>
              <span><strong>Transparent affiliate relationships.</strong> Some links on the site are affiliate links — we earn a small commission if you sign up through them, at no cost to you. This is disclosed clearly, and it never affects our ratings or verdicts.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold shrink-0 mt-0.5">✓</span>
              <span><strong>Clear verdicts.</strong> We give you a direct answer. No endless "it depends" hedging — we tell you which tool wins for which user, with reasons.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold shrink-0 mt-0.5">✓</span>
              <span><strong>Corrections welcome.</strong> If something is wrong or out of date, tell us and we will fix it.</span>
            </li>
          </ul>
        </section>

        <section className="card p-6">
          <h2 className="text-xl font-bold text-ink mb-3">Get in Touch</h2>
          <p>
            Have a question, spotted something incorrect, or want to suggest a
            comparison we haven't covered yet? We'd love to hear from you.
          </p>
          <p className="mt-3">
            Email us at{" "}
            <a
              href="mailto:hello@aitoolduel.com"
              className="text-primary hover:text-primary font-semibold"
            >
              hello@aitoolduel.com
            </a>{" "}
            — we respond to all messages within 48 hours.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/compare/chatgpt-vs-claude"
              className="btn-primary text-sm px-4 py-2"
            >
              Browse Comparisons →
            </Link>
            <Link
              href="/contact"
              className="btn-secondary text-sm px-4 py-2"
            >
              Contact Us
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}
