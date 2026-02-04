import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "Início", href: "#home" },
    { label: "Passeios", href: "#passeios" },
    { label: "Sobre Nós", href: "#sobre" },
    { label: "Depoimentos", href: "#depoimentos" },
    { label: "Contato", href: "#contato" },
  ];

  const tours = [
    "Passeio de Quadriciclo",
    "Circuito Testa Branca",
    "Lagoa da Prata 4x4",
    "Lagoa da Lua",
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div>
            <div className="mb-6">
              <span className="text-2xl font-display font-bold">
                Gomesz Tour
              </span>
              <p className="text-sm text-background/60 mt-1">
                Lençóis Maranhenses
              </p>
            </div>
            <p className="text-background/70 text-sm mb-6">
              Sua porta de entrada para as maravilhas dos Lençóis Maranhenses.
              Aventura, segurança e experiências inesquecíveis.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/gomesztour"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com/gomesztour"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Links Rápidos</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-background/70 hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Tours */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Nossos Passeios</h3>
            <ul className="space-y-3">
              {tours.map((tour) => (
                <li key={tour}>
                  <span className="text-background/70 text-sm">{tour}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Contato</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-sm text-background/70">WhatsApp</p>
                  <a
                    href="https://wa.me/5598988973126"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-background hover:text-primary transition-colors"
                  >
                    +55 98 8897-3126
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-sm text-background/70">E-mail</p>
                  <a
                    href="mailto:contato@gomesztour.com.br"
                    className="text-background hover:text-primary transition-colors text-sm"
                  >
                    contato@gomesztour.com.br
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-sm text-background/70">Localização</p>
                  <span className="text-background">Barreirinhas, MA</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-background/50 text-sm text-center md:text-left">
            © {currentYear} Gomesz Tour. Todos os direitos reservados.
          </p>
          <p className="text-background/50 text-sm">
            Feito com ❤️ para você explorar os Lençóis
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
