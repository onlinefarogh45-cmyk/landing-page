'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Image from 'next/image';

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subheadingRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }
      );

      gsap.fromTo(
        subheadingRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: 'power2.out' }
      );

      gsap.fromTo(
        buttonsRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.4, ease: 'power2.out' }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Background orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl opacity-50"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Heading */}
        <h1
          ref={headingRef}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold text-center mb-6 leading-tight gradient-text"
        >
          Build Better Websites Faster
        </h1>

        {/* Subheading */}
        <p
          ref={subheadingRef}
          className="text-xl text-gray-300 text-center mb-8 max-w-2xl mx-auto leading-relaxed"
        >
          DevAI uses advanced AI to generate production-ready code, automate responsive design, and deploy instantly. The future of web development is here.
        </p>

        {/* Buttons */}
        <div
          ref={buttonsRef}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-blue-500/50 transition transform hover:scale-105">
            Start Building Now
          </button>

          <button className="px-8 py-3 glass text-white rounded-lg font-medium hover:bg-white/10 transition">
            Watch Demo
          </button>
        </div>

        {/* Preview Section */}
        <div className="mt-16 rounded-xl overflow-hidden glass relative aspect-video">

          {/* REAL IMAGE (put inside /public folder) */}
          <Image
            src="/design-system-abstract.png"
            alt="AI Product Preview"
            fill
            className="object-cover"
          />

          {/* Overlay fallback text */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
            <p className="text-gray-200 text-lg font-medium">
              AI-Powered Product Preview
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}