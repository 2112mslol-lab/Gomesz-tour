import { useState } from "react";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import SectionTitle from "@/components/common/SectionTitle";

const testimonials = [
  {
    name: "Carlos Eduardo Silva",
    role: "Empresário",
    content: "A equipe do escritório Mendes & Associados foi fundamental para resolver uma questão trabalhista complexa da minha empresa. Profissionais extremamente competentes e dedicados.",
    rating: 5,
  },
  {
    name: "Maria Fernanda Santos",
    role: "Médica",
    content: "Fui muito bem atendida durante todo o processo de divórcio. O Dr. Ricardo demonstrou sensibilidade e profissionalismo em um momento tão delicado. Recomendo sem hesitar.",
    rating: 5,
  },
  {
    name: "João Pedro Almeida",
    role: "Aposentado",
    content: "Consegui minha aposentadoria especial graças ao trabalho excepcional da Dra. Ana Paula. Após anos de negativas do INSS, finalmente tive meu direito reconhecido.",
    rating: 5,
  },
  {
    name: "Empresa Tech Solutions Ltda.",
    role: "Cliente Corporativo",
    content: "A assessoria jurídica empresarial do escritório tem sido essencial para o crescimento seguro da nossa empresa. Parceiros de confiança em todas as decisões importantes.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="section-padding bg-navy-deep relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <SectionTitle
          title="O Que Dizem Nossos Clientes"
          subtitle="A satisfação de nossos clientes é o maior reconhecimento do nosso trabalho."
          light
        />

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Quote icon */}
            <div className="absolute -top-4 -left-4 md:-top-8 md:-left-8">
              <Quote className="w-16 h-16 md:w-24 md:h-24 text-gold/20" />
            </div>

            {/* Testimonial card */}
            <div className="bg-navy-medium/50 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-gold/20">
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-gold fill-gold" />
                ))}
              </div>

              <p className="text-lg md:text-xl text-primary-foreground/90 leading-relaxed mb-8 font-light italic">
                "{testimonials[currentIndex].content}"
              </p>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gold font-serif font-semibold text-lg">
                    {testimonials[currentIndex].name}
                  </p>
                  <p className="text-primary-foreground/60 text-sm">
                    {testimonials[currentIndex].role}
                  </p>
                </div>

                {/* Navigation */}
                <div className="flex gap-2">
                  <button
                    onClick={prevTestimonial}
                    className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-navy-deep transition-colors"
                    aria-label="Depoimento anterior"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextTestimonial}
                    className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-navy-deep transition-colors"
                    aria-label="Próximo depoimento"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Dots indicator */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex ? "w-8 bg-gold" : "bg-gold/30"
                  }`}
                  aria-label={`Ir para depoimento ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
