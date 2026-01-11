import Layout from "@/components/layout/Layout";
import SectionTitle from "@/components/common/SectionTitle";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CheckCircle, Target, Eye, Heart, Award, Users, Clock, Scale } from "lucide-react";

const values = [
  { icon: Scale, title: "Ética", description: "Atuamos com total transparência e integridade em todas as relações." },
  { icon: Award, title: "Excelência", description: "Buscamos constantemente os melhores resultados para nossos clientes." },
  { icon: Users, title: "Humanização", description: "Tratamos cada caso com a atenção e cuidado que merece." },
  { icon: Clock, title: "Agilidade", description: "Respostas rápidas e acompanhamento constante de cada processo." },
];

const differentials = [
  "Atendimento personalizado e humanizado",
  "Equipe multidisciplinar altamente qualificada",
  "Mais de 20 anos de experiência no mercado",
  "Atuação em todo o território nacional",
  "Uso de tecnologia para maior eficiência",
  "Comunicação clara e transparente",
];

const SobrePage = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-navy-deep py-20 md:py-28">
        <div className="container-custom">
          <div className="max-w-3xl">
            <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
              Sobre o Escritório
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary-foreground mb-6">
              Tradição e Excelência em <span className="text-gradient-gold">Advocacia</span>
            </h1>
            <p className="text-lg text-primary-foreground/70 leading-relaxed">
              Há mais de duas décadas, o escritório Mendes & Associados atua com dedicação e competência na defesa dos direitos de pessoas físicas e jurídicas em todo o Brasil.
            </p>
          </div>
        </div>
      </section>

      {/* History */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionTitle
                title="Nossa História"
                subtitle="Uma trajetória construída com dedicação, ética e resultados."
                alignment="left"
              />
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  Fundado em 2004 pelo Dr. Ricardo Mendes, nosso escritório nasceu com a missão de oferecer serviços jurídicos de alta qualidade, combinando conhecimento técnico com atendimento humanizado.
                </p>
                <p>
                  Ao longo dos anos, expandimos nossa atuação para diversas áreas do Direito, sempre mantendo o compromisso com a excelência e a satisfação de nossos clientes. Hoje, contamos com uma equipe multidisciplinar de advogados especializados.
                </p>
                <p>
                  Nossa trajetória é marcada por vitórias significativas em casos complexos, reconhecimento dos pares e, principalmente, pela confiança depositada por milhares de clientes que atendemos.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-cream rounded-2xl p-8 shadow-elegant">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-6 bg-background rounded-xl">
                    <p className="text-4xl font-serif font-bold text-gold">20+</p>
                    <p className="text-sm text-muted-foreground mt-2">Anos de Experiência</p>
                  </div>
                  <div className="text-center p-6 bg-background rounded-xl">
                    <p className="text-4xl font-serif font-bold text-gold">2.500+</p>
                    <p className="text-sm text-muted-foreground mt-2">Casos Resolvidos</p>
                  </div>
                  <div className="text-center p-6 bg-background rounded-xl">
                    <p className="text-4xl font-serif font-bold text-gold">15</p>
                    <p className="text-sm text-muted-foreground mt-2">Advogados</p>
                  </div>
                  <div className="text-center p-6 bg-background rounded-xl">
                    <p className="text-4xl font-serif font-bold text-gold">98%</p>
                    <p className="text-sm text-muted-foreground mt-2">Satisfação</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <SectionTitle
            title="Missão, Visão e Valores"
            subtitle="Os pilares que guiam nossa atuação profissional."
          />

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-background rounded-xl p-8 shadow-elegant text-center hover-lift">
              <div className="w-16 h-16 rounded-full bg-navy-deep flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-gold" />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-4">Missão</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Defender os direitos e interesses de nossos clientes com ética, dedicação e excelência jurídica, buscando sempre as melhores soluções para cada caso.
              </p>
            </div>
            <div className="bg-background rounded-xl p-8 shadow-elegant text-center hover-lift">
              <div className="w-16 h-16 rounded-full bg-navy-deep flex items-center justify-center mx-auto mb-6">
                <Eye className="w-8 h-8 text-gold" />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-4">Visão</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Ser reconhecido como referência em advocacia no Brasil, pela qualidade dos serviços, inovação e compromisso com a justiça e os direitos dos cidadãos.
              </p>
            </div>
            <div className="bg-background rounded-xl p-8 shadow-elegant text-center hover-lift">
              <div className="w-16 h-16 rounded-full bg-navy-deep flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-gold" />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-4">Valores</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Ética profissional, transparência, respeito, comprometimento com resultados, atualização constante e responsabilidade social.
              </p>
            </div>
          </div>

          {/* Values Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="flex items-start gap-4 p-6 bg-background rounded-xl shadow-elegant">
                  <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h4 className="font-serif font-semibold mb-2">{value.title}</h4>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Differentials */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionTitle
                title="Nossos Diferenciais"
                subtitle="Por que escolher o Mendes & Associados para cuidar do seu caso."
                alignment="left"
              />
              <ul className="space-y-4">
                {differentials.map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-gold flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button variant="gold" size="lg" asChild>
                  <Link to="/contato">Entre em Contato</Link>
                </Button>
              </div>
            </div>
            <div className="bg-navy-deep rounded-2xl p-8 md:p-12">
              <blockquote className="text-primary-foreground">
                <p className="text-xl md:text-2xl font-serif italic leading-relaxed mb-6">
                  "Nosso compromisso é com a Justiça e com cada pessoa que confia em nosso trabalho. Cada caso é único e merece nossa total dedicação."
                </p>
                <footer className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center">
                    <span className="text-navy-deep font-serif font-bold">RM</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gold">Dr. Ricardo Mendes</p>
                    <p className="text-sm text-primary-foreground/60">Fundador e Sócio</p>
                  </div>
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default SobrePage;
