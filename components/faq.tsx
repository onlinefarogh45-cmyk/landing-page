'use client';

import { useState } from 'react';

const faqs = [
  {
    question: 'How does DevAI generate code?',
    answer: 'DevAI uses advanced machine learning models trained on millions of code repositories to understand patterns and generate clean, production-ready code based on your requirements.',
  },
  {
    question: 'Can I customize the generated code?',
    answer: 'Absolutely! All generated code is fully customizable. You have complete control over every aspect and can modify, extend, or integrate with your existing systems.',
  },
  {
    question: 'What technologies are supported?',
    answer: 'DevAI supports all modern web technologies including React, Vue, Next.js, TypeScript, Tailwind CSS, and many more. New technologies are added regularly.',
  },
  {
    question: 'Is my code secure?',
    answer: 'Yes, security is our top priority. All code is generated securely, and we comply with GDPR, CCPA, and other major data protection regulations.',
  },
  {
    question: 'Can I use DevAI for commercial projects?',
    answer: 'Yes! DevAI can be used for commercial projects on all plans. Enterprise plans include additional commercial usage rights and guarantees.',
  },
  {
    question: 'Do you offer team collaboration?',
    answer: 'Yes, the Pro and Enterprise plans include team collaboration features. You can invite team members and work together on projects.',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4 text-white">
          Frequently Asked Questions
        </h2>
        <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
          Everything you need to know about DevAI
        </p>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="glass rounded-lg overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-white/5 transition"
              >
                <h3 className="text-left font-bold text-white">{faq.question}</h3>
                <svg
                  className={`w-5 h-5 text-blue-400 transition-transform ${
                    openIndex === i ? 'transform rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </button>

              {openIndex === i && (
                <div className="px-6 pb-4 border-t border-white/10">
                  <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
