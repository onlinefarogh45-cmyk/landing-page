'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: '⚡',
    title: 'AI Code Generation',
    description: 'Generate production-ready code from simple descriptions using advanced AI models.',
  },
  {
    icon: '🚀',
    title: 'Fast Deployment',
    description: 'Deploy your site in seconds with one-click deployment and auto-scaling.',
  },
  {
    icon: '🎨',
    title: 'Smart UI Builder',
    description: 'Intelligent UI components that adapt to your design system automatically.',
  },
  {
    icon: '📱',
    title: 'Responsive Design',
    description: 'Automatic responsive design that works perfectly on all devices.',
  },
  {
    icon: '🔧',
    title: 'Easy Customization',
    description: 'Full control to customize every aspect of your generated website.',
  },
  {
    icon: '⚙️',
    title: 'SEO Optimized',
    description: 'Built-in SEO optimization to help your site rank higher.',
  },
];

export function Features() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = sectionRef.current?.querySelectorAll('.feature-card');
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top center',
              end: 'center center',
              scrub: 1,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="features" ref={sectionRef} className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4 text-white">
          Powerful Features
        </h2>
        <p className="text-center text-gray-400 mb-16 max-w-2xl mx-auto">
          Everything you need to build amazing websites with AI
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className="feature-card glass rounded-xl p-6 hover:bg-white/10 transition transform hover:scale-105"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
