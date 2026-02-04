import { ArrowRight, Phone, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import heroImage from '@/assets/hero-calhas.jpg';

const HeroSection = () => {
  const stats = [
    { value: '+15', label: 'Anos de Experiência' },
    { value: '100%', label: 'Comprometimento' },
    { value: 'Qualidade', label: 'Garantida' },
  ];

  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Calhas em aço inox"
          className="w-full h-full object-cover"
        />
        <div 
          className="absolute inset-0"
          style={{ background: 'var(--gradient-hero)', opacity: 0.92 }}
        />
      </div>

      {/* Content */}
      <div className="section-container relative z-10 pt-24 pb-16">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 border border-accent/30 mb-6 animate-fade-up">
            <CheckCircle className="w-4 h-4 text-accent" />
            <span className="text-accent text-sm font-semibold">Tradição e Experiência em Calhas e Coifas</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground leading-tight mb-6 animate-fade-up delay-100">
            Soluções em <span className="gradient-text">Calhas, Coifas</span> e Estruturas Metálicas
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mb-8 animate-fade-up delay-200">
            A <strong>La Calhas</strong> oferece serviços especializados em fabricação e instalação de calhas, 
            coifas industriais, rufos e estruturas em aço inox. Qualidade e durabilidade garantidas.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-up delay-300">
            <a href="#contato">
              <Button className="btn-primary text-base px-8 py-4 h-auto">
                Solicitar Orçamento
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </a>
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="btn-outline text-base px-8 py-4 h-auto">
                <Phone className="w-5 h-5 mr-2" />
                Fale pelo WhatsApp
              </Button>
            </a>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 animate-fade-up delay-400">
            {stats.map((stat, index) => (
              <div key={index} className="flex flex-col">
                <span className="text-3xl md:text-4xl font-heading font-bold text-accent">
                  {stat.value}
                </span>
                <span className="text-sm text-primary-foreground/70 mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

export default HeroSection;
