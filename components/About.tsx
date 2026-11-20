"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GraduationCap, MapPin, Languages, Award } from "lucide-react";
import Image from "next/image";
import Reveal from "./Reveal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [imageSrc, setImageSrc] = useState<string>("/profile.jpg");

  // Try different image formats
  useEffect(() => {
    const imageFormats = ["/profile.jpg", "/profile.jpeg", "/profile.png", "/profile.webp"];
    let currentIndex = 0;

    const checkImage = (src: string) => {
      const img = new window.Image();
      img.onload = () => setImageSrc(src);
      img.onerror = () => {
        currentIndex++;
        if (currentIndex < imageFormats.length) {
          checkImage(imageFormats[currentIndex]);
        } else {
          // Fallback to GitHub image if no local image found
          setImageSrc("https://github.com/JayR1031.png");
        }
      };
      img.src = src;
    };

    checkImage(imageFormats[0]);
  }, []);

  useEffect(() => {
    if (contentRef.current && imageRef.current) {
      gsap.fromTo(
        contentRef.current.children,
        {
          x: -100,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        imageRef.current,
        {
          x: 100,
          opacity: 0,
          scale: 0.8,
        },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center py-20 px-6"
    >
      <div className="container mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-16 text-gradient">
          About Me
        </h2>

        <Reveal as="div" className="grid md:grid-cols-2 gap-12 items-center">
          <div ref={contentRef} className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
              I build and evaluate LLM systems for industries where a wrong
              answer has consequences: customs and trade compliance, healthcare,
              and cross-border payments. At diGenius AI I ship an enterprise AI
              platform (Portal, Buying, Brain, Cash Recon) with RAG over 3,000+
              corporate records on LangChain and Azure AI Foundry, automated
              deployments, and CI/CD security gates with Trivy and Gitleaks. At
              Puente AI, which I founded, I run a trade-compliance and
              payment-routing platform for the US to Latin America corridor
              using RAG (LanceDB, Google Cloud Run). It also serves as a
              testbed for evaluating cross-lingual LLM compliance behavior
              across English, Spanish, and Portuguese.
            </p>

            <p className="text-lg text-gray-300 leading-relaxed">
              I came to machine learning from the customer&apos;s side: a
              degree in supply-chain management, then six years selling
              compliance-driven products to restaurants, law firms, healthcare
              providers, and financial institutions. That domain context shapes
              my work at Mercor Intelligence, where I evaluate frontier-model
              outputs across generalist, healthcare, and power-user domains
              with rubric-based scoring and preference judgments, and through
              Algoverse AI Research on cross-lingual LLM compliance and AI
              safety/interpretability. I am completing an MS in Computer
              Science (ML/AI concentration, expected 2027) at Northeastern
              University, serve on the Graduate Student Advisory Board, and
              serve as Miami Lead for The AI Collective. I previously founded
              and led INIT at Northeastern Miami as Founding Chapter President.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-8">
              <div className="glass-card p-3 sm:p-4 rounded-lg min-w-0">
                <GraduationCap className="w-6 h-6 sm:w-8 sm:h-8 text-primary-400 mb-2" />
                <h3 className="font-semibold mb-1 text-sm sm:text-base break-words">
                  <span className="hidden sm:inline">Northeastern</span>
                  <span className="sm:hidden">NEU</span>
                </h3>
                <p className="text-xs sm:text-sm text-gray-400 break-words">MS CS (ML/AI)</p>
              </div>
              <div className="glass-card p-3 sm:p-4 rounded-lg min-w-0">
                <MapPin className="w-6 h-6 sm:w-8 sm:h-8 text-primary-400 mb-2" />
                <h3 className="font-semibold mb-1 text-sm sm:text-base break-words">Location</h3>
                <p className="text-xs sm:text-sm text-gray-400 break-words">United States</p>
              </div>
              <div className="glass-card p-3 sm:p-4 rounded-lg min-w-0">
                <Languages className="w-6 h-6 sm:w-8 sm:h-8 text-primary-400 mb-2" />
                <h3 className="font-semibold mb-1 text-sm sm:text-base break-words">Languages</h3>
                <p className="text-xs sm:text-sm text-gray-400 break-words">English, Spanish</p>
              </div>
              <div className="glass-card p-3 sm:p-4 rounded-lg min-w-0">
                <Award className="w-6 h-6 sm:w-8 sm:h-8 text-primary-400 mb-2" />
                <h3 className="font-semibold mb-1 text-sm sm:text-base break-words">AI Collective</h3>
                <p className="text-xs sm:text-sm text-gray-400 break-words">
                  <a
                    href="https://www.aicollective.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary-300 transition-colors break-words"
                  >
                    <span className="hidden sm:inline">Miami Lead</span>
                    <span className="sm:hidden">Miami Lead</span>
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div ref={imageRef} className="relative">
            <div className="glass-card p-8 rounded-2xl">
              <div
                className="aspect-square rounded-lg bg-gradient-to-br from-gray-800 via-gray-900 to-black 
                            flex items-center justify-center overflow-hidden relative
                            border border-gray-700/50"
              >
                <div className="absolute inset-0" style={{ 
                  transform: 'scale(0.70)', 
                  transformOrigin: 'center center',
                  top: '-5%'
                }}>
                  <Image
                    src={imageSrc}
                    alt="Jay Rodriguez"
                    fill
                    className="object-contain rounded-lg"
                    style={{ objectPosition: 'center top' }}
                    onError={() => {
                      // Final fallback to GitHub image
                      setImageSrc("https://github.com/JayR1031.png");
                    }}
                  />
                </div>
              </div>
              <div
                className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-primary-400 
                            to-primary-600 rounded-full blur-2xl opacity-50"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
