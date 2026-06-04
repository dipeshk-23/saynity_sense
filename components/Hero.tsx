"use client";

import Link from "next/link";

interface HeroProps {
  onScrollToWaitlist: () => void;
}

export default function Hero({ onScrollToWaitlist }: HeroProps) {
  return (
    <section className="max-w-5xl mx-auto px-6 mb-32 text-center pt-16">

      {/* Main Headline */}
      <h1 className="font-display-lg text-4xl md:text-6xl text-on-surface mb-6 max-w-3xl mx-auto leading-tight font-bold tracking-tight">
        For when you don't know<br />
        <span className="text-primary">what to say at work.</span>
      </h1>

      {/* Subtitle */}
      <p className="font-body-md text-base text-on-surface-variant mb-10 max-w-xl mx-auto">
        Saynity helps you handle awkward workplace messages instantly, confidently, and without second-guessing.
      </p>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto">
        <Link
          href="/dashboard"
          className="flex-1 bg-primary text-on-primary font-headline-sm text-center py-4 rounded-xl hover:scale-[1.02] active:scale-95 transition-all primary-glow text-base font-bold shadow-lg shadow-primary/10"
        >
          Try Now — It's Free
        </Link>
        <button
          onClick={onScrollToWaitlist}
          className="flex-1 glass-card text-on-surface font-headline-sm py-4 rounded-xl hover:bg-surface-variant/20 transition-all text-base font-bold cursor-pointer"
        >
          Join Waitlist
        </button>
      </div>

      {/* Visual Mockup Anchor */}
      <div className="mt-20 relative">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[300px] bg-primary/5 blur-[120px] rounded-full -z-10"></div>
        <div className="glass-card rounded-2xl overflow-hidden shadow-2xl border border-outline-variant/30 relative group">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-20 pointer-events-none"></div>
          {/* We replace the online screenshot with a high fidelity local mockup image or we use the remote URL from the stitch design */}
          <img
            alt="Saynity Workplace App Mockup"
            className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-[1.01]"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcD9jxsoApt0m3KNIxGrrbH6RxBa7PH_BDXL7wkh5Y3W7ViDgtfFLH8G3R3f1b9-I24iM-o68Xe--zVe4jLEbASbwADzKMMzs6g0Lk1bET8klIYA2585Cxdb9oRrsiv0BwLDc42V5Uf1egoptCi0i4-_zsMsI-_nGNtucDUZGBM28OdZTTS0VKHPb_WVFydTkhBUf1IY4bP3SvNSsv570XmnU3K_zzhISqywoF6HOZh1Ljc3RG4-gxFrHA7FgazXJ2xkSS2_5YaI4"
          />
        </div>
      </div>
    </section>
  );
}
