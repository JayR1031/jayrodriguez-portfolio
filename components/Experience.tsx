"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GraduationCap, Briefcase, Award, Users } from "lucide-react";
import Reveal from "./Reveal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const experiences = [
  {
    type: "work",
    icon: Briefcase,
    title: "AI Engineer",
    organization: "diGenius AI",
    period: "May 2026 to present",
    description:
      "Enterprise AI platform (Portal, Buying, Brain, Cash Recon) with RAG over 3,000+ corporate records on LangChain and Azure AI Foundry, automated deployments, and CI/CD security gates with Trivy and Gitleaks.",
    color: "from-green-500 to-emerald-500",
  },
  {
    type: "work",
    icon: Briefcase,
    title: "Founder",
    organization: "Puente AI",
    period: "May 2026 to present",
    description:
      "Trade-compliance and payment-routing platform for the US to Latin America corridor using RAG (LanceDB, Google Cloud Run), and a testbed for evaluating cross-lingual LLM compliance across English, Spanish, and Portuguese.",
    color: "from-cyan-500 to-blue-600",
  },
  {
    type: "work",
    icon: Briefcase,
    title: "AI Evaluator",
    organization: "Mercor Intelligence",
    period: "Present",
    description:
      "Evaluate frontier-model outputs across generalist, healthcare, and power-user domains using rubric-based scoring and preference judgments.",
    color: "from-fuchsia-500 to-purple-600",
  },
  {
    type: "leadership",
    icon: Users,
    title: "Miami Lead",
    organization: "The AI Collective",
    period: "2025 to present",
    description: "",
    color: "from-indigo-500 to-purple-500",
    link: "https://www.aicollective.com/",
  },
  {
    type: "leadership",
    icon: Users,
    title: "Graduate Student Advisory Board",
    organization: "Khoury College",
    period: "2025 to present",
    description: "",
    color: "from-violet-500 to-purple-600",
  },
  {
    type: "education",
    icon: Award,
    title: "Google GEAR Program participant",
    organization: "",
    period: "2026 to present",
    description: "",
    color: "from-red-500 to-orange-500",
  },
  {
    type: "leadership",
    icon: Users,
    title: "Founding Chapter President",
    organization: "INIT at Northeastern",
    period: "July 2025 to September 2026",
    description: "",
    color: "from-sky-500 to-blue-600",
  },
  {
    type: "education",
    icon: GraduationCap,
    title: "MS in Computer Science (ML/AI concentration)",
    organization: "Northeastern University",
    period: "Expected 2027",
    description: "",
    color: "from-blue-500 to-cyan-500",
  },
  {
    type: "education",
    icon: GraduationCap,
    title: "Bachelor of Applied Science, Supply Chain Management",
    organization: "Broward College",
    period: "2021",
    description: "",
    color: "from-teal-500 to-blue-500",
  },
  {
    type: "education",
    icon: Award,
    title: "Google Associate Cloud Engineer",
    organization: "",
    period: "2026",
    description: "",
    color: "from-amber-500 to-orange-600",
  },
  {
    type: "education",
    icon: Award,
    title: "Future of AI",
    organization: "BlueDot Impact",
    period: "November 2026",
    description: "Credential ID rec9IVaO0sA22GCRq.",
    color: "from-rose-500 to-orange-500",
  },
  {
    type: "education",
    icon: Award,
    title: "AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents",
    organization: "Udemy",
    period: "November 2026",
    description: "33.5 hours.",
    color: "from-slate-500 to-blue-500",
  },
  {
    type: "education",
    icon: Award,
    title: "Machine Learning with Python - Level 1",
    organization: "IBM",
    period: "",
    description: "",
    color: "from-blue-600 to-indigo-500",
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (sectionRef.current) {
      const items = sectionRef.current.querySelectorAll(".experience-item");

      items.forEach((item, index) => {
        gsap.fromTo(
          item,
          {
            x: index % 2 === 0 ? -100 : 100,
            opacity: 0,
          },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            delay: index * 0.2,
            scrollTrigger: {
              trigger: item,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center py-20 px-6"
    >
      <div className="container mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-16 text-gradient">
          Experience & Education
        </h2>

        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => {
            const Icon = exp.icon;
            return (
              <Reveal
                as="div"
                delay={index * 0.05}
                key={`${exp.title}-${exp.organization}-${exp.period}`}
                className="experience-item glass-card p-8 rounded-2xl 
                         hover:scale-[1.02] transform transition-all duration-300 group"
              >
                <div className="flex flex-col md:flex-row gap-6 items-start">
                  <div
                    className={`w-16 h-16 rounded-xl bg-gradient-to-br ${exp.color} 
                                flex items-center justify-center flex-shrink-0 
                                group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                      <h3 className="text-2xl font-bold text-gradient-2">
                        {exp.title}
                      </h3>
                      {exp.period ? (
                        <span className="text-primary-400 font-medium">
                          {exp.period}
                        </span>
                      ) : null}
                    </div>

                    {exp.organization ? (
                      <p className="text-primary-400 text-lg mb-3">
                        {exp.link ? (
                          <a
                            href={exp.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline"
                          >
                            {exp.organization}
                          </a>
                        ) : (
                          exp.organization
                        )}
                      </p>
                    ) : null}

                    {exp.description ? (
                      <p className="text-gray-300 leading-relaxed">
                        {exp.description}
                      </p>
                    ) : null}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
