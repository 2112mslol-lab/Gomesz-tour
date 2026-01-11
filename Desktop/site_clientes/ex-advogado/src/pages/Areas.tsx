import Layout from "@/components/layout/Layout";
import SectionTitle from "@/components/common/SectionTitle";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Scale, 
  Briefcase, 
  Building2, 
  Users, 
  FileCheck, 
  Gavel,
  ArrowRight,
  CheckCircle
} from "lucide-react";

const practiceAreas = [
  {
    icon: Scale,
    title: "Direito Civil",
    description: "Atuação completa em questões cíveis, protegendo seus direitos e interesses patrimoniais.",
    services: [
      "Contratos e obrigações",
      "Responsabilidade civil",
      "Direito imobiliário",
      "Direito do consumidor",
      "Indenizações",
      "Sucessões e inventários"
    ]
  },
  {
    icon: Briefcase,
    title: "Direito Trabalhista",
    description: "Defesa especializada em relações de trabalho para empregados e empregadores.",
    services: [
      "Reclamações trabalhistas",
      "Rescisões contratuais",
      "Assédio moral e sexual",
      "Horas extras e adicionais",
      "Acidentes de trabalho",
      "Consultoria para empresas"
    ]
  },
  {
    icon: Building2,
    title: "Direito Empresarial",
    description: "Assessoria jurídica completa para empresas de todos os portes e segmentos.",
    services: [
      "Constituição de empresas",
      "Contratos empresariais",
      "Recuperação judicial",
      "Fusões e aquisições",
      "Direito societário",
      "Compliance"
    ]
  },
  {
    icon: Users,
    title: "Direito de Família",
    description: "Suporte jurídico sensível e profissional para questões familiares e sucessórias.",
    services: [
      "Divórcios e separações",
      "Guarda de filhos",
      "Pensão alimentícia",
      "União estável",
      "Adoção",
      "Planejamento sucessório"
    ]
  },
  {
    icon: FileCheck,
    title: "Direito Previdenciário",
    description: "Especialistas em benefícios do INSS e planejamento para aposentadoria.",
    services: [
      "Aposentadorias",
      "Benefícios por incapacidade",
      "Pensão por morte",
      "BPC/LOAS",
      "Revisões de benefícios",
      "Planejamento previdenciário"
    ]
  },
  {
    icon: Gavel,
    title: "Direito Penal",
    description: "Defesa criminal técnica e estratégica em todas as fases do processo.",
    services: [
      "Defesa criminal",
      "Habeas corpus",
      "Crimes econômicos",
      "Crimes contra a honra",
      "Recursos criminais",
      "Execução penal"
    ]
  },
];

const AreasPage = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-navy-deep py-20 md:py-28">
        <div className="container-custom">
          <div className="max-w-3xl">
            <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
              Áreas de Atuação
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary-foreground mb-6">
              Expertise em Diversas <span className="text-gradient-gold">Áreas do Direito</span>
            </h1>
            <p className="text-lg text-primary-foreground/70 leading-relaxed">
              Nossa equipe multidisciplinar está preparada para atendê-lo com excelência em todas as áreas de atuação, oferecendo soluções jurídicas personalizadas.
            </p>
          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="space-y-12">
            {practiceAreas.map((area, index) => {
              const Icon = area.icon;
              const isEven = index % 2 === 0;
              return (
                <div
                  key={index}
                  className={`bg-background rounded-2xl shadow-elegant overflow-hidden ${
                    isEven ? "" : "lg:flex-row-reverse"
                  }`}
                >
                  <div className="grid lg:grid-cols-2">
                    <div className={`p-8 md:p-12 ${isEven ? "" : "lg:order-2"}`}>
                      <div className="w-16 h-16 rounded-xl bg-navy-deep flex items-center justify-center mb-6">
                        <Icon className="w-8 h-8 text-gold" />
                      </div>
                      <h2 className="text-2xl md:text-3xl font-serif font-bold mb-4">{area.title}</h2>
                      <p className="text-muted-foreground mb-6 leading-relaxed">{area.description}</p>
                      <Button variant="gold" asChild>
                        <Link to="/contato">
                          Consultar Especialista
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                      </Button>
                    </div>
                    <div className={`bg-cream p-8 md:p-12 ${isEven ? "" : "lg:order-1"}`}>
                      <h3 className="text-lg font-serif font-semibold mb-6 text-navy-deep">
                        Serviços Oferecidos
                      </h3>
                      <ul className="grid sm:grid-cols-2 gap-3">
                        {area.services.map((service, i) => (
                          <li key={i} className="flex items-center gap-3">
                            <CheckCircle className="w-5 h-5 text-gold flex-shrink-0" />
                            <span className="text-sm text-foreground">{service}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-navy-deep">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-foreground mb-4">
            Não Encontrou sua Área?
          </h2>
          <p className="text-lg text-primary-foreground/70 mb-8 max-w-2xl mx-auto">
            Atuamos também em outras áreas do Direito. Entre em contato e nossa equipe irá orientá-lo sobre a melhor forma de resolver sua questão jurídica.
          </p>
          <Button variant="hero" size="xl" asChild>
            <Link to="/contato">
              Fale com Nossa Equipe
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default AreasPage;
