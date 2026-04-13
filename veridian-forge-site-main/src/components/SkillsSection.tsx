import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Brain, Code2, Cloud, Database, Globe, Terminal, Cpu, GitBranch } from 'lucide-react';

const skills = [
  { name: 'Python', icon: Terminal, level: 90 },
  { name: 'Java', icon: Code2, level: 85 },
  { name: 'AI / ML', icon: Brain, level: 88 },
  { name: 'React', icon: Globe, level: 82 },
  { name: 'DevOps', icon: GitBranch, level: 78 },
  { name: 'Cloud (Azure)', icon: Cloud, level: 80 },
  { name: 'Big Data', icon: Database, level: 75 },
  { name: 'Full Stack', icon: Cpu, level: 85 },
];

const SkillsSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="skills" className="section-padding relative">
      <div className="container mx-auto max-w-5xl" ref={ref}>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-4">
          Technical <span className="gradient-text">Skills</span>
        </h2>
        <div className="w-20 h-1 mx-auto mb-12 rounded-full" style={{ background: 'var(--gradient-primary)' }} />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {skills.map((skill, i) => (
            <div
              key={skill.name}
              className={`glass-card p-6 text-center group cursor-default transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl flex items-center justify-center bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <skill.icon size={24} className="text-primary group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="font-heading font-semibold text-sm mb-3">{skill.name}</h3>
              <div className="w-full h-1.5 rounded-full bg-secondary overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-1000 ease-out"
                  style={{
                    width: isVisible ? `${skill.level}%` : '0%',
                    background: 'var(--gradient-primary)',
                    transitionDelay: `${i * 100 + 300}ms`,
                  }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2">{skill.level}%</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
