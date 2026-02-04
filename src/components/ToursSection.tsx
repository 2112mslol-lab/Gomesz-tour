import TourCard from "./TourCard";
import tourQuadriciclo from "@/assets/tour-quadriciclo.jpg";
import tour4x4 from "@/assets/tour-4x4.jpg";
import tourLagoaLua from "@/assets/tour-lagoa-lua.jpg";
import tourLagoaPrata from "@/assets/tour-lagoa-prata.jpg";

const tours = [
  {
    id: 1,
    image: tourQuadriciclo,
    title: "Passeio de Quadriciclo",
    description:
      "Aventura emocionante pelas dunas em quadriciclo. Percorra trilhas exclusivas com vistas panorâmicas e banhe-se nas lagoas mais bonitas da região.",
    price: 900,
    duration: "4-5 horas",
    groupSize: "Até 8 pessoas",
    featured: true,
  },
  {
    id: 2,
    image: tour4x4,
    title: "Circuito Testa Branca e Lagoa",
    description:
      "O circuito mais completo! Explore as dunas mais impressionantes e conheça as lagoas mais cristalinas dos Lençóis em um tour guiado de 4x4.",
    price: 1600,
    duration: "Dia inteiro",
    groupSize: "Até 6 pessoas",
    featured: false,
  },
  {
    id: 3,
    image: tourLagoaPrata,
    title: "Lagoa da Prata 4x4",
    description:
      "Descubra a belíssima Lagoa da Prata, conhecida por suas águas cristalinas que refletem o céu como um espelho. Uma experiência única de contemplação.",
    price: 800,
    duration: "4-5 horas",
    groupSize: "Até 6 pessoas",
    featured: false,
  },
  {
    id: 4,
    image: tourLagoaLua,
    title: "Lagoa da Lua",
    description:
      "Um passeio mágico até a encantadora Lagoa da Lua. Paisagens surreais e um cenário perfeito para fotos inesquecíveis entre as dunas.",
    price: 800,
    duration: "4-5 horas",
    groupSize: "Até 6 pessoas",
    featured: false,
  },
];

const ToursSection = () => {
  return (
    <section id="passeios" className="py-20 md:py-32 bg-dune">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-medium text-sm tracking-widest uppercase mb-4 block">
            Experiências Únicas
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">
            Nossos Passeios
          </h2>
          <p className="text-lg text-muted-foreground">
            Escolha a aventura perfeita para você. Todos os passeios incluem
            guia local especializado, transporte e equipamentos de segurança.
          </p>
        </div>

        {/* Tours Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tours.map((tour) => (
            <TourCard
              key={tour.id}
              image={tour.image}
              title={tour.title}
              description={tour.description}
              price={tour.price}
              duration={tour.duration}
              groupSize={tour.groupSize}
              featured={tour.featured}
            />
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-4">
            Quer um passeio personalizado ou tem grupo grande?
          </p>
          <a
            href="https://wa.me/5598988973126?text=Olá! Gostaria de solicitar um orçamento para um passeio personalizado."
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-medium hover:underline"
          >
            Solicite um orçamento personalizado →
          </a>
        </div>
      </div>
    </section>
  );
};

export default ToursSection;
