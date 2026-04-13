import { Heart } from 'lucide-react';

const Footer = () => (
  <footer className="py-8 border-t border-border">
    <div className="container mx-auto px-4 text-center">
      <p className="font-heading text-lg font-bold gradient-text mb-2">Prangya Sree Pattanayak</p>
      <p className="text-sm text-muted-foreground flex items-center justify-center gap-1">
        Built with <Heart size={14} className="text-primary" /> & Code © {new Date().getFullYear()}
      </p>
    </div>
  </footer>
);

export default Footer;
