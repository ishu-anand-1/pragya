import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Briefcase } from 'lucide-react';

const experiences = [
  {
    role: 'AI + Azure Intern',
    company: 'Edunet Foundation',
    period: '2024',
    highlights: [
      'Built AI-powered solutions using Azure cloud services',
      'Developed and deployed machine learning models at scale',
      'Contributed to real-world enterprise AI projects',
    ],
  },
  {
    role: 'Java Trainee',
    company: 'CTTC Bhubaneswar',
    period: '2023',
    highlights: [
      'Mastered advanced Java programming concepts & OOP',
      'Built enterprise-grade applications with clean architecture',
      'Worked on database integration and API development',
    ],
  },
  {
    role: 'Frontend & React Developer',
    company: 'Web Masters',
    period: '2023',
    highlights: [
      'Developed responsive web applications using React',
      'Implemented Git-based collaboration workflows',
      'Delivered high-quality UI/UX following modern standards',
    ],
  },
];

const ExperienceSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="experience" className="section-padding relative">
      <div className="container mx-auto max-w-4xl" ref={ref}>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-4">
          Work <span className="gradient-text">Experience</span>
        </h2>
        <div className="w-20 h-1 mx-auto mb-12 rounded-full" style={{ background: 'var(--gradient-primary)' }} />

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          {experiences.map((exp, i) => (
            <div
              key={i}
              className={`relative mb-12 md:mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${i * 200}ms` }}
            >
              <div className={`flex flex-col md:flex-row items-start gap-4 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-primary -translate-x-1/2 mt-2 animate-pulse-glow z-10" />

                <div className={`ml-10 md:ml-0 md:w-[45%] ${i % 2 === 0 ? 'md:ml-auto md:pl-12' : 'md:mr-auto md:pr-12 md:text-right'}`}>
                  <div className="glass-card p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Briefcase size={16} className="text-primary" />
                      <span className="text-xs font-medium text-primary tracking-wider uppercase">{exp.period}</span>
                    </div>
                    <h3 className="font-heading text-lg font-semibold mb-1">{exp.role}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{exp.company}</p>
                    <ul className="space-y-1.5">
                      {exp.highlights.map((h, j) => (
                        <li key={j} className="text-sm text-foreground/70 flex items-start gap-2">
                          <span className="w-1 h-1 rounded-full bg-accent mt-2 shrink-0" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
