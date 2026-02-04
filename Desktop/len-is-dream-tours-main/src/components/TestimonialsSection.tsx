import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Maria Silva",
    location: "São Paulo, SP",
    rating: 5,
    text: "Experiência incrível! O guia conhecia cada cantinho dos Lençóis. As lagoas são ainda mais bonitas ao vivo. Super recomendo a Gomesz Tour!",
    tour: "Passeio de Quadriciclo",
  },
  {
    id: 2,
    name: "João Pedro",
    location: "Rio de Janeiro, RJ",
    rating: 5,
    text: "Fizemos o circuito completo com a família e foi perfeito. Atenção a todos os detalhes, equipamentos novos e muita segurança. Voltaremos com certeza!",
    tour: "Circuito Testa Branca",
  },
  {
    id: 3,
    name: "Ana Carolina",
    location: "Belo Horizonte, MG",
    rating: 5,
    text: "A Lagoa da Lua é mágica! Nunca vi nada igual. O pessoal da Gomesz Tour fez tudo para que aproveitássemos ao máximo. 5 estrelas merecidas!",
    tour: "Lagoa da Lua",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="depoimentos" className="py-20 md:py-32 bg-dune">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-medium text-sm tracking-widest uppercase mb-4 block">
            Depoimentos
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">
            O Que Nossos Clientes Dizem
          </h2>
          <p className="text-lg text-muted-foreground">
            A satisfação de quem já viveu a experiência Gomesz Tour é nosso
            maior orgulho.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-card rounded-2xl p-8 hover-lift border border-transparent hover:border-primary/10 shadow-soft transition-all duration-300"
            >
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-primary/20 mb-4" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-sunset fill-sunset"
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-foreground mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="border-t border-border pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-foreground">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.location}
                    </p>
                  </div>
                  <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">
                    {testimonial.tour}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
