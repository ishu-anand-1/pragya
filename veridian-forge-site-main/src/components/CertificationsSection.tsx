import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Award, Code2, Brain, GitBranch, Database, Terminal, Cloud } from 'lucide-react';

const certs = [
  { name: 'Full Stack Development', issuer: 'Web Masters', icon: Code2 },
  { name: 'Python Programming', issuer: 'Udemy', icon: Terminal },
  { name: 'Java Programming', issuer: 'CTTC', icon: Code2 },
  { name: 'AI & Machine Learning', issuer: 'Udemy', icon: Brain },
  { name: 'DevOps', issuer: 'Professional', icon: GitBranch },
  { name: 'Big Data Analytics', issuer: 'Professional', icon: Database },
];

const CertificationsSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding relative">
      <div className="container mx-auto max-w-5xl" ref={ref}>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-4">
          <span className="gradient-text">Certifications</span>
        </h2>
        <div className="w-20 h-1 mx-auto mb-12 rounded-full" style={{ background: 'var(--gradient-primary)' }} />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {certs.map((cert, i) => (
            <div
              key={cert.name}
              className={`glass-card p-6 text-center group transition-all duration-500 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="w-10 h-10 mx-auto mb-3 rounded-lg flex items-center justify-center bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <cert.icon size={20} className="text-primary" />
              </div>
              <h3 className="font-heading text-sm font-semibold mb-1">{cert.name}</h3>
              <p className="text-xs text-muted-foreground">{cert.issuer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
