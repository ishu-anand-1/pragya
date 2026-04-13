import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowDown, Mail } from 'lucide-react';
import profileImg from '@/assets/profile-placeholder.jpg';

const HeroSection = () => {
  const imgRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('perspective(800px) rotateX(0deg) rotateY(0deg)');
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imgRef.current) return;
    const rect = imgRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateX = (0.5 - y) * 20;
    const rotateY = (x - 0.5) * 20;
    setTransform(`perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`);
    setGlowPos({ x: x * 100, y: y * 100 });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)');
    setGlowPos({ x: 50, y: 50 });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 animate-float" style={{ background: 'radial-gradient(circle, hsl(260 70% 60%), transparent)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-15 animate-float" style={{ background: 'radial-gradient(circle, hsl(190 80% 50%), transparent)', animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10" style={{ background: 'radial-gradient(circle, hsl(260 70% 60%), transparent)', animationDelay: '4s' }} />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(hsl(260 70% 60%) 1px, transparent 1px), linear-gradient(90deg, hsl(260 70% 60%) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16">
          {/* Text */}
          <div className="flex-1 text-center lg:text-left animate-fade-in">
            <p className="text-sm md:text-base font-medium tracking-[0.3em] uppercase text-muted-foreground mb-6">Welcome to my portfolio</p>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Hi, I'm <span className="gradient-text">Prangya</span> — Building{' '}
              <span className="gradient-text">AI-Powered Solutions</span> & Scalable Systems
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 tracking-wide">
              AI &nbsp;·&nbsp; Cloud &nbsp;·&nbsp; Full Stack &nbsp;·&nbsp; Business Strategy
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button variant="hero" size="lg" asChild>
                <a href="#projects">View Projects <ArrowDown className="ml-2" size={16} /></a>
              </Button>
              <Button variant="heroOutline" size="lg" asChild>
                <a href="#contact"><Mail className="mr-2" size={16} /> Contact Me</a>
              </Button>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex-shrink-0 animate-scale-in">
            <div
              ref={imgRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative w-64 h-64 md:w-80 md:h-80 rounded-full cursor-pointer group"
              style={{ transform, transition: 'transform 0.15s ease-out' }}
            >
              {/* Outer glow ring */}
              <div className="absolute -inset-3 rounded-full opacity-60 group-hover:opacity-100 transition-opacity duration-500 animate-pulse-glow" style={{ background: 'var(--gradient-primary)', filter: 'blur(20px)' }} />

              {/* Gradient border */}
              <div className="absolute -inset-1 rounded-full" style={{ background: 'var(--gradient-primary)' }} />

              {/* Image container */}
              <div className="relative w-full h-full rounded-full overflow-hidden bg-card">
                <img
                  src={profileImg}
                  alt="Prangya Sree Pattanayak"
                  width={320}
                  height={320}
                  className="w-full h-full object-cover"
                />
                {/* Hover light effect */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, hsla(260, 70%, 80%, 0.25) 0%, transparent 60%)`,
                  }}
                />
              </div>

              {/* Floating status badge */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 glass px-4 py-1.5 rounded-full text-xs font-medium text-foreground flex items-center gap-2 whitespace-nowrap">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Open to opportunities
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2">
          <div className="w-1 h-2 rounded-full bg-primary" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
