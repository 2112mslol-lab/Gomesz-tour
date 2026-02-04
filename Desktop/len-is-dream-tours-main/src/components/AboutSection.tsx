import { Shield, Award, Heart, Leaf } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Experiência Local",
    description:
      "Mais de 10 anos explorando e guiando turistas pelos Lençóis Maranhenses.",
  },
  {
    icon: Shield,
    title: "Segurança Total",
    description:
      "Equipamentos de qualidade, veículos revisados e guias treinados para sua segurança.",
  },
  {
    icon: Heart,
    title: "Atendimento Personalizado",
    description:
      "Cada passeio é adaptado para proporcionar a melhor experiência possível.",
  },
  {
    icon: Leaf,
    title: "Turismo Sustentável",
    description:
      "Compromisso com a preservação ambiental e respeito à natureza local.",
  },
];

const AboutSection = () => {
  return (
    <section id="sobre" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Text */}
          <div>
            <span className="text-primary font-medium text-sm tracking-widest uppercase mb-4 block">
              Sobre Nós
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">
              Sua Aventura Começa com a{" "}
              <span className="text-gradient-lagoon">Gomesz Tour</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Nascidos e criados em Barreirinhas, conhecemos cada duna, cada
              lagoa e cada trilha dos Lençóis Maranhenses como a palma da nossa
              mão.
            </p>
            <p className="text-muted-foreground mb-8">
              Nossa missão é proporcionar experiências autênticas e
              inesquecíveis, mostrando a beleza natural única deste paraíso
              brasileiro. Com a Gomesz Tour, você não faz apenas um passeio –
              você vive uma aventura que ficará marcada para sempre em sua
              memória.
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4 p-4 rounded-2xl transition-colors hover:bg-muted/50 group">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Stats/Visual */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4 relative z-10">
              <div className="space-y-4">
                <div className="bg-gradient-lagoon rounded-2xl p-6 text-center shadow-lagoon hover-lift">
                  <span className="text-4xl md:text-5xl font-bold text-primary-foreground block mb-2">
                    500+
                  </span>
                  <span className="text-primary-foreground/80 text-sm">
                    Clientes Satisfeitos
                  </span>
                </div>
                <div className="bg-card rounded-2xl p-6 text-center shadow-soft hover-lift border border-border/50">
                  <span className="text-4xl md:text-5xl font-bold text-foreground block mb-2">
                    10+
                  </span>
                  <span className="text-muted-foreground text-sm">
                    Anos de Experiência
                  </span>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="bg-card rounded-2xl p-6 text-center shadow-soft hover-lift border border-border/50">
                  <span className="text-4xl md:text-5xl font-bold text-foreground block mb-2">
                    5.0
                  </span>
                  <span className="text-muted-foreground text-sm">
                    Avaliação Média
                  </span>
                </div>
                <div className="bg-gradient-sand rounded-2xl p-6 text-center shadow-soft hover-lift">
                  <span className="text-4xl md:text-5xl font-bold text-secondary-foreground block mb-2">
                    100%
                  </span>
                  <span className="text-secondary-foreground/80 text-sm">
                    Compromisso Ecológico
                  </span>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-sand rounded-full blur-3xl opacity-50" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
