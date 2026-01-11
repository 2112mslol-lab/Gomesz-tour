import Layout from "@/components/layout/Layout";
import SectionTitle from "@/components/common/SectionTitle";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Linkedin, Mail, ArrowRight } from "lucide-react";

import lawyer1 from "@/assets/lawyer-1.jpg";
import lawyer2 from "@/assets/lawyer-2.jpg";
import lawyer3 from "@/assets/lawyer-3.jpg";
import lawyer4 from "@/assets/lawyer-4.jpg";

const teamMembers = [
  {
    name: "Dr. Ricardo Mendes",
    role: "Sócio Fundador",
    specialty: "Direito Empresarial e Civil",
    oab: "OAB/SP 123.456",
    image: lawyer1,
    bio: "Formado pela USP com mais de 25 anos de experiência. Especialista em direito empresarial com atuação em grandes casos de recuperação judicial.",
  },
  {
    name: "Dra. Ana Paula Santos",
    role: "Sócia",
    specialty: "Direito Previdenciário e Trabalhista",
    oab: "OAB/SP 234.567",
    image: lawyer2,
    bio: "Mestre em Direito do Trabalho pela PUC-SP. Referência em causas previdenciárias complexas com índice de sucesso acima de 90%.",
  },
  {
    name: "Dr. Lucas Ferreira",
    role: "Advogado Associado",
    specialty: "Direito Penal e Processual",
    oab: "OAB/SP 345.678",
    image: lawyer3,
    bio: "Especialista em Ciências Criminais pela Coimbra. Atuação destacada em defesas criminais e recursos em tribunais superiores.",
  },
  {
    name: "Dra. Mariana Costa",
    role: "Advogada Associada",
    specialty: "Direito de Família e Sucessões",
    oab: "OAB/SP 456.789",
    image: lawyer4,
    bio: "Especialista em Direito de Família com formação em mediação de conflitos. Abordagem humanizada e focada em soluções consensuais.",
  },
];

const EquipePage = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-navy-deep py-20 md:py-28">
        <div className="container-custom">
          <div className="max-w-3xl">
            <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
              Nossa Equipe
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary-foreground mb-6">
              Advogados <span className="text-gradient-gold">Especializados</span>
            </h1>
            <p className="text-lg text-primary-foreground/70 leading-relaxed">
              Conheça os profissionais que fazem do Mendes & Associados uma referência em advocacia. Uma equipe preparada para defender seus direitos com excelência.
            </p>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-background rounded-2xl shadow-elegant overflow-hidden hover-lift group"
              >
                <div className="flex flex-col sm:flex-row">
                  <div className="sm:w-48 flex-shrink-0">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-64 sm:h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex-1">
                    <div className="mb-4">
                      <h3 className="text-xl font-serif font-bold text-foreground">
                        {member.name}
                      </h3>
                      <p className="text-gold font-medium text-sm">{member.role}</p>
                      <p className="text-muted-foreground text-sm">{member.specialty}</p>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                      {member.bio}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground font-medium">
                        {member.oab}
                      </span>
                      <div className="flex gap-2">
                        <a
                          href="#"
                          className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-gold transition-colors group/icon"
                          aria-label="LinkedIn"
                        >
                          <Linkedin className="w-4 h-4 text-muted-foreground group-hover/icon:text-navy-deep" />
                        </a>
                        <a
                          href="#"
                          className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-gold transition-colors group/icon"
                          aria-label="Email"
                        >
                          <Mail className="w-4 h-4 text-muted-foreground group-hover/icon:text-navy-deep" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Team CTA */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="bg-navy-deep rounded-2xl p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-foreground mb-4">
              Faça Parte da Nossa Equipe
            </h2>
            <p className="text-lg text-primary-foreground/70 mb-8 max-w-2xl mx-auto">
              Buscamos profissionais talentosos e comprometidos com a excelência jurídica. Envie seu currículo e venha fazer parte do Mendes & Associados.
            </p>
            <Button variant="hero" size="lg" asChild>
              <Link to="/contato">
                Envie seu Currículo
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default EquipePage;
