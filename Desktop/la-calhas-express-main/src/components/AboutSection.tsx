import { CheckCircle, Target, Eye, Heart } from 'lucide-react';
import aboutTeam from '@/assets/about-team.jpg';

const AboutSection = () => {
  const features = [
    'Experiência comprovada em estruturas metálicas',
    'Equipe qualificada e comprometida',
    'Materiais de primeira qualidade',
    'Acompanhamento personalizado',
    'Cumprimento rigoroso de prazos',
    'Orçamentos transparentes e justos',
  ];

  const values = [
    {
      icon: Target,
      title: 'Missão',
      description:
        'Oferecer serviços de calhas, coifas e estruturas metálicas de alta qualidade, priorizando a satisfação do cliente.',
    },
    {
      icon: Eye,
      title: 'Visão',
      description:
        'Ser reconhecida como referência em qualidade e confiabilidade no mercado de estruturas metálicas da região.',
    },
    {
      icon: Heart,
      title: 'Valores',
      description:
        'Integridade, qualidade, responsabilidade, inovação e respeito ao cliente em todas as etapas do projeto.',
    },
  ];

  return (
    <section id="sobre" className="section-padding bg-muted">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="section-badge mb-4">Sobre Nós</span>
          <h2 className="section-title text-foreground mt-4">
            Experiência e tradição em <span className="gradient-text">estruturas metálicas</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Conheça a história da La Calhas e nosso compromisso com a excelência.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-card">
            <img
              src={aboutTeam}
              alt="Equipe La Calhas"
              className="w-full h-[400px] object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-metal-dark/90 to-transparent">
              <p className="text-primary-foreground font-heading font-semibold">
                La Calhas - Excelência em estruturas metálicas
              </p>
            </div>
          </div>

          {/* Text Content */}
          <div>
            <h3 className="text-2xl font-heading font-bold text-foreground mb-4">
              Nossa História
            </h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              A <strong className="text-foreground">La Calhas</strong> nasceu da paixão por trabalhos em metal 
              e da busca pela excelência em cada projeto. Com mais de 15 anos de experiência no mercado, 
              nos especializamos em fabricação e instalação de calhas, coifas industriais, rufos e 
              estruturas em aço inox.
            </p>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Nossa equipe de profissionais qualificados está preparada para atender clientes 
              residenciais, comerciais e industriais, oferecendo soluções personalizadas com a 
              qualidade e durabilidade que você merece.
            </p>

            {/* Features List */}
            <div className="grid sm:grid-cols-2 gap-3">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-sm text-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {values.map((item, index) => (
            <div
              key={index}
              className="bg-card p-6 rounded-2xl border border-border hover:shadow-card transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <item.icon className="w-6 h-6 text-accent" />
              </div>
              <h4 className="font-heading font-bold text-foreground text-lg mb-2">
                {item.title}
              </h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
