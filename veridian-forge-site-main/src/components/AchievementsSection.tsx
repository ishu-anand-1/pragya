import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Trophy, Award } from 'lucide-react';

const achievements = [
  {
    icon: Trophy,
    title: '1st Prize – GEC Hackathon',
    description: 'Won first place with the Smart Agriculture Monitoring System, competing against top engineering teams.',
    emoji: '🥇',
  },
  {
    icon: Award,
    title: 'Google Developer Group Hackafest',
    description: 'Participated in the prestigious GDG Hackafest, showcasing AI-driven solutions to industry challenges.',
    emoji: '🎯',
  },
];

const AchievementsSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding relative">
      <div className="container mx-auto max-w-4xl" ref={ref}>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-4">
          Key <span className="gradient-text">Achievements</span>
        </h2>
        <div className="w-20 h-1 mx-auto mb-12 rounded-full" style={{ background: 'var(--gradient-primary)' }} />

        <div className="grid md:grid-cols-2 gap-6">
          {achievements.map((a, i) => (
            <div
              key={a.title}
              className={`glass-card p-8 text-center group animate-pulse-glow transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <span className="text-4xl mb-4 block">{a.emoji}</span>
              <h3 className="font-heading text-lg font-bold mb-2 group-hover:text-primary transition-colors">{a.title}</h3>
              <p className="text-sm text-muted-foreground">{a.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
