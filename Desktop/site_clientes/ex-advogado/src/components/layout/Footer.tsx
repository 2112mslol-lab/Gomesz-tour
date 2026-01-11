import { Link } from "react-router-dom";
import { Scale, MapPin, Phone, Mail, Clock, Linkedin, Instagram, Facebook } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-navy-deep text-primary-foreground">
      {/* Main Footer */}
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo & Description */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center">
                <Scale className="w-5 h-5 text-navy-deep" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-serif font-bold">Mendes & Associados</span>
                <span className="text-xs text-gold tracking-widest uppercase">Advocacia</span>
              </div>
            </Link>
            <p className="text-primary-foreground/70 text-sm leading-relaxed mb-6">
              Há mais de 20 anos defendendo os direitos e interesses de nossos clientes com ética, dedicação e excelência jurídica.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-navy-medium flex items-center justify-center hover:bg-gold transition-colors group"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5 text-primary-foreground/70 group-hover:text-navy-deep" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-navy-medium flex items-center justify-center hover:bg-gold transition-colors group"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-primary-foreground/70 group-hover:text-navy-deep" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-navy-medium flex items-center justify-center hover:bg-gold transition-colors group"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 text-primary-foreground/70 group-hover:text-navy-deep" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gold font-serif text-lg mb-6">Links Rápidos</h4>
            <ul className="space-y-3">
              {[
                { label: "Início", href: "/" },
                { label: "Sobre o Escritório", href: "/sobre" },
                { label: "Áreas de Atuação", href: "/areas" },
                { label: "Nossa Equipe", href: "/equipe" },
                { label: "Blog Jurídico", href: "/blog" },
                { label: "Contato", href: "/contato" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-primary-foreground/70 text-sm hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Practice Areas */}
          <div>
            <h4 className="text-gold font-serif text-lg mb-6">Áreas de Atuação</h4>
            <ul className="space-y-3">
              {[
                "Direito Civil",
                "Direito Trabalhista",
                "Direito Empresarial",
                "Direito de Família",
                "Direito Previdenciário",
                "Direito Penal",
              ].map((area) => (
                <li key={area}>
                  <Link
                    to="/areas"
                    className="text-primary-foreground/70 text-sm hover:text-gold transition-colors"
                  >
                    {area}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-gold font-serif text-lg mb-6">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                <span className="text-primary-foreground/70 text-sm">
                  Av. Paulista, 1000 - 10º andar<br />
                  Bela Vista, São Paulo - SP<br />
                  CEP: 01310-100
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gold flex-shrink-0" />
                <a href="tel:+5511999999999" className="text-primary-foreground/70 text-sm hover:text-gold transition-colors">
                  (11) 99999-9999
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold flex-shrink-0" />
                <a href="mailto:contato@mendesadvocacia.com.br" className="text-primary-foreground/70 text-sm hover:text-gold transition-colors">
                  contato@mendesadvocacia.com.br
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-gold flex-shrink-0" />
                <span className="text-primary-foreground/70 text-sm">
                  Seg - Sex: 9h às 18h
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gold/20">
        <div className="container-custom py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/50 text-sm text-center md:text-left">
            © 2026 Mendes & Associados Advocacia. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-6 text-sm text-primary-foreground/50">
            <Link to="#" className="hover:text-gold transition-colors">
              Política de Privacidade
            </Link>
            <Link to="#" className="hover:text-gold transition-colors">
              Termos de Uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
