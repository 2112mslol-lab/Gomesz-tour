import { Link } from "react-router-dom";
import { 
  Scale, 
  Briefcase, 
  Building2, 
  Users, 
  FileCheck, 
  Gavel,
  ArrowRight
} from "lucide-react";
import SectionTitle from "@/components/common/SectionTitle";

const practiceAreas = [
  {
    icon: Scale,
    title: "Direito Civil",
    description: "Contratos, responsabilidade civil, direito imobiliário, sucessões e demais questões cíveis.",
  },
  {
    icon: Briefcase,
    title: "Direito Trabalhista",
    description: "Defesa de empregados e empregadores em todas as questões trabalhistas e previdenciárias.",
  },
  {
    icon: Building2,
    title: "Direito Empresarial",
    description: "Assessoria jurídica completa para empresas, contratos, societário e recuperação judicial.",
  },
  {
    icon: Users,
    title: "Direito de Família",
    description: "Divórcios, guarda de filhos, pensão alimentícia, inventários e planejamento sucessório.",
  },
  {
    icon: FileCheck,
    title: "Direito Previdenciário",
    description: "Aposentadorias, benefícios do INSS, revisões e planejamento previdenciário.",
  },
  {
    icon: Gavel,
    title: "Direito Penal",
    description: "Defesa criminal, habeas corpus, recursos e acompanhamento processual em todas as instâncias.",
  },
];

const PracticeAreasSection = () => {
  return (
    <section className="section-padding bg-cream">
      <div className="container-custom">
        <SectionTitle
          title="Áreas de Atuação"
          subtitle="Oferecemos assessoria jurídica especializada em diversas áreas do Direito, sempre com foco na solução eficiente dos seus problemas."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {practiceAreas.map((area, index) => {
            const Icon = area.icon;
            return (
              <Link
                key={index}
                to="/areas"
                className="group bg-background rounded-xl p-8 shadow-elegant hover-lift border border-transparent hover:border-gold/30"
              >
                <div className="w-14 h-14 rounded-lg bg-navy-deep flex items-center justify-center mb-6 group-hover:bg-gold transition-colors duration-300">
                  <Icon className="w-7 h-7 text-gold group-hover:text-navy-deep transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-foreground mb-3">
                  {area.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {area.description}
                </p>
                <span className="inline-flex items-center text-gold text-sm font-medium group-hover:gap-2 transition-all">
                  Saiba mais
                  <ArrowRight className="w-4 h-4 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PracticeAreasSection;
