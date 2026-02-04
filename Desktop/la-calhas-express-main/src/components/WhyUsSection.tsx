import { Shield, Clock, Award, Users, Wrench, ThumbsUp } from 'lucide-react';

const WhyUsSection = () => {
  const reasons = [
    {
      icon: Shield,
      title: 'Garantia de Qualidade',
      description: 'Utilizamos materiais de primeira linha e técnicas avançadas para garantir durabilidade.',
    },
    {
      icon: Clock,
      title: 'Pontualidade',
      description: 'Respeitamos prazos acordados e mantemos você informado em cada etapa do projeto.',
    },
    {
      icon: Award,
      title: 'Experiência Comprovada',
      description: 'Mais de 15 anos no mercado com centenas de projetos realizados com sucesso.',
    },
    {
      icon: Users,
      title: 'Equipe Especializada',
      description: 'Profissionais qualificados e constantemente atualizados nas melhores práticas.',
    },
    {
      icon: Wrench,
      title: 'Soluções Personalizadas',
      description: 'Cada projeto é único. Desenvolvemos soluções sob medida para suas necessidades.',
    },
    {
      icon: ThumbsUp,
      title: 'Satisfação Garantida',
      description: 'Nosso compromisso é sua satisfação. Acompanhamos do início ao fim do projeto.',
    },
  ];

  return (
    <section id="porque" className="section-padding relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 metal-shine opacity-50" />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="section-badge mb-4">Por que Escolher a La Calhas</span>
          <h2 className="section-title text-foreground mt-4">
            Qualidade que faz a <span className="gradient-text">diferença</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Descubra por que somos a escolha certa para seu projeto de calhas, coifas e estruturas metálicas.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group p-6 bg-card rounded-2xl border border-border hover:border-accent/30 transition-all duration-300 hover:shadow-card"
            >
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <reason.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-lg font-heading font-bold text-foreground mb-2">
                {reason.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '500+', label: 'Projetos Realizados' },
            { value: '15+', label: 'Anos de Experiência' },
            { value: '98%', label: 'Clientes Satisfeitos' },
            { value: '24h', label: 'Resposta Rápida' },
          ].map((stat, index) => (
            <div key={index} className="text-center p-6 bg-card rounded-xl border border-border">
              <span className="text-3xl md:text-4xl font-heading font-bold gradient-text">
                {stat.value}
              </span>
              <p className="text-muted-foreground text-sm mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
