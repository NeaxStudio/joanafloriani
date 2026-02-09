
import React, { useState, useEffect } from 'react';
import { 
  Instagram, 
  MessageCircle, 
  Star, 
  MapPin, 
  Clock, 
  Menu, 
  X, 
  Users, 
  CalendarCheck, 
  ArrowRight, 
  Maximize2, 
  Quote 
} from 'lucide-react';

// --- Constants ---
const WHATSAPP_URL = "https://wa.me/5547992140323";
const INSTAGRAM_URL = "https://www.instagram.com/joanaflorbeautystudio";

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of the navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className={`fixed w-full z-[100] transition-all duration-500 ${isScrolled ? 'bg-white/95 backdrop-blur-lg py-3 shadow-[0_4px_20px_rgba(0,0,0,0.05)] border-b border-neutral-100' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="group cursor-pointer flex items-center" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <img
            src="/logonav.png"
            alt="Joana Floriani"
            className="h-16 md:h-20 lg:h-24 w-auto object-contain opacity-90 group-hover:opacity-100 transition-opacity"
          />
        </div>

        <div className="hidden md:flex space-x-10 items-center">
          <a href="#trabalhos" onClick={(e) => scrollToSection(e, 'trabalhos')} className="text-[11px] uppercase tracking-[0.2em] font-bold text-neutral-600 hover:text-[#C48B7F] transition">Trabalhos</a>
          <a href="#espaco" onClick={(e) => scrollToSection(e, 'espaco')} className="text-[11px] uppercase tracking-[0.2em] font-bold text-neutral-600 hover:text-[#C48B7F] transition">Nosso Espaço</a>
          <a href="#servicos" onClick={(e) => scrollToSection(e, 'servicos')} className="text-[11px] uppercase tracking-[0.2em] font-bold text-neutral-600 hover:text-[#C48B7F] transition">Serviços</a>
          <a href="#depoimentos" onClick={(e) => scrollToSection(e, 'depoimentos')} className="text-[11px] uppercase tracking-[0.2em] font-bold text-neutral-600 hover:text-[#C48B7F] transition">Depoimentos</a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="bg-[#C48B7F] text-white px-8 py-2.5 rounded-full font-bold text-[11px] tracking-widest transition hover:scale-105 hover:shadow-[0_10px_20px_rgba(196,139,127,0.3)] active:scale-95 flex items-center gap-2">
            <MessageCircle size={14} /> AGENDAR
          </a>
        </div>

        <button className="md:hidden text-[#C48B7F]" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-neutral-100 p-8 flex flex-col space-y-8 text-center animate-fade-in-down shadow-2xl">
          <a href="#trabalhos" className="text-lg uppercase tracking-widest font-cinzel text-neutral-800" onClick={(e) => scrollToSection(e, 'trabalhos')}>Trabalhos</a>
          <a href="#espaco" className="text-lg uppercase tracking-widest font-cinzel text-neutral-800" onClick={(e) => scrollToSection(e, 'espaco')}>Nosso Espaço</a>
          <a href="#servicos" className="text-lg uppercase tracking-widest font-cinzel text-neutral-800" onClick={(e) => scrollToSection(e, 'servicos')}>Serviços</a>
          <a href="#depoimentos" className="text-lg uppercase tracking-widest font-cinzel text-neutral-800" onClick={(e) => scrollToSection(e, 'depoimentos')}>Depoimentos</a>
          <a href={WHATSAPP_URL} className="bg-[#C48B7F] text-white py-4 rounded-xl font-bold flex justify-center items-center gap-2 tracking-widest">
            <MessageCircle size={20} /> WHATSAPP
          </a>
        </div>
      )}
    </nav>
  );
};

const ServiceCategory = ({ title, services, highlight = false }: { title: string, services: string[], highlight?: boolean }) => {
  const priorities = ["Mechas", "Iluminados", "Dia de noiva", "Esmaltação em gel", "Harmonização", "Lavieen"];
  
  return (
    <div className={`p-10 rounded-3xl transition-all duration-700 hover:translate-y-[-10px] relative overflow-hidden group ${highlight ? 'bg-[#1A1A1A] text-white border-b-4 border-r-4 border-[#C48B7F] shadow-2xl' : 'bg-white border border-neutral-100 shadow-sm hover:shadow-xl'}`}>
      <h3 className={`font-cinzel text-xl mb-8 flex items-center gap-3 ${highlight ? 'text-white' : 'text-neutral-900'}`}>
        <div className="w-2 h-6 bg-[#C48B7F] rounded-full" /> {title}
      </h3>
      <ul className="space-y-5">
        {services.map((service, idx) => {
          const isPriority = priorities.some(p => service.toLowerCase().includes(p.toLowerCase()));
          return (
            <li key={idx} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${isPriority ? 'bg-[#C48B7F]' : (highlight ? 'bg-white/20' : 'bg-neutral-200 group-hover:bg-[#C48B7F]')}`} />
                <span className={`text-sm md:text-base transition-colors duration-300 ${isPriority ? (highlight ? 'text-[#C48B7F] font-bold' : 'text-neutral-900 font-bold') : (highlight ? 'text-white/60' : 'text-neutral-500 group-hover:text-neutral-900')}`}>
                  {service}
                </span>
              </div>
              {isPriority && (
                <span className="text-[9px] font-bold uppercase tracking-tighter bg-[#C48B7F]/10 text-[#C48B7F] px-2 py-0.5 rounded border border-[#C48B7F]/20">Prioridade</span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

const TeamCard = ({ name, role, focus, image }: { name: string, role: string, focus: string, image: string }) => (
  <div className="group relative overflow-hidden rounded-3xl bg-white border border-neutral-100 transition-all duration-500 hover:border-[#C48B7F]/50 shadow-sm hover:shadow-2xl">
    <div className="aspect-[3/4] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
      <img src={image} alt={name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
    </div>
    <div className="p-8 text-center space-y-3 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-1 bg-[#C48B7F] rounded-full"></div>
      <h4 className="font-cinzel text-xl text-neutral-900 uppercase tracking-wider font-bold">{name}</h4>
      <p className="text-[#C48B7F] text-xs font-bold uppercase tracking-[0.25em]">{role}</p>
      <p className="text-neutral-400 text-[11px] leading-relaxed uppercase tracking-widest pt-2 font-medium">{focus}</p>
    </div>
  </div>
);

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Todas');
  const categories = ['Todas', 'Mechas', 'Unhas', 'Estética'];
  
  const works = [
    { id: 1, category: 'Mechas', img: '/mechas.png', title: 'Morena Iluminada Personalizada' },
    { id: 2, category: 'Mechas', img: '/mechas2.png', title: 'Mechas Iluminadas Signature' },
    { id: 3, category: 'Unhas', img: '/unhas.png', title: 'Esmaltação em Gel' },
    { id: 4, category: 'Estética', img: '/limpeza.png', title: 'Limpeza de Pele' },
    { id: 5, category: 'Estética', img: '/preenchimento.png', title: 'Preenchimento labial' },
    { id: 6, category: 'Estética', img: '/depilação.png', title: 'Depilação a laser' },
  ];

  const filteredWorks = activeTab === 'Todas' ? works : works.filter(w => w.category === activeTab);

  return (
    <div className="min-h-screen selection:bg-[#C48B7F] selection:text-white bg-white text-neutral-900">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen min-h-[800px] flex flex-col justify-center items-center overflow-hidden bg-black text-white px-6 pt-24 md:pt-28">
        <div className="absolute inset-0 z-0">
          <img 
            src="/capa.jpeg" 
            alt="Joana Floriani - Especialista" 
            className="w-full h-full object-cover opacity-75 brightness-[0.65] scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-transparent to-black/80"></div>
        </div>

        <div className="container mx-auto relative z-10 flex flex-col items-center text-center gap-y-6 md:gap-y-8 animate-fade-in">
          <span className="font-cinzel text-[9px] md:text-[11px] tracking-[1.2em] text-[#C48B7F] uppercase font-bold opacity-80">
            ESTILO & SOFISTICAÇÃO
          </span>

          <div className="flex flex-col items-center">
            <img
              src="/logo.png"
              alt="Joana Floriani"
              className="w-full max-w-[520px] md:max-w-[720px] lg:max-w-[820px] max-h-[320px] md:max-h-[400px] lg:max-h-[440px] object-contain h-auto drop-shadow-2xl"
            />
            
            <div className="flex items-center gap-6 mt-4 md:mt-6 w-full justify-center">
              <div className="h-[1px] w-12 md:w-20 bg-[#C48B7F] opacity-40"></div>
              <div className="w-2 h-2 rounded-full border border-[#C48B7F] rotate-45"></div>
              <div className="h-[1px] w-12 md:w-20 bg-[#C48B7F] opacity-40"></div>
            </div>
          </div>

          <div className="space-y-2 md:space-y-3">
            <h2 className="font-cinzel text-[11px] md:text-sm tracking-[0.35em] font-light opacity-80 uppercase text-neutral-300">
              REFERÊNCIA <span className="text-[#C48B7F] font-bold mx-1">EM</span> MECHAS
            </h2>
            <h2 className="font-cinzel text-base md:text-xl lg:text-2xl tracking-[0.25em] font-bold text-rose-gold uppercase">
              BEAUTY STUDIO PREMIUM
            </h2>
          </div>

          <div className="max-w-2xl px-4">
            <p className="text-[9px] md:text-[10px] tracking-[0.35em] font-light text-neutral-400 uppercase leading-relaxed max-w-lg mx-auto border-t border-white/10 pt-6">
              DESIGN DE BELEZA PERSONALIZADO PARA REVELAR SUA IDENTIDADE ÚNICA.
            </p>
          </div>

          <div className="mt-2">
            <a 
              href={WHATSAPP_URL} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group relative bg-[#C48B7F] text-white px-10 md:px-14 py-4 md:py-5 transition-all duration-700 hover:scale-105 active:scale-95 flex items-center gap-4 overflow-hidden shadow-[0_30px_60px_rgba(196,139,127,0.3)]"
            >
              <div className="absolute inset-0 w-full h-full bg-black/20 translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500"></div>
              <MessageCircle size={20} fill="currentColor" className="relative z-10 text-white" />
              <span className="relative z-10 font-cinzel text-[11px] md:text-xs tracking-[0.45em] font-bold uppercase">
                AGENDAR CONSULTA VIP
              </span>
            </a>
          </div>
        </div>

        {/* Stats Bottom Section */}
        <div className="absolute bottom-6 w-full max-w-4xl px-6 grid grid-cols-3 gap-6 items-center animate-fade-in-up delay-500 opacity-60">
          <div className="text-center">
            <span className="font-cinzel text-lg md:text-xl font-bold text-[#C48B7F]">4+</span>
            <p className="text-[7px] md:text-[9px] tracking-[0.3em] uppercase text-white/50 font-medium mt-1">ANOS DE DOMÍNIO</p>
          </div>
          <div className="text-center border-x border-white/10">
            <span className="font-cinzel text-lg md:text-xl font-bold text-[#C48B7F]">1:1</span>
            <p className="text-[7px] md:text-[9px] tracking-[0.3em] uppercase text-white/50 font-medium mt-1">ATENDIMENTO ÚNICO</p>
          </div>
          <div className="text-center">
            <span className="font-cinzel text-lg md:text-xl font-bold text-[#C48B7F]">VIP</span>
            <p className="text-[7px] md:text-[9px] tracking-[0.3em] uppercase text-white/50 font-medium mt-1">TIMBÓ - SC</p>
          </div>
        </div>
      </section>

      {/* Specialist Authority Section */}
      <section className="bg-[#1A1A1A] py-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-[#C48B7F]/10 rounded-full blur-[120px]"></div>
        <div className="container mx-auto px-6 text-center space-y-10 relative z-10">
          <div className="w-24 h-1 bg-[#C48B7F] mx-auto rounded-full"></div>
          <span className="font-script text-5xl text-[#C48B7F]">Referência em Santa Catarina</span>
          <h2 className="font-cinzel text-4xl md:text-6xl max-w-5xl mx-auto leading-tight text-white font-bold">
            A Arte do <span className="text-rose-gold italic">Cabelo Iluminado</span> Personalizado
          </h2>
          <p className="text-neutral-400 max-w-3xl mx-auto text-xl font-light leading-relaxed">
            Joana Luiza Floriani é reconhecida por suas técnicas avançadas que unem saúde capilar e estética de luxo. 
            Cada mecha é desenhada para iluminar não apenas o rosto, mas a alma da mulher contemporânea.
          </p>
          <div className="flex justify-center gap-3">
            {[...Array(5)].map((_, i) => <Star key={i} size={24} fill="#C48B7F" className="text-[#C48B7F]" />)}
          </div>
        </div>
      </section>

      {/* NOSSOS TRABALHOS */}
      <section id="trabalhos" className="py-32 bg-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-6 mb-20">
            <span className="font-cinzel text-[#C48B7F] tracking-[0.4em] text-[10px] md:text-xs uppercase font-black">
              TRANSFORMAÇÕES REAIS
            </span>
            <h2 className="font-cinzel text-4xl md:text-6xl text-neutral-900 font-bold uppercase">
              Nossos Trabalhos
            </h2>
            <div className="w-24 h-[1px] bg-[#C48B7F] mx-auto opacity-40"></div>
            
            <div className="flex flex-wrap justify-center gap-4 md:gap-8 pt-8">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`font-cinzel text-[10px] md:text-xs uppercase tracking-[0.2em] font-bold py-2 px-4 border-b-2 transition-all duration-300 ${
                    activeTab === cat 
                      ? 'border-[#C48B7F] text-[#C48B7F]' 
                      : 'border-transparent text-neutral-400 hover:text-neutral-600'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
            {filteredWorks.map((work) => (
              <div 
                key={work.id} 
                className="group relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-700 bg-neutral-100"
              >
                <img 
                  src={work.img} 
                  alt={work.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10">
                  <span className="font-cinzel text-[#C48B7F] text-[10px] uppercase tracking-widest font-bold mb-2">
                    {work.category}
                  </span>
                  <h4 className="font-cinzel text-white text-xl tracking-wider font-bold">
                    {work.title}
                  </h4>
                  <div className="mt-4 flex items-center gap-2 text-white/60 text-[10px] uppercase tracking-widest font-bold">
                    <span>Ver detalhes</span>
                    <Maximize2 size={12} className="text-[#C48B7F]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOSSO ESPAÇO */}
      <section id="espaco" className="py-32 bg-[#1A1A1A] relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-6 mb-20">
            <span className="font-cinzel text-[#C48B7F] tracking-[0.4em] text-[10px] md:text-xs uppercase font-black">
              AMBIENTE PREMIUM
            </span>
            <h2 className="font-cinzel text-4xl md:text-6xl text-white font-bold uppercase">
              Nosso Espaço
            </h2>
            <p className="text-neutral-400 font-light text-sm md:text-lg max-w-2xl mx-auto uppercase tracking-widest">
              Um studio pensado em cada detalhe para te receber.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 md:gap-12 max-w-7xl mx-auto">
            {[
              '/estudio%20(1).jpeg',
              '/estudio%20(2).jpeg',
              '/estudio%20(3).jpeg',
              '/estudio%20(4).jpeg',
              '/estudio%20(5).jpeg',
              '/estudio%20(6).jpeg',
            ].map((src, idx) => (
              <div key={idx} className="group relative aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-neutral-900/50">
                <img
                  src={src}
                  alt={`Nosso espaço ${idx + 1}`}
                  loading="lazy"
                  decoding="async"
                  style={{ imageRendering: 'auto' }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-70 transition-opacity duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Menu Section */}
      <section id="servicos" className="py-32 bg-[#F9F9F9] relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-10">
            <div className="space-y-6">
              <span className="text-[#C48B7F] tracking-[0.5em] text-xs uppercase font-black flex items-center gap-3">
                <div className="w-12 h-1 bg-[#C48B7F] rounded-full"></div> Menu de Experiências
              </span>
              <h2 className="font-cinzel text-5xl md:text-6xl text-neutral-900 font-bold">Especialidades do Studio</h2>
            </div>
            <p className="text-neutral-400 max-w-sm text-sm uppercase tracking-[0.25em] font-bold leading-loose text-center md:text-left">
              Procedimentos premium realizados por especialistas dedicadas.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            <ServiceCategory 
              title="Cabelo" 
              services={[
                "Mechas & Iluminados (Master)",
                "Tratamentos Capilares de Luxo",
                "Alisamentos & Alinhamentos",
                "Coloração & Visagismo",
                "Penteados & Dia de Noiva",
                "Cortes de Estilo"
              ]}
              highlight={true}
            />
            <ServiceCategory 
              title="Nails & Feet" 
              services={[
                "Esmaltação em Gel & Blindagens",
                "Spa de Pés & Plástica de Pés",
                "Manicure & Pedicure Premium",
                "Alongamentos em Fibra"
              ]}
            />
            <ServiceCategory 
              title="Estética" 
              services={[
                "Depilação a Laser (Inovador)",
                "Limpeza de Pele Indolor",
                "Designer de Sobrancelhas",
                "Depilação com Cera",
                "Maquiagem Social de Luxo"
              ]}
            />
            <ServiceCategory 
              title="Biomédica" 
              services={[
                "Harmonização Facial Master",
                "Toxina Botulínica (Botox)",
                "Laser Lavieen (Destaque)",
                "Bioestimuladores de Colágeno",
                "Skinbooster & Microagulhamento",
                "Preenchimento Facial Estratégico",
                "Secagem de Vasinhos (PEIM)"
              ]}
            />
          </div>
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section id="depoimentos" className="py-32 bg-white relative">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-6 mb-24">
            <span className="font-cinzel text-[#C48B7F] tracking-[0.4em] text-[10px] md:text-xs uppercase font-black">
              RECONHECIMENTO VIP
            </span>
            <h2 className="font-cinzel text-4xl md:text-6xl text-neutral-900 font-bold uppercase">
              O Que as Nossas Clientes Dizem
            </h2>
            <div className="w-24 h-[1px] bg-[#C48B7F] mx-auto opacity-40"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                name: "Carol", 
                text: "Oiii .. só passando pra falar que eu amei vc ,não só vc mais sei trabalho. O teu jeito de atender. Me senti realmente mto bem,e como já te conhecia a anos. Se eu conseguir o seguro, vou aí pintar o cabelo com vc", 
                role: "Feedback" 
              },
              { 
                name: "Deise", 
                text: "Joanaaaa!!! Passando pra dizer que eu amei o meu cabelo!! Ele ficou intacto até o final da festa!! Total de 12 horas!!! Obrigado pela sua dedicação e profissionalismo sempre!! Sou sua Fã!!!!!!! Beijosss", 
                role: "Feedback" 
              },
              { 
                name: "Sara", 
                text: "Oiie amiga! Tudo bem? Sério que atendimento emm, parabéns!! 👏👏👏👏 Amei o seu trabalho, super indico de coração!! Amei tudo ❤️ Você é uma pessoa incrível!! Vai muito longe", 
                role: "Feedback" 
              }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-neutral-50 p-12 rounded-[3rem] border border-neutral-100 hover:bg-white hover:shadow-[0_40px_80px_rgba(0,0,0,0.06)] transition-all duration-700 group">
                <div className="mb-8">
                  <Quote size={40} className="text-[#C48B7F] opacity-20 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#C48B7F" className="text-[#C48B7F]" />)}
                </div>
                <p className="text-neutral-700 text-lg leading-relaxed font-light mb-10 italic">
                  "{testimonial.text}"
                </p>
                <div>
                  <h4 className="font-cinzel text-neutral-900 font-bold tracking-widest text-sm uppercase">{testimonial.name}</h4>
                  <p className="text-[10px] text-[#C48B7F] uppercase tracking-[0.3em] font-black mt-1">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="equipe" className="py-32 bg-[#F9F9F9] relative overflow-hidden">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#C48B7F]/10 blur-[150px] rounded-full translate-x-1/2"></div>
        <div className="container mx-auto px-6">
          <div className="text-center mb-24 space-y-6">
            <span className="font-script text-5xl text-[#C48B7F]">Expertise e Acolhimento</span>
            <h2 className="font-cinzel text-4xl md:text-5xl text-neutral-900 font-bold uppercase tracking-widest">Nossa Equipe de <span className="text-[#C48B7F]">Especialistas</span></h2>
            <div className="w-32 h-1 bg-[#C48B7F] mx-auto rounded-full mt-8"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-16 max-w-7xl mx-auto">
            <TeamCard 
              name="Joana Luiza Floriani"
              role="Hair Specialist & Bridal Artist"
              focus="Especialista em Mechas, Iluminados, Penteados, Dia de Noiva e Designer de Sobrancelhas"
              image="/joana.jpeg"
            />
            <TeamCard 
              name="Caroline"
              role="Nail Design & Estética"
              focus="Esmaltação em Gel, Blindagem, Spa de Pés e Designer de Sobrancelhas"
              image="/caroline.jpeg"
            />
            <TeamCard 
              name="Daniele"
              role="Biomédica Esteta"
              focus="Harmonização Facial, Botox, Laser Lavieen, Bioestimuladores e Skinbooster"
              image="/daniele.jpeg"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A1A1A] pt-40 pb-20 border-t border-neutral-800 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-24 mb-32">
            <div className="space-y-10 text-center lg:text-left">
              <div className="flex flex-col">
                <span className="font-cinzel text-xl md:text-2xl tracking-widest text-white uppercase font-bold">Joana Floriani</span>
                <span className="font-cinzel text-[10px] md:text-xs tracking-[0.5em] text-[#C48B7F] uppercase -mt-1 font-black">Beauty Studio</span>
              </div>
              <p className="text-neutral-500 text-lg leading-relaxed max-w-sm mx-auto lg:ml-0 font-light">
                O refúgio da beleza de luxo em Timbó. Exclusividade, técnica magistral e o cuidado que você merece.
              </p>
            </div>

            <div className="space-y-10 text-center lg:text-left">
              <h4 className="font-cinzel text-2xl text-white tracking-[0.3em] uppercase font-bold">Atendimento</h4>
              <ul className="space-y-8 text-neutral-400">
                <li className="flex flex-col items-center lg:items-start gap-3">
                  <div className="flex items-center gap-4 text-[#C48B7F]">
                    <MapPin size={24} />
                    <span className="uppercase tracking-widest text-xs font-black">Localização</span>
                  </div>
                  <span className="font-medium text-lg text-white">Timbó – Santa Catarina, Brasil</span>
                </li>
                <li className="flex flex-col items-center lg:items-start gap-3">
                  <div className="flex items-center gap-4 text-[#C48B7F]">
                    <Clock size={24} />
                    <span className="uppercase tracking-widest text-xs font-black">Modalidade</span>
                  </div>
                  <span className="font-medium text-lg text-white">Exclusivamente por Agendamento</span>
                </li>
              </ul>
            </div>

            <div className="space-y-10">
              <div className="bg-neutral-900 p-12 rounded-[3rem] border border-[#C48B7F]/30 text-center space-y-8 shadow-2xl">
                <h4 className="font-cinzel text-3xl text-white uppercase tracking-widest font-bold">Inicie sua Mudança</h4>
                <a 
                  href={WHATSAPP_URL} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="block w-full bg-[#C48B7F] text-white font-bold py-5 rounded-full transition-all duration-700 hover:scale-105 active:scale-95 shadow-[0_20px_40px_rgba(196,139,127,0.4)] tracking-[0.3em] text-xs uppercase"
                >
                  Agendar AGORA via WhatsApp
                </a>
              </div>
            </div>
          </div>
          <div className="pt-20 border-t border-neutral-800 flex flex-col md:flex-row justify-between items-center gap-10 text-[10px] uppercase tracking-[0.4em] text-neutral-600 font-black">
            <p>© 2026 Joana Floriani Beauty Studio. Premium Experience.</p>
          </div>
        </div>
      </footer>

      {/* Conversion FAB */}
      <a 
        href={WHATSAPP_URL} 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-12 right-12 z-[100] bg-[#25D366] text-white p-6 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-all duration-500 hover:scale-110 active:scale-90 group border-4 border-white"
      >
        <MessageCircle size={36} />
      </a>
    </div>
  );
}

export default App;
