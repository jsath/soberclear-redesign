"use client";

import { useState, useEffect } from "react";
import CopyrightYear from "./copyright-year";

const CALENDLY_URL = "https://calendly.com/soberclear";

const testimonials = [
  {
    name: "David",
    location: "Chicago",
    text: "18 months in and I have ZERO desire to drink. This was the easiest thing I've ever done. My friends can't believe how much I've changed.",
    result: "18 months sober",
  },
  {
    name: "Collin",
    location: "Texas",
    text: "Dropped 20lbs in my first 90 days. Relationship with family better than ever. My only regret is not finding this 10 years ago.",
    result: "20lbs lost",
  },
  {
    name: "Ramona",
    location: "Canada",
    text: "I joined over 2 years ago. Much to my surprise, I'm STILL going strong. This has completely changed how I view alcohol.",
    result: "2+ years strong",
  },
];

const logos = ["Google", "J.P.Morgan", "NASA", "PayPal", "Meta", "Amazon"];

const stats = [
  { number: "92%", label: "Success Rate" },
  { number: "500+", label: "Clients Helped" },
  { number: "48hrs", label: "To See Change" },
  { number: "17M+", label: "YouTube Views" },
];

const problems = [
  "Tried to quit before but always went back",
  "Use willpower but it never lasts",
  "Feel guilty after every night of drinking",
  "Worry about what it's doing to your health",
  "Hide how much you actually drink",
  "Know you'd be more successful without it",
];

const outcomes = [
  "Wake up energized instead of hungover",
  "Drop 15-25 lbs without dieting",
  "Be fully present with your family",
  "Perform at your peak in business",
  "Sleep deeper than you have in years",
  "Save $5,000+ per year on alcohol",
];

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToBook = () => {
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="relative overflow-hidden">
      {/* Ambient background */}
      <div className="fixed inset-0 bg-gradient-to-b from-obsidian via-charcoal to-obsidian -z-10" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gold/5 blur-[150px] rounded-full -z-10" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-obsidian/80 backdrop-blur-md border-b border-ash/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="font-display text-2xl font-bold text-pearl tracking-tight">
            SOBER<span className="text-gold">CLEAR</span>
          </div>
          <button
            onClick={scrollToBook}
            className="hidden sm:block px-6 py-2 text-sm font-semibold bg-gold/10 text-gold border border-gold/30 rounded hover:bg-gold/20 transition-all"
          >
            Book Free Call
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center pt-20 pb-16 px-6 relative">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 bg-gold/10 border border-gold/30 rounded-full mb-8 ${
              isVisible ? "animate-fade-up opacity-0" : "opacity-0"
            }`}
            style={{ animationFillMode: "forwards" }}
          >
            <span className="w-2 h-2 bg-success rounded-full animate-pulse" />
            <span className="text-sm text-gold font-medium">92% Success Rate — 500+ Clients</span>
          </div>

          {/* Main Headline */}
          <h1
            className={`font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6 ${
              isVisible ? "animate-fade-up opacity-0 animation-delay-200" : "opacity-0"
            }`}
            style={{ animationFillMode: "forwards" }}
          >
            Take Back Control of
            <br />
            <span className="text-gradient">Your Drinking in 48 Hours</span>
          </h1>

          {/* Subheadline */}
          <p
            className={`text-lg sm:text-xl text-silver max-w-2xl mx-auto mb-8 ${
              isVisible ? "animate-fade-up opacity-0 animation-delay-400" : "opacity-0"
            }`}
            style={{ animationFillMode: "forwards" }}
          >
            The proven system for business owners and professionals who want to stop drinking
            <span className="text-pearl font-medium"> without AA, willpower, or rehab.</span>
          </p>

          {/* CTA */}
          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 ${
              isVisible ? "animate-fade-up opacity-0 animation-delay-600" : "opacity-0"
            }`}
            style={{ animationFillMode: "forwards" }}
          >
            <button onClick={scrollToBook} className="btn-primary">
              Book Your Free Discovery Call
            </button>
            <span className="text-smoke text-sm">15 minutes • No obligation • 100% confidential</span>
          </div>

          {/* Social Proof Logos */}
          <div
            className={`${isVisible ? "animate-fade-in opacity-0 animation-delay-600" : "opacity-0"}`}
            style={{ animationFillMode: "forwards", animationDelay: "0.8s" }}
          >
            <p className="text-xs text-smoke uppercase tracking-widest mb-4">
              Professionals from these companies trust us*
            </p>
            <div className="flex flex-wrap justify-center gap-6 sm:gap-10">
              {logos.map((logo) => (
                <span key={logo} className="text-ash font-display font-semibold text-lg sm:text-xl">
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-12 border-y border-ash/50 bg-charcoal/50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-3xl sm:text-4xl font-bold text-gold mb-1">
                  {stat.number}
                </div>
                <div className="text-sm text-smoke uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem/Agitation */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-center mb-4">
            You&apos;ve Already Tried Everything
          </h2>
          <p className="text-silver text-center max-w-2xl mx-auto mb-12">
            If willpower worked, you would have quit by now. You&apos;re not weak.
            <span className="text-pearl"> You&apos;re using the wrong method.</span>
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            {problems.map((problem) => (
              <div
                key={problem}
                className="flex items-center gap-4 p-4 bg-gradient-to-r from-red-500/5 to-transparent border-l-2 border-red-500/50"
              >
                <span className="text-red-400 text-lg">✗</span>
                <span className="text-pearl">{problem}</span>
              </div>
            ))}
          </div>

          <p className="text-center text-xl text-pearl mt-12 font-medium">
            Sound familiar? <span className="text-gold">There&apos;s a better way.</span>
          </p>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* Solution */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-gold text-sm uppercase tracking-widest mb-4 block">
              The Soberclear Method
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
              First Principles Thinking
              <br />
              <span className="text-gradient">Applied to Alcohol</span>
            </h2>
            <p className="text-silver max-w-2xl mx-auto">
              The same mental model Elon Musk used to build SpaceX for $2M instead of $65M.
              We use it to rewire how you see alcohol — permanently.
            </p>
          </div>

          <div className="card p-8 sm:p-12 mb-12">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center">
                  <span className="text-2xl">🧠</span>
                </div>
                <h3 className="font-display font-bold text-lg mb-2 text-pearl">Reframe Your Mind</h3>
                <p className="text-silver text-sm">
                  Change how you VIEW alcohol. When you see it for what it truly is, you won&apos;t want it.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center">
                  <span className="text-2xl">⚡</span>
                </div>
                <h3 className="font-display font-bold text-lg mb-2 text-pearl">No Willpower Needed</h3>
                <p className="text-silver text-sm">
                  This isn&apos;t about resisting temptation. It&apos;s about removing the desire entirely.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center">
                  <span className="text-2xl">🏆</span>
                </div>
                <h3 className="font-display font-bold text-lg mb-2 text-pearl">Join Winners</h3>
                <p className="text-silver text-sm">
                  A private community of 500+ business owners and professionals on the same journey.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <button onClick={scrollToBook} className="btn-primary">
              See If You Qualify
            </button>
          </div>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* Outcomes */}
      <section className="py-20 px-6 relative">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-center mb-4">
            What&apos;s Waiting For You
            <br />
            <span className="text-gradient">On The Other Side</span>
          </h2>
          <p className="text-silver text-center max-w-2xl mx-auto mb-12">
            Our clients don&apos;t just stop drinking. They transform their entire lives.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            {outcomes.map((outcome) => (
              <div
                key={outcome}
                className="flex items-center gap-4 p-4 bg-gradient-to-r from-success/5 to-transparent border-l-2 border-success/50"
              >
                <span className="text-success text-lg">✓</span>
                <span className="text-pearl">{outcome}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* Testimonials */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-gold text-sm uppercase tracking-widest mb-4 block">Real Results</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">
              500+ Lives Transformed
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div key={testimonial.name} className="card p-6 sm:p-8">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-gold">★</span>
                  ))}
                </div>
                <p className="text-pearl mb-6 leading-relaxed">&ldquo;{testimonial.text}&rdquo;</p>
                <div className="flex items-center justify-between border-t border-ash pt-4">
                  <div>
                    <div className="font-semibold text-pearl">{testimonial.name}</div>
                    <div className="text-sm text-smoke">{testimonial.location}</div>
                  </div>
                  <div className="px-3 py-1 bg-success/10 text-success text-sm rounded">
                    {testimonial.result}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* How It Works */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-gold text-sm uppercase tracking-widest mb-4 block">The Process</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">
              How It Works
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                step: "01",
                title: "15-Minute Discovery Call",
                desc: "We'll see if this method is right for you. No sales pressure. Just a conversation.",
              },
              {
                step: "02",
                title: "Complete The Program",
                desc: "Watch our video series over 2-7 days. From home, on your schedule. The reframe happens here.",
              },
              {
                step: "03",
                title: "Join The Community",
                desc: "Connect with 500+ business owners and professionals. Ongoing support and coaching.",
              },
              {
                step: "04",
                title: "Live Your New Life",
                desc: "More energy. Better relationships. Peak performance. This is your new normal.",
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-6 p-6 card">
                <div className="font-display text-4xl font-bold text-gold/30">{item.step}</div>
                <div>
                  <h3 className="font-display font-bold text-lg text-pearl mb-1">{item.title}</h3>
                  <p className="text-silver">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* Who This Is For */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
              Is This For You?
            </h2>
            <p className="text-silver">This program is specifically designed for:</p>
          </div>

          <div className="card p-8 sm:p-12">
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                "Business owners and executives",
                "High-achieving professionals",
                "People who drink to 'take the edge off'",
                "Those who've tried (and failed) before",
                "Anyone tired of AA and 12-step programs",
                "People ready for a science-based approach",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="text-gold">→</span>
                  <span className="text-pearl">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="book" className="py-24 px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-gold/5 to-transparent" />
        <div className="max-w-3xl mx-auto text-center relative">
          <span className="text-gold text-sm uppercase tracking-widest mb-4 block">
            Ready to Change?
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            Your New Life Starts
            <br />
            <span className="text-gradient">With One Conversation</span>
          </h2>
          <p className="text-silver text-lg mb-8 max-w-xl mx-auto">
            Book a free 15-minute discovery call. We&apos;ll figure out if this method is right for you.
            No pressure. 100% confidential.
          </p>

          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-block mb-6"
          >
            Book Your Free Call Now
          </a>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-smoke">
            <span className="flex items-center gap-2">
              <span className="text-success">✓</span> Free 15-min call
            </span>
            <span className="flex items-center gap-2">
              <span className="text-success">✓</span> No obligation
            </span>
            <span className="flex items-center gap-2">
              <span className="text-success">✓</span> 100% confidential
            </span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-ash/50">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="font-display text-xl font-bold text-pearl">
              SOBER<span className="text-gold">CLEAR</span>
            </div>
            <div className="flex gap-6 text-sm text-smoke">
              <a href="#" className="hover:text-pearl transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-pearl transition-colors">Terms</a>
              <a href="#" className="hover:text-pearl transition-colors">Contact</a>
            </div>
            <div className="text-sm text-smoke">
              © <CopyrightYear /> Soberclear. All rights reserved.
            </div>
          </div>
          <p className="text-xs text-smoke/50 text-center mt-8 max-w-3xl mx-auto">
            *Company names are used for identification only; no endorsement implied. The information on this website is not meant to be used as a substitute for medical advice. Success depends on your commitment to the program.
          </p>
        </div>
      </footer>
    </main>
  );
}
