import React, { useState } from 'react';

// Answers reflect what the README says the platform does today.
const faqs = [
  {
    question: 'What does MicrOps do when I paste a repo?',
    answer:
      'It inspects the repo, builds a container image on an isolated build runner, pushes it to Amazon ECR and runs it on ECS Fargate behind a load balancer. Build logs stream to your dashboard while it runs.',
  },
  {
    question: 'Which languages and frameworks does it detect?',
    answer:
      'Node.js, Python, Go and Java projects, including Next.js, Vite, NestJS, Express, FastAPI, Django and Flask. Other projects in those runtimes fall back to a generic setup.',
  },
  {
    question: 'Can I deploy to my own AWS account?',
    answer:
      'Yes. Bring Your Own Cloud uses GitHub Actions with OIDC, so MicrOps hands out short-lived credentials instead of asking for your access keys.',
  },
  {
    question: 'What happens to my app when nobody uses it?',
    answer:
      'Services that stay idle for 15 minutes scale down to zero tasks to save cost. The first request after that is slower while a task starts again.',
  },
  {
    question: 'What if my build fails?',
    answer:
      'MicrOps reads the build log, matches it against its built-in rules, falls back to an AI analysis, and suggests a fix with a confidence score. You can apply it in one click and the build retries.',
  },
];

export const LandingFaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 px-6 sm:px-12 max-w-6xl mx-auto select-none border-t border-[#1C1B1B]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-4 space-y-5">
          <span className="inline-block rounded-md border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-neutral-400">
            FAQ
          </span>
          <h2 className="font-headline-md text-4xl sm:text-5xl font-semibold leading-[1.1] text-[#F5F5F0]">
            Questions, answered.
          </h2>
          <p className="font-body-md text-sm sm:text-base text-neutral-400 leading-relaxed">
            What the platform does today, in plain terms.
          </p>
        </div>

        <div className="lg:col-span-8 border-t border-white/10">
          {faqs.map((faq, index) => (
            <div key={faq.question} className="border-b border-white/10">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                aria-expanded={openIndex === index}
                className="w-full py-6 text-left flex justify-between items-center gap-6"
              >
                <span
                  className={`font-body-md text-lg sm:text-xl transition-colors ${
                    openIndex === index ? 'text-[#F5F5F0]' : 'text-neutral-400 hover:text-neutral-200'
                  }`}
                >
                  {faq.question}
                </span>
                <span className={`text-gold font-mono text-xl transition-transform duration-300 shrink-0 ${openIndex === index ? 'rotate-45' : ''}`}>
                  +
                </span>
              </button>
              {openIndex === index && (
                <div className="pb-6 pr-10 text-neutral-400 font-body-md text-sm sm:text-base leading-relaxed">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
