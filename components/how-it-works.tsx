'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: '01',
    title: 'Describe Your Vision',
    description: 'Tell DevAI what you want to build using natural language.',
  },
  {
    number: '02',
    title: 'AI Generates Code',
    description: 'Our AI instantly generates production-ready code and designs.',
  },
  {
    number: '03',
    title: 'Deploy & Launch',
    description: 'One-click deployment to get your site live in seconds.',
  },
];

export function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const steps = sectionRef.current?.querySelectorAll('.step-item');
      if (steps) {
        gsap.fromTo(
          steps,
          { opacity: 0, x: -50 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            stagger: 0.2,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top center',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="how-it-works" ref={sectionRef} className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4 text-white">
          How It Works
        </h2>
        <p className="text-center text-gray-400 mb-16 max-w-2xl mx-auto">
          Three simple steps to build your next website
        </p>

        <div className="space-y-8">
          {steps.map((step, i) => (
            <div key={i} className="step-item flex gap-6 md:gap-12 items-start">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-16 w-16 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500">
                  <span className="text-white font-bold text-lg">{step.number}</span>
                </div>
              </div>
              <div className="pt-2">
                <h3 className="text-2xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
