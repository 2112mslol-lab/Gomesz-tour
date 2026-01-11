import Layout from "@/components/layout/Layout";
import SectionTitle from "@/components/common/SectionTitle";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Calendar, User, ArrowRight, Clock } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "Reforma Trabalhista: O Que Mudou Para o Trabalhador",
    excerpt: "Entenda as principais mudanças trazidas pela reforma trabalhista e como elas afetam os direitos dos trabalhadores brasileiros.",
    category: "Direito Trabalhista",
    author: "Dra. Ana Paula Santos",
    date: "10 Jan 2026",
    readTime: "5 min",
  },
  {
    id: 2,
    title: "Como Funciona o Processo de Divórcio no Brasil",
    excerpt: "Um guia completo sobre os tipos de divórcio, documentos necessários e etapas do processo para quem busca se separar legalmente.",
    category: "Direito de Família",
    author: "Dra. Mariana Costa",
    date: "08 Jan 2026",
    readTime: "7 min",
  },
  {
    id: 3,
    title: "Aposentadoria Especial: Quem Tem Direito?",
    excerpt: "Saiba quais profissões dão direito à aposentadoria especial e os requisitos para solicitar esse benefício junto ao INSS.",
    category: "Direito Previdenciário",
    author: "Dra. Ana Paula Santos",
    date: "05 Jan 2026",
    readTime: "6 min",
  },
  {
    id: 4,
    title: "Direitos do Consumidor: O Que Fazer em Caso de Produto Defeituoso",
    excerpt: "Conheça seus direitos ao adquirir um produto com defeito e os passos para buscar reparação junto ao fornecedor.",
    category: "Direito Civil",
    author: "Dr. Ricardo Mendes",
    date: "02 Jan 2026",
    readTime: "4 min",
  },
  {
    id: 5,
    title: "Recuperação Judicial: Quando é a Melhor Opção Para sua Empresa",
    excerpt: "Entenda o processo de recuperação judicial, seus benefícios e quando ela pode ser a solução para empresas em dificuldade.",
    category: "Direito Empresarial",
    author: "Dr. Ricardo Mendes",
    date: "28 Dez 2025",
    readTime: "8 min",
  },
  {
    id: 6,
    title: "Prisão Preventiva: Entenda Seus Direitos",
    excerpt: "Saiba em quais situações a prisão preventiva pode ser decretada e quais são os direitos do acusado nessa condição.",
    category: "Direito Penal",
    author: "Dr. Lucas Ferreira",
    date: "22 Dez 2025",
    readTime: "5 min",
  },
];

const categories = [
  "Todos",
  "Direito Civil",
  "Direito Trabalhista",
  "Direito Empresarial",
  "Direito de Família",
  "Direito Previdenciário",
  "Direito Penal",
];

const BlogPage = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-navy-deep py-20 md:py-28">
        <div className="container-custom">
          <div className="max-w-3xl">
            <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
              Conteúdo Jurídico
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary-foreground mb-6">
              Blog <span className="text-gradient-gold">Jurídico</span>
            </h1>
            <p className="text-lg text-primary-foreground/70 leading-relaxed">
              Artigos informativos sobre direito em linguagem acessível. Mantenha-se atualizado sobre seus direitos e as principais mudanças na legislação.
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-cream border-b border-border">
        <div className="container-custom">
          <div className="flex flex-wrap gap-3">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  index === 0
                    ? "bg-navy-deep text-primary-foreground"
                    : "bg-background text-muted-foreground hover:bg-gold hover:text-navy-deep"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="bg-background rounded-xl shadow-elegant overflow-hidden hover-lift group"
              >
                <div className="h-48 bg-navy-deep/10 flex items-center justify-center">
                  <span className="text-gold font-serif text-lg">{post.category}</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="text-lg font-serif font-semibold mb-3 text-foreground group-hover:text-gold transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-xs text-muted-foreground">
                      <User className="w-3 h-3" />
                      {post.author}
                    </span>
                    <span className="text-gold text-sm font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                      Ler mais
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Carregar Mais Artigos
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-padding bg-navy-deep">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-foreground mb-4">
            Receba Nosso Conteúdo
          </h2>
          <p className="text-lg text-primary-foreground/70 mb-8 max-w-2xl mx-auto">
            Cadastre-se para receber artigos, notícias jurídicas e atualizações diretamente no seu e-mail.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Seu melhor e-mail"
              className="flex-1 px-4 py-3 rounded-lg bg-navy-medium border border-gold/30 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:border-gold"
            />
            <Button variant="hero" size="lg" type="submit">
              Inscrever
            </Button>
          </form>
        </div>
      </section>
    </Layout>
  );
};

export default BlogPage;
