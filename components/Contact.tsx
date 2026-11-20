"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Github, Linkedin, Twitter } from "lucide-react";
import Reveal from "./Reveal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (sectionRef.current) {
      const elements = sectionRef.current.querySelectorAll(".contact-element");

      gsap.fromTo(
        elements,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center py-20 px-6"
    >
      <div className="container mx-auto max-w-3xl">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-4 text-gradient contact-element">
          Let&apos;s Connect
        </h2>
        <p className="text-center text-gray-400 mb-10 text-lg contact-element">
          Open to ML Engineer, Research Engineer, and Forward-Deployed /
          Applied AI roles focused on LLM evaluation, post-training, RAG, and
          applied research. Let&apos;s talk.
        </p>

        <div className="text-center mb-12 contact-element">
          <a
            href="mailto:jayalexander1127@gmail.com"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-700 
                     rounded-full font-semibold hover:scale-105 transform transition-all duration-300 
                     shadow-lg shadow-primary-500/50"
          >
            <Mail size={20} />
            Email Jay
          </a>
        </div>

        <Reveal as="div" className="contact-element grid sm:grid-cols-2 gap-4">
          <div className="glass-card p-4 rounded-lg">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-primary-400 flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-sm text-gray-400">Email</p>
                <a
                  href="mailto:jayalexander1127@gmail.com"
                  className="text-primary-400 hover:text-primary-300 transition-colors break-all"
                >
                  jayalexander1127@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div className="glass-card p-4 rounded-lg">
            <div className="flex items-center gap-3">
              <Github className="w-5 h-5 text-primary-400 flex-shrink-0" />
              <div>
                <p className="text-sm text-gray-400">GitHub</p>
                <a
                  href="https://github.com/JayR1031"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-400 hover:text-primary-300 transition-colors"
                >
                  @JayR1031
                </a>
              </div>
            </div>
          </div>

          <div className="glass-card p-4 rounded-lg">
            <div className="flex items-center gap-3">
              <Linkedin className="w-5 h-5 text-primary-400 flex-shrink-0" />
              <div>
                <p className="text-sm text-gray-400">LinkedIn</p>
                <a
                  href="https://www.linkedin.com/in/jay-rod/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-400 hover:text-primary-300 transition-colors"
                >
                  Jay Rodriguez
                </a>
              </div>
            </div>
          </div>

          <div className="glass-card p-4 rounded-lg">
            <div className="flex items-center gap-3">
              <Twitter className="w-5 h-5 text-primary-400 flex-shrink-0" />
              <div>
                <p className="text-sm text-gray-400">X (Twitter)</p>
                <a
                  href="https://x.com/jayrodriguez87"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-400 hover:text-primary-300 transition-colors"
                >
                  @jayrodriguez87
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
