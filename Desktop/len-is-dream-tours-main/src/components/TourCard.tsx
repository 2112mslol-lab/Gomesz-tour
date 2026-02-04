import { Clock, Users, Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TourCardProps {
  image: string;
  title: string;
  description: string;
  price: number;
  duration: string;
  groupSize: string;
  featured?: boolean;
}

const TourCard = ({
  image,
  title,
  description,
  price,
  duration,
  groupSize,
  featured = false,
}: TourCardProps) => {
  const formattedPrice = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 0,
  }).format(price);

  const whatsappMessage = `Olá! Tenho interesse no passeio "${title}". Gostaria de mais informações.`;
  const whatsappLink = `https://wa.me/5598988973126?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <div
      className={`group relative bg-card rounded-2xl overflow-hidden hover-lift border border-transparent hover:border-primary/20 transition-all duration-300 ${
        featured ? "ring-2 ring-primary/50" : ""
      }`}
    >
      {/* Featured Badge */}
      {featured && (
        <div className="absolute top-4 left-4 z-10 flex items-center gap-1 bg-gradient-lagoon text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
          <Star className="w-4 h-4 fill-current" />
          Mais Procurado
        </div>
      )}

      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-white">{formattedPrice}</span>
            <span className="text-white/70 text-xs">por pessoa</span>
          </div>
          <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-medium border border-white/30">
            {duration}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-display font-semibold text-foreground mb-2">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {description}
        </p>

        {/* Meta Info */}
        <div className="flex items-center gap-4 mb-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4 text-primary" />
            <span>{groupSize}</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-secondary fill-secondary" />
            <span>Guia Local Especializado</span>
          </div>
        </div>

        {/* CTA */}
        <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
          <Button className="w-full bg-gradient-lagoon shadow-lagoon group/btn">
            Reservar Agora
            <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
          </Button>
        </a>
      </div>
    </div>
  );
};

export default TourCard;
