'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Reveal from './Reveal'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const skillCategories = [
  {
    title: 'ML & NLP',
    skills: ['Python', 'PyTorch', 'scikit-learn', 'NumPy', 'pandas', 'Hugging Face', 'TRL', 'QLoRA', 'LangChain', 'RAG', 'LLM Evaluation', 'Post-Training'],
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Infrastructure',
    skills: ['Docker', 'Terraform', 'Google Cloud (Cloud Run)', 'Azure AI Foundry', 'AWS (ECS, RDS)', 'PostgreSQL', 'LanceDB', 'ChromaDB', 'Git', 'GitHub Actions'],
    color: 'from-orange-500 to-red-500',
  },
  {
    title: 'Mathematics',
    skills: ['Linear Algebra', 'Probability', 'Optimization'],
    color: 'from-teal-500 to-blue-500',
  },
  {
    title: 'Languages',
    skills: ['English', 'Spanish (fluent)'],
    color: 'from-blue-500 to-cyan-500',
  },
]

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (sectionRef.current) {
      const cards = sectionRef.current.querySelectorAll('.skill-card')
      
      cards.forEach((card, index) => {
        gsap.fromTo(card,
          {
            y: 100,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: index * 0.1,
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })
    }
  }, [])

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center py-20 px-6"
    >
      <div className="container mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-16 text-gradient">
          Skills & Technologies
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <Reveal
              key={category.title}
              className="skill-card glass-card p-6 rounded-xl hover:scale-105 
                       transform transition-all duration-300 group"
              as="div"
              delay={index * 0.05}
            >
              <h3 className="text-2xl font-bold mb-4 text-gradient-2">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 glass-effect rounded-full text-sm 
                             border border-primary-500/30 group-hover:border-primary-500 
                             transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
