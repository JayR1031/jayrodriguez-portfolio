"use client";

import { ExternalLink } from "lucide-react";
import Reveal from "./Reveal";

type ResearchItem = {
  title?: string;
  label: string;
  body: string;
  link?: {
    text: string;
    href: string;
  };
};

const researchItems: ResearchItem[] = [
  {
    title: 'Is "Hidden Valence" Really Valence?',
    label: "Algoverse AI Research Program, Fall 2026. Pilot stage.",
    body: "Berg and Kaiser (2026) report that a direction added to a language model's hidden state can shift its later choices even when the visible text is identical. I am leading a candidate project that audits that result: whether the effect is specific to valence, and whether it replicates on smaller open checkpoints (OLMo 7B) across training stages. No results yet.",
    link: {
      text: "Original paper",
      href: "https://arxiv.org/abs/2609.35591",
    },
  },
  {
    title: "Cross-lingual LLM Compliance Evaluation",
    label: "CS6140 Machine Learning course project, Northeastern, Fall 2026",
    body: "Measuring how LLM compliance behavior fails across languages (English to Spanish to Portuguese) in regulated trade-compliance settings, with Puente AI as the evaluation testbed.",
  },
];

export default function Research() {
  return (
    <section
      id="research"
      className="min-h-screen flex items-center justify-center py-20 px-6"
    >
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-16 text-gradient">
          Research
        </h2>

        <div className="space-y-8">
          {researchItems.map((item, index) => (
            <Reveal
              key={item.label}
              as="div"
              delay={index * 0.05}
              className="glass-card p-8 rounded-2xl"
            >
              {item.title ? (
                <h3 className="text-2xl font-bold mb-2 text-gradient-2">
                  {item.title}
                </h3>
              ) : null}

              <p className="text-primary-400 font-medium mb-4">{item.label}</p>

              <p className="text-lg text-gray-300 leading-relaxed">
                {item.body}
              </p>

              {item.link ? (
                <div className="mt-6">
                  <a
                    href={item.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 glass-effect rounded-lg 
                             hover:border-primary-500 border border-transparent 
                             transition-all group/link"
                  >
                    <ExternalLink
                      size={18}
                      className="group-hover/link:text-primary-400"
                    />
                    <span className="text-sm">{item.link.text}</span>
                  </a>
                </div>
              ) : null}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
