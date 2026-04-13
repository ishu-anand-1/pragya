import { useState } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { ExternalLink, X, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';

const projects = [
  {
    title: 'AI Chatbot',
    description: 'An intelligent conversational AI chatbot built with natural language processing capabilities, capable of understanding context and providing meaningful responses.',
    tech: ['Python', 'NLP', 'TensorFlow', 'Flask'],
    color: 'from-[hsl(260,70%,60%)] to-[hsl(290,60%,55%)]',
  },
  {
    title: 'Smart Agriculture Monitoring',
    description: 'IoT-based smart agriculture monitoring system that uses sensors and AI to optimize crop health, irrigation, and yield prediction. Award-winning solution at GEC Hackathon.',
    tech: ['IoT', 'Python', 'ML', 'React'],
    badge: '🏆 Hackathon Winner',
    color: 'from-[hsl(175,70%,45%)] to-[hsl(200,80%,55%)]',
  },
  {
    title: 'AI Design Full Stack Web App',
    description: 'A comprehensive full-stack web application leveraging AI for design generation, featuring real-time collaboration and cloud-based rendering.',
    tech: ['React', 'Node.js', 'AI/ML', 'Azure'],
    color: 'from-[hsl(260,70%,60%)] to-[hsl(200,80%,55%)]',
  },
  {
    title: 'Ethereum Price Forecasting',
    description: 'Machine learning-powered cryptocurrency price prediction system using historical data analysis, sentiment analysis, and advanced time-series forecasting models.',
    tech: ['Python', 'LSTM', 'Pandas', 'Matplotlib'],
    color: 'from-[hsl(200,80%,55%)] to-[hsl(175,70%,45%)]',
  },
];

const ProjectsSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="projects" className="section-padding relative">
      <div className="container mx-auto max-w-6xl" ref={ref}>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-4">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <div className="w-20 h-1 mx-auto mb-12 rounded-full" style={{ background: 'var(--gradient-primary)' }} />

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className={`tilt-card glass-card overflow-hidden group cursor-pointer transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${i * 150}ms` }}
              onClick={() => setSelected(i)}
            >
              {/* Gradient top bar */}
              <div className={`h-1 bg-gradient-to-r ${project.color}`} />
              
              <div className="p-6 md:p-8">
                {project.badge && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full bg-accent/10 text-accent mb-4">
                    <Trophy size={12} /> {project.badge}
                  </span>
                )}
                <h3 className="font-heading text-xl font-bold mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map(t => (
                    <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-secondary text-muted-foreground">{t}</span>
                  ))}
                </div>
                <span className="text-sm text-primary font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                  View Details <ExternalLink size={14} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selected !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-fade-in" onClick={() => setSelected(null)}>
          <div className="glass-card max-w-lg w-full p-8 relative" onClick={e => e.stopPropagation()}>
            <button onClick={() => setSelected(null)} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors">
              <X size={20} />
            </button>
            {projects[selected].badge && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full bg-accent/10 text-accent mb-4">
                <Trophy size={12} /> {projects[selected].badge}
              </span>
            )}
            <h3 className="font-heading text-2xl font-bold mb-4 gradient-text">{projects[selected].title}</h3>
            <p className="text-foreground/80 leading-relaxed mb-6">{projects[selected].description}</p>
            <div className="flex flex-wrap gap-2">
              {projects[selected].tech.map(t => (
                <span key={t} className="text-xs px-3 py-1.5 rounded-full bg-primary/10 text-primary font-medium">{t}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProjectsSection;
