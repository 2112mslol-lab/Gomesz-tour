import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useToast } from './ui/use-toast';

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Mensagem enviada!',
      description: 'Entraremos em contato em breve.',
    });
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Telefone',
      value: '(11) 99999-9999',
      link: 'tel:+5511999999999',
    },
    {
      icon: Mail,
      title: 'E-mail',
      value: 'contato@lacalhas.com.br',
      link: 'mailto:contato@lacalhas.com.br',
    },
    {
      icon: MapPin,
      title: 'Endereço',
      value: 'São Paulo, SP',
      link: '#',
    },
    {
      icon: Clock,
      title: 'Horário',
      value: 'Seg - Sex: 8h às 18h',
      link: '#',
    },
  ];

  return (
    <section id="contato" className="section-padding bg-muted">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="section-badge mb-4">Contato</span>
          <h2 className="section-title text-foreground mt-4">
            Fale com a <span className="gradient-text">La Calhas</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Entre em contato para solicitar um orçamento gratuito ou tirar suas dúvidas.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-card p-8 rounded-2xl shadow-soft border border-border">
            <h3 className="text-xl font-heading font-bold text-foreground mb-6">
              Envie uma mensagem
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Input
                  placeholder="Seu nome"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="bg-background"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Input
                  type="email"
                  placeholder="Seu e-mail"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="bg-background"
                />
                <Input
                  type="tel"
                  placeholder="Seu telefone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  className="bg-background"
                />
              </div>
              <div>
                <Textarea
                  placeholder="Descreva seu projeto ou dúvida..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={5}
                  className="bg-background resize-none"
                />
              </div>
              <Button type="submit" className="btn-primary w-full">
                <Send className="w-4 h-4 mr-2" />
                Enviar Mensagem
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            {/* Info Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.link}
                  className="flex items-start gap-4 p-5 bg-card rounded-xl border border-border hover:border-accent/30 transition-all duration-300 hover:shadow-soft"
                >
                  <div className="w-11 h-11 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <info.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">{info.title}</span>
                    <p className="text-foreground font-medium">{info.value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-green-600 to-green-500 text-white">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h4 className="font-heading font-bold text-lg mb-1">
                    Atendimento via WhatsApp
                  </h4>
                  <p className="text-white/80 text-sm mb-4">
                    Resposta rápida! Clique para falar diretamente com nossa equipe.
                  </p>
                  <a
                    href="https://wa.me/5511999999999?text=Olá! Gostaria de solicitar um orçamento."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button className="bg-white text-green-600 hover:bg-white/90 font-semibold">
                      <Phone className="w-4 h-4 mr-2" />
                      Chamar no WhatsApp
                    </Button>
                  </a>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="h-48 rounded-2xl overflow-hidden border border-border bg-secondary flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <MapPin className="w-8 h-8 mx-auto mb-2 text-accent" />
                <p className="font-medium">São Paulo, SP</p>
                <p className="text-sm">Atendemos toda a região metropolitana</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
