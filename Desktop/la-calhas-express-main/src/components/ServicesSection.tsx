import { ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import serviceCalhas from '@/assets/service-calhas.jpg';
import serviceCoifas from '@/assets/service-coifas.jpg';
import serviceRufos from '@/assets/service-rufos.jpg';
import serviceEstruturas from '@/assets/service-estruturas.jpg';

const ServicesSection = () => {
  const services = [
    {
      image: serviceCalhas,
      title: 'Calhas e Condutores',
      description:
        'Fabricação e instalação de calhas e condutores em aço galvanizado, alumínio e inox. Soluções para captação e escoamento de águas pluviais.',
      features: ['Calhas sob medida', 'Instalação profissional', 'Garantia de qualidade'],
    },
    {
      image: serviceCoifas,
      title: 'Coifas Industriais',
      description:
        'Coifas para cozinhas industriais e comerciais. Projetos personalizados com sistemas de exaustão eficientes e acabamento impecável.',
      features: ['Projetos sob medida', 'Sistema de exaustão', 'Acabamento em inox'],
    },
    {
      image: serviceRufos,
      title: 'Rufos e Pingadeiras',
      description:
        'Fabricação e instalação de rufos, pingadeiras e arremates para proteção de telhados contra infiltrações e umidade.',
      features: ['Proteção contra infiltração', 'Diversos materiais', 'Instalação segura'],
    },
    {
      image: serviceEstruturas,
      title: 'Estruturas Metálicas',
      description:
        'Fabricação e montagem de estruturas metálicas para coberturas, mezaninos, escadas e projetos especiais em aço.',
      features: ['Projetos estruturais', 'Montagem completa', 'Alta durabilidade'],
    },
  ];

  return (
    <section id="servicos" className="section-padding bg-background">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="section-badge mb-4">Nossos Serviços</span>
          <h2 className="section-title text-foreground mt-4">
            Soluções completas em <span className="gradient-text">estruturas metálicas</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Da fabricação à instalação, oferecemos serviços especializados para todas as suas necessidades.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div key={index} className="card-service group">
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-metal-dark/80 via-transparent to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-heading font-bold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm text-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a href="#contato">
                  <Button variant="ghost" className="text-accent hover:text-accent hover:bg-accent/10 p-0 h-auto font-semibold">
                    Solicitar orçamento
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-primary to-primary/80 text-primary-foreground text-center">
          <h3 className="text-2xl font-heading font-bold mb-2">
            Precisa de um serviço personalizado?
          </h3>
          <p className="text-primary-foreground/80 mb-6 max-w-2xl mx-auto">
            Entre em contato conosco para discutir seu projeto. Oferecemos consultoria gratuita e orçamentos sem compromisso.
          </p>
          <a href="#contato">
            <Button className="btn-primary">
              Fale com um especialista
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
