import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { GraduationCap, MapPin, Sparkles } from 'lucide-react';

const timeline = [
  { year: '2021 – Present', title: 'B.Tech Computer Science', institution: 'College of Engineering & Technology, Bhubaneswar' },
];

const AboutSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="section-padding relative">
      <div className="container mx-auto max-w-4xl" ref={ref}>
        <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 mx-auto mb-12 rounded-full" style={{ background: 'var(--gradient-primary)' }} />

          <div className="glass-card p-8 md:p-10">
            <div className="flex items-center gap-2 text-muted-foreground mb-4">
              <MapPin size={16} />
              <span className="text-sm">Bhubaneswar, Odisha, India</span>
            </div>
            <p className="text-foreground/80 leading-relaxed text-lg mb-8">
              Motivated B.Tech Computer Science student passionate about <span className="text-primary font-medium">AI</span>, <span className="text-accent font-medium">cloud computing</span>, and <span className="gradient-text font-medium">full-stack development</span>. Skilled in solving real-world problems through innovative and scalable solutions. I thrive at the intersection of technology and business strategy.
            </p>

            <div className="flex items-center gap-2 mb-6">
              <GraduationCap size={20} className="text-primary" />
              <h3 className="font-heading text-xl font-semibold">Education</h3>
            </div>

            {timeline.map((item, i) => (
              <div key={i} className="flex gap-4 items-start">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-primary animate-pulse-glow" />
                  <div className="w-px h-full bg-border" />
                </div>
                <div className="pb-4">
                  <span className="text-xs font-medium text-primary tracking-wider uppercase">{item.year}</span>
                  <h4 className="font-heading font-semibold mt-1">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.institution}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
