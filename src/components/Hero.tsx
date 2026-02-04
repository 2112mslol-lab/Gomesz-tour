import { ChevronDown, MapPin, Star, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-lencois.jpg";

const Hero = () => {
  const scrollToPasseios = () => {
    const element = document.querySelector("#passeios");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-fade-up">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground">
              Barreirinhas, Maranhão
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-card mb-6 animate-fade-up [animation-delay:0.1s]">
            Descubra a Magia dos{" "}
            <span className="text-gradient-lagoon">Lençóis Maranhenses</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-card/90 max-w-2xl mx-auto mb-10 animate-fade-up [animation-delay:0.2s]">
            Viva experiências inesquecíveis entre dunas brancas e lagoas
            cristalinas. Passeios exclusivos com guias locais especializados.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-up [animation-delay:0.3s]">
            <Button
              size="lg"
              onClick={scrollToPasseios}
              className="bg-gradient-lagoon shadow-lagoon text-lg px-8 py-6"
            >
              Ver Passeios
            </Button>
            <a
              href="https://wa.me/5598988973126"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20 hover:border-white/50 text-lg px-8 py-6 transition-all"
              >
                Fale Conosco
              </Button>
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto animate-fade-up [animation-delay:0.4s]">
            <div className="glass rounded-xl p-4 md:p-6">
              <div className="flex items-center justify-center gap-1 text-primary mb-2">
                <Star className="w-5 h-5 fill-primary" />
                <span className="text-2xl md:text-3xl font-bold text-foreground">
                  5.0
                </span>
              </div>
              <p className="text-sm text-muted-foreground">Avaliação</p>
            </div>
            <div className="glass rounded-xl p-4 md:p-6">
              <div className="flex items-center justify-center gap-1 text-primary mb-2">
                <Users className="w-5 h-5" />
                <span className="text-2xl md:text-3xl font-bold text-foreground">
                  500+
                </span>
              </div>
              <p className="text-sm text-muted-foreground">Clientes Felizes</p>
            </div>
            <div className="glass rounded-xl p-4 md:p-6">
              <div className="flex items-center justify-center gap-1 text-primary mb-2">
                <MapPin className="w-5 h-5" />
                <span className="text-2xl md:text-3xl font-bold text-foreground">
                  10+
                </span>
              </div>
              <p className="text-sm text-muted-foreground">Anos de Experiência</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToPasseios}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-card/80 animate-bounce"
        aria-label="Scroll para baixo"
      >
        <ChevronDown className="w-8 h-8" />
      </button>
    </section>
  );
};

export default Hero;
