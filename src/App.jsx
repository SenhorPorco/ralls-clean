import React, { useState, useEffect, useRef } from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  ArrowRight, 
  CheckCircle2, 
  MessageSquare, 
  Menu, 
  X, 
  ChevronDown, 
  Zap, 
  Activity, 
  Calendar, 
  Sparkles,
  Droplet,
  Award,
  ChevronRight,
  ShieldCheck,
  Star
} from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Registrar ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  // Refs para animações
  const heroRef = useRef(null);
  const philosophyRef = useRef(null);
  const protocolRef = useRef(null);

  // Monitorar rolagem para a Navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 1. ANIMAÇÕES GSAP (Hero & Philosophy)
  useEffect(() => {
    let ctx = gsap.context(() => {
      // Animação Hero
      const heroTl = gsap.timeline();
      heroTl.fromTo('.hero-title-part1', 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
      )
      .fromTo('.hero-title-part2', 
        { y: 40, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out' },
        '-=0.5'
      )
      .fromTo('.hero-subtitle', 
        { y: 30, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
        '-=0.6'
      )
      .fromTo('.hero-cta', 
        { y: 20, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
        '-=0.5'
      );

      // Animação Philosophy (Texto no Scroll)
      gsap.fromTo('.philosophy-text-reveal',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: philosophyRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Efeito de empilhamento (Stacking Cards) no Protocol
      const cards = gsap.utils.toArray('.protocol-card');
      cards.forEach((card, index) => {
        if (index < cards.length - 1) {
          gsap.to(card, {
            scale: 0.9,
            opacity: 0.5,
            filter: 'blur(8px)',
            scrollTrigger: {
              trigger: cards[index + 1],
              start: 'top 30%',
              end: 'top 10%',
              scrub: true,
            }
          });
        }
      });

    }, heroRef);

    return () => ctx.revert();
  }, []);

  // 2. LÓGICA CARD 1 - "Diagnostic Shuffler" (Serviços)
  const [shuffledServices, setShuffledServices] = useState([
    {
      id: 1,
      title: "Higienização de Sofás",
      description: "Extração de ácaros, fungos e manchas difíceis sem danificar as tramas do tecido.",
      icon: <Sparkles className="w-8 h-8 text-brand-cyan" />,
      tag: "PERFORMANCE"
    },
    {
      id: 2,
      title: "Lavagem de Tapetes",
      description: "Tratamento especializado que remove poeira e odores profundos das fibras.",
      icon: <Droplet className="w-8 h-8 text-brand-cyan" />,
      tag: "CUIDADO"
    },
    {
      id: 3,
      title: "Limpeza de Colchões",
      description: "Desinfecção profunda e eliminação de alérgenos para garantir noites de sono seguras.",
      icon: <ShieldCheck className="w-8 h-8 text-brand-cyan" />,
      tag: "SAÚDE"
    }
  ]);

  useEffect(() => {
    const timer = setInterval(() => {
      setShuffledServices(prev => {
        const copy = [...prev];
        const lastItem = copy.pop();
        copy.unshift(lastItem);
        return copy;
      });
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // 3. LÓGICA CARD 2 - "Telemetry Typewriter" (Ordens de Serviço Ativas)
  const logsList = [
    "Equipe Ralfe & Marcelo iniciando higienização no bairro Castelo...",
    "Aspiração molecular ativa: Extração de 99.7% de ácaros e resíduos.",
    "Aplicação de tensoativos biodegradáveis em sofá retrátil.",
    "Secagem mecânica termo-ativa ativada em colchão King Size.",
    "Higienização de tapete persa concluída no centro de tratamento.",
    "Pedido concluído: Sofá impermeabilizado com barreira ativa contra líquidos."
  ];
  const [currentLogText, setCurrentLogText] = useState("");
  const [logIndex, setLogIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const handleType = () => {
      const currentLog = logsList[logIndex];
      if (!isDeleting) {
        setCurrentLogText(currentLog.substring(0, charIndex + 1));
        setCharIndex(prev => prev + 1);
        
        if (charIndex >= currentLog.length) {
          setTimeout(() => setIsDeleting(true), 2500);
        }
      } else {
        setCurrentLogText(currentLog.substring(0, charIndex - 1));
        setCharIndex(prev => prev - 1);

        if (charIndex <= 0) {
          setIsDeleting(false);
          setLogIndex(prev => (prev + 1) % logsList.length);
          setCharIndex(0);
        }
      }
    };

    const speed = isDeleting ? 25 : 55;
    const typeTimeout = setTimeout(handleType, speed);
    return () => clearTimeout(typeTimeout);
  }, [charIndex, isDeleting, logIndex]);

  // 4. LÓGICA CARD 3 - "Cursor Protocol Scheduler" (Simulador de Agenda)
  const [activeDay, setActiveDay] = useState(null);
  const [showCursor, setShowCursor] = useState(true);
  const [cursorPos, setCursorPos] = useState({ x: 10, y: 10 });
  const [scheduleStatus, setScheduleStatus] = useState("Aguardando Agendamento");
  const gridRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const runSchedulerAnimation = async () => {
      while (true) {
        // Reset
        setActiveDay(null);
        setScheduleStatus("Selecionando dia...");
        setCursorPos({ x: 20, y: 30 });
        await new Promise(r => setTimeout(r, 1000));

        // Mover cursor para o Sábado (index 5)
        setCursorPos({ x: 210, y: 45 });
        await new Promise(r => setTimeout(r, 1000));
        
        // Clicar no Sábado
        setActiveDay(5); // SAB
        setScheduleStatus("Sábado selecionado");
        await new Promise(r => setTimeout(r, 800));

        // Mover para o botão "Reservar Horário"
        setCursorPos({ x: 130, y: 160 });
        await new Promise(r => setTimeout(r, 1000));

        // Clicar e agendar
        setScheduleStatus("Visita Reservada! [SÁBADO]");
        await new Promise(r => setTimeout(r, 2000));
      }
    };
    runSchedulerAnimation();
  }, []);

  // WhatsApp Link Helper
  const getWhatsAppLink = (message) => {
    return `https://wa.me/5531971693329?text=${encodeURIComponent(message)}`;
  };

  const faqData = [
    {
      question: "Quanto tempo demora para o estofado secar após a higienização?",
      answer: "Em média, leva de 4 a 6 horas para secar completamente. Esse prazo reduzido é possível graças às nossas extratoras de alta sucção termo-ativas, que removem 95% da umidade do tecido no próprio local."
    },
    {
      question: "Os produtos de limpeza são seguros para crianças e animais de estimação?",
      answer: "Sim, absolutamente. Utilizamos apenas produtos biodegradáveis de alta tecnologia e regulamentados pela ANVISA. Eles são livres de substâncias tóxicas e completamente seguros para sua família e pets após a secagem."
    },
    {
      question: "Os tapetes são higienizados na minha residência ou recolhidos?",
      answer: "Para garantir uma limpeza profissional profunda e secagem perfeita livre de umidade residual, nós retiramos os tapetes e realizamos o tratamento completo em nosso centro de lavagem. Oferecemos busca e entrega grátis no Castelo e região metropolitana de BH."
    },
    {
      question: "A higienização remove qualquer tipo de mancha e odor?",
      answer: "Eliminamos 99% dos odores orgânicos (como urina de pet, mofo e suor) e a maior parte das manchas recentes. Manchas que causaram descoloração química das fibras do tecido não podem ser revertidas, mas nós fazemos um teste inicial prévio e informamos sobre o resultado esperado."
    },
    {
      question: "Como funciona o serviço de impermeabilização?",
      answer: "Nossa impermeabilização premium cria uma barreira invisível de nanoproteção sobre as fibras do tecido, impedindo a penetração de líquidos (água, suco, refrigerante e café) e evitando manchas de acidentes cotidianos, facilitando a limpeza apenas com um papel absorvente."
    }
  ];

  return (
    <div className="noise-bg min-h-screen relative font-sans text-brand-gray-light bg-brand-dark-deep select-none">
      
      {/* A. NAVBAR ("A Ilha Flutuante") */}
      <nav className={`fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl z-50 rounded-full transition-all duration-500 border ${
        isScrolled 
          ? 'glass-panel py-3 px-6 shadow-2xl border-brand-dark-border' 
          : 'bg-transparent py-4 px-6 border-transparent'
      }`}>
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <Sparkles className="w-5 h-5 text-brand-cyan animate-pulse" />
            <span className="font-heading font-extrabold text-lg md:text-xl tracking-tighter text-white">
              RALLS <span className="text-brand-cyan">CLEAN</span>
            </span>
          </a>

          {/* Links Desktop */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#servicos" className="link-lift text-sm font-medium text-brand-gray-text hover:text-white">Serviços</a>
            <a href="#diferenciais" className="link-lift text-sm font-medium text-brand-gray-text hover:text-white">Diferenciais</a>
            <a href="#processo" className="link-lift text-sm font-medium text-brand-gray-text hover:text-white">Nosso Método</a>
            <a href="#depoimentos" className="link-lift text-sm font-medium text-brand-gray-text hover:text-white">Opiniões</a>
            <a href="#faq" className="link-lift text-sm font-medium text-brand-gray-text hover:text-white">Dúvidas</a>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a 
              href={getWhatsAppLink("Olá Ralfe! Gostaria de solicitar um orçamento para higienização dos meus estofados.")}
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-magnetic btn-sliding-bg px-5 py-2.5 rounded-full bg-brand-cyan text-brand-dark-deep text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-brand-cyan/20"
            >
              Orçamento Rápido
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white p-1 hover:text-brand-cyan transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="absolute top-16 left-0 right-0 glass-panel border border-brand-dark-border rounded-3xl p-6 flex flex-col gap-4 shadow-xl md:hidden">
            <a href="#servicos" onClick={() => setMobileMenuOpen(false)} className="text-base font-semibold text-brand-gray-light py-1 border-b border-brand-dark-border/40">Serviços</a>
            <a href="#diferenciais" onClick={() => setMobileMenuOpen(false)} className="text-base font-semibold text-brand-gray-light py-1 border-b border-brand-dark-border/40">Diferenciais</a>
            <a href="#processo" onClick={() => setMobileMenuOpen(false)} className="text-base font-semibold text-brand-gray-light py-1 border-b border-brand-dark-border/40">Nosso Método</a>
            <a href="#depoimentos" onClick={() => setMobileMenuOpen(false)} className="text-base font-semibold text-brand-gray-light py-1 border-b border-brand-dark-border/40">Opiniões</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="text-base font-semibold text-brand-gray-light py-1">Dúvidas</a>
            <a 
              href={getWhatsAppLink("Olá Ralfe! Gostaria de solicitar um orçamento para higienização dos meus estofados.")}
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full py-3 rounded-xl bg-brand-cyan text-brand-dark-deep text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 mt-2 shadow-md shadow-brand-cyan/10"
            >
              Chamar no WhatsApp
              <Phone className="w-4 h-4" />
            </a>
          </div>
        )}
      </nav>

      {/* B. HERO SECTION ("A Cena de Abertura") */}
      <header ref={heroRef} className="relative h-[100dvh] w-full flex items-end justify-start overflow-hidden px-6 md:px-16 pb-20 md:pb-28">
        {/* Background Image & Overlay */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat scale-105 transition-transform duration-10000"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=1920')",
          }}
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-brand-dark-deep via-brand-dark-deep/80 to-transparent" />
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-brand-dark-deep/90 via-brand-dark-deep/30 to-transparent" />

        {/* Hero Content */}
        <div className="relative z-20 max-w-4xl text-left">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel border-brand-dark-border/70 text-brand-cyan text-xs font-semibold uppercase tracking-wider mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-cyan animate-ping" />
            Nota 5.0 Estrelas no Google Maps
          </div>

          {/* Heading */}
          <h1 className="font-heading font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05] text-white tracking-tighter uppercase">
            <span className="hero-title-part1 block">HIGIENIZAÇÃO E</span>
            <span className="hero-title-part2 font-drama italic text-brand-cyan font-normal text-stroke block mt-2">
              Pureza Absoluta.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="hero-subtitle text-brand-gray-text text-base md:text-xl max-w-2xl mt-6 font-normal leading-relaxed">
            Restauramos a saúde e a estética do seu patrimônio. Tecnologia termo-ativa profunda de extração de ácaros, fungos e odores com secagem ultra-rápida. Cuidado premium focado na saúde de sua família no Castelo e região metropolitana de BH.
          </p>

          {/* CTAs */}
          <div className="hero-cta flex flex-wrap gap-4 mt-8">
            <a 
              href={getWhatsAppLink("Olá Ralfe! Gostaria de agendar uma higienização. Tenho interesse em receber um orçamento no WhatsApp.")}
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-magnetic btn-sliding-bg px-8 py-4 rounded-2xl bg-brand-cyan text-brand-dark-deep text-sm font-bold uppercase tracking-wider flex items-center gap-3 shadow-2xl shadow-brand-cyan/20 group"
            >
              Solicitar Orçamento no WhatsApp
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <a 
              href="#servicos" 
              className="btn-magnetic px-8 py-4 rounded-2xl border border-brand-dark-border glass-panel text-white text-sm font-bold uppercase tracking-wider flex items-center gap-2 hover:bg-white/5 transition-colors"
            >
              Nossos Serviços
            </a>
          </div>
        </div>

        {/* Info Piles (Bottom Desktop) */}
        <div className="hidden lg:flex absolute bottom-8 right-16 z-20 gap-8">
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-brand-cyan" />
            <div className="text-left">
              <p className="text-xs text-brand-gray-text uppercase font-semibold">Horário de Atendimento</p>
              <p className="text-sm font-bold text-white">Seg a Sex: 8h-18h | Sáb: 8h-13h</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-brand-cyan" />
            <div className="text-left">
              <p className="text-xs text-brand-gray-text uppercase font-semibold">Atendimento Local</p>
              <p className="text-sm font-bold text-white">Castelo, Belo Horizonte - MG</p>
            </div>
          </div>
        </div>
      </header>

      {/* C. FEATURES / DIFERENCIAIS ("Artefatos Funcionais Interativos") */}
      <section id="diferenciais" className="py-24 px-6 md:px-16 max-w-7xl mx-auto relative z-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-brand-cyan uppercase tracking-widest">Diferenciais Ralls Clean</span>
          <h2 className="font-heading font-black text-3xl md:text-5xl mt-2 text-white tracking-tight uppercase">
            A união entre tecnologia e cuidado artesanal
          </h2>
          <p className="text-brand-gray-text text-base md:text-lg mt-4 max-w-xl mx-auto">
            Não fazemos apenas limpeza superficial. Desenvolvemos processos de higienização molecular profunda sob controle operacional transparente.
          </p>
        </div>

        {/* Grid de 3 Cards Interativos */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          
          {/* Card 1: Diagnostic Shuffler (Serviços) */}
          <div className="glass-panel p-8 rounded-4xl border border-brand-dark-border/60 flex flex-col justify-between h-[450px] relative overflow-hidden group hover:border-brand-cyan/20 transition-colors">
            <div>
              <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] font-bold text-brand-cyan tracking-widest uppercase bg-brand-cyan/10 px-2.5 py-1 rounded-full">
                  Diagnostic Shuffler
                </span>
                <span className="text-xs text-brand-gray-text font-mono">Frentes de Limpeza</span>
              </div>
              <h3 className="font-heading font-bold text-2xl text-white mb-2">Higienização Especializada</h3>
              <p className="text-brand-gray-text text-sm mb-6">Nossas principais linhas de atuação com tecnologia termo-ativa.</p>
            </div>

            {/* Shuffler Stack UI */}
            <div className="relative h-48 w-full flex items-center justify-center">
              {shuffledServices.map((service, idx) => {
                const zIndex = 3 - idx;
                const translateY = idx * 12;
                const scale = 1 - (idx * 0.05);
                const opacity = 1 - (idx * 0.25);

                return (
                  <div
                    key={service.id}
                    className="absolute w-full bg-brand-dark-card border border-brand-dark-border/85 rounded-2xl p-5 shadow-2xl transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] flex gap-4"
                    style={{
                      transform: `translateY(${translateY}px) scale(${scale})`,
                      zIndex,
                      opacity,
                    }}
                  >
                    <div className="p-3 bg-brand-dark-deep rounded-xl self-start text-brand-cyan">
                      {service.icon}
                    </div>
                    <div className="text-left">
                      <span className="text-[8px] font-bold text-brand-cyan tracking-wider bg-brand-cyan/10 px-2 py-0.5 rounded-full mb-1 inline-block">
                        {service.tag}
                      </span>
                      <h4 className="text-white font-bold text-sm">{service.title}</h4>
                      <p className="text-brand-gray-text text-[11px] leading-snug mt-1">{service.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="text-xs font-mono text-brand-gray-text mt-4">
              *Atualiza rotativamente a cada 3 segundos
            </div>
          </div>

          {/* Card 2: Telemetry Typewriter (Feed das Operações) */}
          <div className="glass-panel p-8 rounded-4xl border border-brand-dark-border/60 flex flex-col justify-between h-[450px] group hover:border-brand-cyan/20 transition-colors">
            <div>
              <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] font-bold text-brand-cyan-light tracking-widest uppercase bg-brand-cyan/10 px-2.5 py-1 rounded-full">
                  Telemetry Typewriter
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  <span className="text-[10px] text-brand-cyan-light font-mono">Live Feed</span>
                </div>
              </div>
              <h3 className="font-heading font-bold text-2xl text-white mb-2">Monitoramento Técnico</h3>
              <p className="text-brand-gray-text text-sm mb-6">Acompanhamento em tempo real das etapas executadas no local.</p>
            </div>

            {/* Typewriter terminal window */}
            <div className="flex-grow bg-brand-dark-deep border border-brand-dark-border rounded-2xl p-4 font-mono text-xs text-left relative overflow-hidden flex flex-col justify-between">
              <div className="text-brand-cyan/50 mb-2">// CONSOLE RALLS CLEAN v2.10</div>
              <div className="text-white flex-grow leading-relaxed flex items-start">
                <span className="text-brand-cyan mr-2">&gt;</span>
                <span>
                  {currentLogText}
                  <span className="inline-block w-1.5 h-3 bg-brand-cyan ml-1 animate-pulse" />
                </span>
              </div>
              <div className="mt-4 flex items-center justify-between text-[10px] text-brand-gray-text border-t border-brand-dark-border/50 pt-2">
                <span>BELO HORIZONTE, MG</span>
                <span>STATUS: OPERANTE</span>
              </div>
            </div>

            <div className="text-xs text-brand-gray-text mt-4">
              Garantia de segurança e transparência com produtos certificados.
            </div>
          </div>

          {/* Card 3: Cursor Protocol Scheduler (Orçamento) */}
          <div className="glass-panel p-8 rounded-4xl border border-brand-dark-border/60 flex flex-col justify-between h-[450px] group hover:border-brand-cyan/20 transition-colors relative overflow-hidden">
            <div>
              <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] font-bold text-brand-cyan tracking-widest uppercase bg-brand-cyan/10 px-2.5 py-1 rounded-full">
                  Protocol Scheduler
                </span>
                <span className="text-xs text-brand-gray-text font-mono">Simulador</span>
              </div>
              <h3 className="font-heading font-bold text-2xl text-white mb-2">Agendamento Fácil</h3>
              <p className="text-brand-gray-text text-sm mb-4">Escolha a melhor data e programe a visita de forma simplificada.</p>
            </div>

            {/* Scheduler Grid Wrapper */}
            <div ref={gridRef} className="relative bg-brand-dark-deep border border-brand-dark-border rounded-2xl p-4 text-center">
              <div className="text-[10px] text-brand-gray-text font-mono uppercase tracking-wider mb-2 flex justify-between">
                <span>Dia de Preferência</span>
                <span className="text-brand-cyan font-bold">{scheduleStatus}</span>
              </div>
              
              {/* Days Grid */}
              <div className="grid grid-cols-6 gap-1.5">
                {['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SAB'].map((day, idx) => (
                  <div 
                    key={day}
                    className={`py-2 text-[9px] font-bold rounded-lg border transition-all duration-300 ${
                      activeDay === idx 
                        ? 'bg-brand-cyan/20 border-brand-cyan text-brand-cyan shadow-md' 
                        : 'bg-brand-dark-card border-brand-dark-border/50 text-brand-gray-text'
                    }`}
                  >
                    {day}
                  </div>
                ))}
              </div>

              {/* Botão Agendar */}
              <button 
                ref={buttonRef}
                className={`w-full mt-4 py-2 px-3 text-[10px] font-bold uppercase rounded-lg border transition-all duration-500 ${
                  scheduleStatus.includes("Reservada")
                    ? 'bg-green-500/20 border-green-500 text-green-400'
                    : 'bg-brand-dark-card border-brand-dark-border text-brand-gray-text'
                }`}
              >
                {scheduleStatus.includes("Reservada") ? "Dia Reservado!" : "Confirmar Dia da Visita"}
              </button>

              {/* Cursor SVG Animado */}
              {showCursor && (
                <div 
                  className="absolute pointer-events-none transition-all duration-1000 ease-in-out"
                  style={{ 
                    left: `${cursorPos.x}px`, 
                    top: `${cursorPos.y}px` 
                  }}
                >
                  <svg className="w-5 h-5 text-brand-cyan fill-brand-cyan drop-shadow-md" viewBox="0 0 24 24">
                    <path d="M4.5 3V17L9 12.5L14.5 21L17.5 19L12 10.5L17.5 9L4.5 3Z" />
                  </svg>
                </div>
              )}
            </div>

            <div className="text-xs text-brand-gray-text mt-4">
              Atendimento ágil com rotas planejadas na região metropolitana.
            </div>
          </div>

        </div>
      </section>

      {/* D. PHILOSOPHY ("O Manifesto") */}
      <section 
        id="manifesto"
        ref={philosophyRef}
        className="relative py-28 px-6 md:px-16 w-full overflow-hidden text-center bg-brand-dark-card"
      >
        {/* Parallax Background Textures */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center opacity-5 mix-blend-overlay"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1528740561666-bd2479ad040c?auto=format&fit=crop&q=80&w=1920')",
          }}
        />
        <div className="absolute inset-0 z-10 bg-brand-dark-card/90" />

        <div className="relative z-20 max-w-5xl mx-auto flex flex-col items-center justify-center">
          <span className="text-brand-cyan uppercase text-xs font-extrabold tracking-widest mb-6">Manifesto Ralls Clean</span>
          
          <div className="space-y-8">
            {/* Primeira declaração: Crítica ao comum */}
            <p className="philosophy-text-reveal text-brand-gray-text text-lg sm:text-2xl md:text-3xl max-w-3xl font-light leading-relaxed">
              "A maioria das empresas de higienização foca em molhar estofados com produtos químicos de baixo custo, deixando umidade residual, mau cheiro e danificando as tramas do tecido."
            </p>

            {/* Divisor */}
            <div className="philosophy-text-reveal flex items-center justify-center gap-4 my-8">
              <span className="w-16 h-px bg-brand-dark-border" />
              <Droplet className="w-6 h-6 text-brand-cyan animate-pulse" />
              <span className="w-16 h-px bg-brand-dark-border" />
            </div>

            {/* Segunda declaração: O diferencial */}
            <p className="philosophy-text-reveal font-heading font-black text-3xl sm:text-5xl md:text-6xl text-white tracking-tight uppercase leading-none max-w-4xl">
              NÓS FOCAMOS EM HIGIENIZAÇÃO TERMO-ATIVA PROFUNDA E <span className="font-drama italic text-brand-cyan-glow text-stroke font-normal">Filtração de Impurezas</span> COM PRODUTOS ECO-AMIGÁVEIS E SECAGEM ULTRA-RÁPIDA.
            </p>
          </div>

          <a 
            href={getWhatsAppLink("Olá Ralfe! Li o manifesto de vocês e gostaria de agendar um serviço diferenciado com secagem rápida.")}
            target="_blank" 
            rel="noopener noreferrer"
            className="philosophy-text-reveal btn-magnetic btn-sliding-bg px-8 py-4 rounded-2xl bg-brand-cyan text-brand-dark-deep text-sm font-bold uppercase tracking-wider flex items-center gap-2 mt-12 shadow-xl shadow-brand-cyan/15"
          >
            Fazer Orçamento Higienização Premium
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* E. PROTOCOL / PROCESSO ("Arquivo Fixo de Empilhamento - Sticky Stacking") */}
      <section id="processo" ref={protocolRef} className="py-24 px-6 md:px-16 max-w-5xl mx-auto relative z-20">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-bold text-brand-cyan uppercase tracking-widest">Protocolo de Saúde</span>
          <h2 className="font-heading font-black text-3xl md:text-5xl mt-2 text-white tracking-tight uppercase">
            Como realizamos a desinfecção
          </h2>
          <p className="text-brand-gray-text text-base md:text-lg mt-4 max-w-xl mx-auto">
            Três fases operacionais sequenciais rígidas para garantir a remoção profunda de patógenos invisíveis.
          </p>
        </div>

        {/* Container dos Stacking Cards */}
        <div className="relative space-y-16">
          
          {/* Card 1 */}
          <div className="protocol-card sticky top-32 bg-brand-dark-card border border-brand-dark-border/80 rounded-5xl p-8 md:p-12 shadow-2xl flex flex-col md:flex-row items-center gap-8 md:gap-12 min-h-[400px]">
            {/* Animação SVG 1 */}
            <div className="w-full md:w-1/3 flex items-center justify-center">
              <div className="relative w-40 h-40 flex items-center justify-center">
                <svg className="w-full h-full text-brand-cyan/10 animate-[spin_20s_linear_infinite]" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2" strokeDasharray="8 4" fill="none" />
                  <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="1" fill="none" />
                </svg>
                <div className="absolute text-brand-cyan font-mono text-3xl font-bold">01</div>
              </div>
            </div>
            
            {/* Texto */}
            <div className="w-full md:w-2/3 text-left">
              <span className="text-[10px] font-bold text-brand-cyan tracking-wider bg-brand-cyan/10 px-3 py-1 rounded-full uppercase">
                Fase 01 — Aspiração Molecular Sólida
              </span>
              <h3 className="font-heading font-black text-2xl md:text-3xl text-white mt-4 uppercase">
                Remoção Mecânica de Partículas
              </h3>
              <p className="text-brand-gray-text text-base mt-4 leading-relaxed">
                Antes de aplicar qualquer líquido, realizamos uma varredura mecânica profunda. Com equipamentos de alta potência, removemos até 99.7% das sujidades sólidas, pó, pelos de animais e ácaros soltos que ficam impregnados nas camadas superficiais e intermediárias dos tecidos.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="protocol-card sticky top-32 bg-brand-dark-card border border-brand-dark-border/80 rounded-5xl p-8 md:p-12 shadow-2xl flex flex-col md:flex-row items-center gap-8 md:gap-12 min-h-[400px]">
            {/* Animação SVG 2 */}
            <div className="w-full md:w-1/3 flex items-center justify-center">
              <div className="relative w-40 h-40 bg-brand-dark-deep border border-brand-dark-border/50 rounded-2xl overflow-hidden">
                <div className="absolute left-0 w-full h-1 bg-brand-cyan shadow-lg shadow-brand-cyan/80 animate-[bounce_3s_infinite]" />
                <div className="w-full h-full opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:10px_10px]" />
                <div className="absolute inset-0 flex items-center justify-center text-brand-cyan font-mono text-3xl font-bold">02</div>
              </div>
            </div>
            
            {/* Texto */}
            <div className="w-full md:w-2/3 text-left">
              <span className="text-[10px] font-bold text-brand-cyan tracking-wider bg-brand-cyan/10 px-3 py-1 rounded-full uppercase">
                Fase 02 — Higienização Termo-Ativa a Vapor
              </span>
              <h3 className="font-heading font-black text-2xl md:text-3xl text-white mt-4 uppercase">
                Extração Química e Esterilização
              </h3>
              <p className="text-brand-gray-text text-base mt-4 leading-relaxed">
                Aplicamos tensoativos biológicos de pH regulado específicos para o seu tipo de fibra. Em seguida, a extração termo-ativa a quente dissolve manchas difíceis, quebra moléculas de gordura e elimina fungos e bactérias profundamente sem encharcar o estofado.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="protocol-card sticky top-32 bg-brand-dark-card border border-brand-dark-border/80 rounded-5xl p-8 md:p-12 shadow-2xl flex flex-col md:flex-row items-center gap-8 md:gap-12 min-h-[400px]">
            {/* Animação SVG 3 */}
            <div className="w-full md:w-1/3 flex items-center justify-center">
              <div className="relative w-40 h-40 flex items-center justify-center">
                <svg className="w-32 h-20 text-brand-cyan" viewBox="0 0 100 30">
                  <path 
                    d="M0,15 L30,15 L35,5 L40,25 L45,15 L50,15 L53,10 L56,20 L60,15 L100,15" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2.5" 
                    strokeDasharray="200" 
                    className="animate-[pulse_2s_infinite]"
                  />
                </svg>
                <div className="absolute text-brand-cyan font-mono text-3xl font-bold">03</div>
              </div>
            </div>
            
            {/* Texto */}
            <div className="w-full md:w-2/3 text-left">
              <span className="text-[10px] font-bold text-brand-cyan tracking-wider bg-brand-cyan/10 px-3 py-1 rounded-full uppercase">
                Fase 03 — Aceleração Térmica e Nanoproteção
              </span>
              <h3 className="font-heading font-black text-2xl md:text-3xl text-white mt-4 uppercase">
                Secagem Dinâmica e Barreira Hidrofóbica
              </h3>
              <p className="text-brand-gray-text text-base mt-4 leading-relaxed">
                Utilizamos turbinas de secagem termo-mecânica para acelerar o processo, permitindo o uso em poucas horas. Opcionalmente, aplicamos nossa nanoproteção (impermeabilização) que repele líquidos e evita novas sujeiras de penetrarem nas fibras.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* F. PLANOS DE SERVIÇOS / ORÇAMENTOS */}
      <section id="servicos" className="py-24 px-6 md:px-16 bg-brand-dark-card border-y border-brand-dark-border/40 relative z-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-brand-cyan uppercase tracking-widest">Planos de Higienização</span>
            <h2 className="font-heading font-black text-3xl md:text-5xl mt-2 text-white tracking-tight uppercase">
              Escolha a sua solução
            </h2>
            <p className="text-brand-gray-text text-base md:text-lg mt-4 max-w-xl mx-auto">
              Modelos de atendimento pensados para renovar o conforto de sua casa com facilidade e ótimo preço.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1: Essencial */}
            <div className="glass-panel p-8 rounded-4xl border border-brand-dark-border/60 text-left flex flex-col justify-between hover:border-brand-cyan/10 transition-colors">
              <div>
                <span className="text-[10px] font-bold text-brand-gray-text tracking-widest uppercase bg-white/5 px-2.5 py-1 rounded-full">
                  Individual
                </span>
                <h3 className="font-heading font-bold text-2xl text-white mt-4">Estofado Essencial</h3>
                <p className="text-brand-gray-text text-sm mt-3 leading-relaxed">
                  Ideal para higienização pontual de um único item residencial, como um colchão de casal ou um sofá padrão de 2/3 lugares.
                </p>
                
                <ul className="mt-6 space-y-3">
                  <li className="flex items-center gap-2 text-xs text-brand-gray-light">
                    <CheckCircle2 className="w-4 h-4 text-brand-cyan" />
                    Extração termo-ativa local
                  </li>
                  <li className="flex items-center gap-2 text-xs text-brand-gray-light">
                    <CheckCircle2 className="w-4 h-4 text-brand-cyan" />
                    Produtos biodegradáveis ANVISA
                  </li>
                  <li className="flex items-center gap-2 text-xs text-brand-gray-light">
                    <CheckCircle2 className="w-4 h-4 text-brand-cyan" />
                    Eliminação completa de odores
                  </li>
                </ul>
              </div>

              <a 
                href={getWhatsAppLink("Olá Ralfe! Gostaria de um orçamento para o plano Essencial (higienização de um item individual).")}
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-magnetic w-full py-3.5 rounded-xl border border-brand-dark-border text-center text-xs font-bold uppercase tracking-wider text-white mt-8 hover:bg-white/5 transition-colors block"
              >
                Solicitar Orçamento
              </a>
            </div>

            {/* Card 2: Residencial Completo (Destaque) */}
            <div className="glass-panel p-8 rounded-4xl border-2 border-brand-cyan text-left flex flex-col justify-between glow-cyan relative">
              <span className="absolute -top-3.5 left-8 bg-brand-cyan text-brand-dark-deep text-[9px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full">
                Recomendado
              </span>
              
              <div>
                <span className="text-[10px] font-bold text-brand-cyan-light tracking-widest uppercase bg-brand-cyan/10 px-2.5 py-1 rounded-full">
                  Foco em Família
                </span>
                <h3 className="font-heading font-bold text-2xl text-white mt-4">Residencial Premium</h3>
                <p className="text-brand-gray-text text-sm mt-3 leading-relaxed">
                  Pacote completo para higienizar os estofados principais da sua residência: Sofá Retrátil + Colchão de Casal com barreira antialérgica.
                </p>
                
                <ul className="mt-6 space-y-3">
                  <li className="flex items-center gap-2 text-xs text-brand-gray-light">
                    <CheckCircle2 className="w-4 h-4 text-brand-cyan" />
                    Higienização profunda (sofá + colchão)
                  </li>
                  <li className="flex items-center gap-2 text-xs text-brand-gray-light">
                    <CheckCircle2 className="w-4 h-4 text-brand-cyan" />
                    Esterilização antialérgica inclusa
                  </li>
                  <li className="flex items-center gap-2 text-xs text-brand-gray-light">
                    <CheckCircle2 className="w-4 h-4 text-brand-cyan" />
                    Desconto especial no pacote
                  </li>
                </ul>
              </div>

              <a 
                href={getWhatsAppLink("Olá Ralfe! Tenho interesse no pacote Residencial Premium (higienização de sofá + colchão).")}
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-magnetic btn-sliding-bg w-full py-3.5 rounded-xl bg-brand-cyan text-brand-dark-deep text-center text-xs font-bold uppercase tracking-wider mt-8 block shadow-lg shadow-brand-cyan/20"
              >
                Solicitar Pacote
              </a>
            </div>

            {/* Card 3: Tapetes Especializados */}
            <div className="glass-panel p-8 rounded-4xl border border-brand-dark-border/60 text-left flex flex-col justify-between hover:border-brand-cyan/10 transition-colors">
              <div>
                <span className="text-[10px] font-bold text-brand-gray-text tracking-widest uppercase bg-white/5 px-2.5 py-1 rounded-full">
                  Lava-Tapetes
                </span>
                <h3 className="font-heading font-bold text-2xl text-white mt-4">Cuidado com Tapetes</h3>
                <p className="text-brand-gray-text text-sm mt-3 leading-relaxed">
                  Tratamento de fibras nobres em centro de higienização especializado. Ideal para tapetes persas, belgas ou sintéticos de grande porte.
                </p>
                
                <ul className="mt-6 space-y-3">
                  <li className="flex items-center gap-2 text-xs text-brand-gray-light">
                    <CheckCircle2 className="w-4 h-4 text-brand-cyan" />
                    Busca e Entrega Grátis no Castelo
                  </li>
                  <li className="flex items-center gap-2 text-xs text-brand-gray-light">
                    <CheckCircle2 className="w-4 h-4 text-brand-cyan" />
                    Lavagem completa (trama e base)
                  </li>
                  <li className="flex items-center gap-2 text-xs text-brand-gray-light">
                    <CheckCircle2 className="w-4 h-4 text-brand-cyan" />
                    Secagem controlada sem deformidades
                  </li>
                </ul>
              </div>

              <a 
                href={getWhatsAppLink("Olá Ralfe! Gostaria de um orçamento para lavagem de tapetes com busca e entrega no bairro Castelo.")}
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-magnetic w-full py-3.5 rounded-xl border border-brand-dark-border text-center text-xs font-bold uppercase tracking-wider text-white mt-8 hover:bg-white/5 transition-colors block"
              >
                Solicitar Lavagem
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* G. DEPOIMENTOS / AVALIAÇÕES (Google Maps 5.0) */}
      <section id="depoimentos" className="py-24 px-6 md:px-16 max-w-6xl mx-auto relative z-20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-16">
          <div className="text-left max-w-2xl">
            <span className="text-xs font-bold text-brand-cyan uppercase tracking-widest">Avaliações Reais</span>
            <h2 className="font-heading font-black text-3xl md:text-5xl mt-2 text-white tracking-tight uppercase">
              O que dizem os nossos clientes
            </h2>
            <p className="text-brand-gray-text text-base mt-4">
              Transparência é um valor central. Veja o feedback de quem já contratou nosso serviço no Google Maps.
            </p>
          </div>
          
          {/* Caixa de pontuação do Google Maps */}
          <div className="bg-brand-dark-card border border-brand-dark-border rounded-3xl p-6 flex flex-col items-center shadow-xl min-w-[200px]">
            <div className="text-brand-cyan font-bold text-5xl font-heading mb-2">5.0</div>
            <div className="flex gap-1 text-yellow-400 mb-2">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
            </div>
            <div className="text-xs text-brand-gray-text font-mono">68 avaliações no Maps</div>
            <span className="mt-4 px-3 py-1 bg-green-500/10 text-green-400 text-[9px] font-bold rounded-full uppercase tracking-wider">
              100% de Recomendação
            </span>
          </div>
        </div>

        {/* Depoimentos Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Depoimento 1: Juliana */}
          <div className="glass-panel p-8 rounded-4xl border border-brand-dark-border/60 flex flex-col justify-between">
            <div>
              <div className="flex gap-1 text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
              </div>
              <p className="text-brand-gray-light text-sm italic leading-relaxed">
                "Passando pra agradecer pela atenção, cuidado e capricho com os meus tapetes que enviei pra Ralls clean, pela primeira vez de experiência, estou muito satisfeita com a limpeza das minhas peças, livre de sujeira e pó. Excelente trabalho..."
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-brand-dark-border/40 text-left">
              <h4 className="text-white font-bold text-sm">Juliana Fidelis</h4>
              <p className="text-[10px] text-brand-cyan font-mono">Cliente Castelo, BH</p>
              <div className="bg-brand-dark-deep border border-brand-dark-border rounded-xl p-3 mt-3 text-[11px] text-brand-gray-text">
                <strong className="text-white">Resposta do proprietário:</strong> "Muitíssimo obrigado pelo feedback Juliana! É sempre bom ter um retorno positivo, isso nos faz querer entregar o melhor ainda mais." <span className="text-brand-cyan block mt-1">— Ralfe Galvino</span>
              </div>
            </div>
          </div>

          {/* Depoimento 2: Cristina */}
          <div className="glass-panel p-8 rounded-4xl border border-brand-dark-border/60 flex flex-col justify-between">
            <div>
              <div className="flex gap-1 text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
              </div>
              <p className="text-brand-gray-light text-sm italic leading-relaxed">
                "A experiência foi muito satisfatória. A empresa oferece um serviço de extrema qualidade. Solicitei um serviço e acabei contratando outros por ter sido muito bem executado. Minha nota é 10 e recomendo muito. Obrigada Ralfe e Marcelo. Vou chamá-los para a higienização dos colchões em breve 😉"
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-brand-dark-border/40 text-left">
              <h4 className="text-white font-bold text-sm">Cristina Braga Ferreira</h4>
              <p className="text-[10px] text-brand-cyan font-mono">Local Guide • 23 avaliações</p>
              <div className="bg-brand-dark-deep border border-brand-dark-border rounded-xl p-3 mt-3 text-[11px] text-brand-gray-text">
                <strong className="text-white">Resposta do proprietário:</strong> "Muitíssimo obrigado por compartilhar a sua experiência, ficamos extremamente felizes! Conte sempre conosco." <span className="text-brand-cyan block mt-1">— Ralfe Galvino</span>
              </div>
            </div>
          </div>

          {/* Depoimento 3: Diego */}
          <div className="glass-panel p-8 rounded-4xl border border-brand-dark-border/60 flex flex-col justify-between">
            <div>
              <div className="flex gap-1 text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
              </div>
              <p className="text-brand-gray-light text-sm italic leading-relaxed">
                "Serviço de extrema qualidade!!! Indico de olhos fechados. Lavo sempre o sofá, cadeiras e colchão, fica impecável. Equipe excelente e extremamente educada. Parabéns!"
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-brand-dark-border/40 text-left">
              <h4 className="text-white font-bold text-sm">Diego Filipe</h4>
              <p className="text-[10px] text-brand-cyan font-mono">9 avaliações no Maps</p>
              <div className="bg-brand-dark-deep border border-brand-dark-border rounded-xl p-3 mt-3 text-[11px] text-brand-gray-text">
                <strong className="text-white">Resposta do proprietário:</strong> "Seu feedback é fundamental para nós e confirma que nossa empresa oferece alta qualidade de forma consistente. Muito obrigado!" <span className="text-brand-cyan block mt-1">— Ralfe Galvino</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* H. FAQ / DÚVIDAS ACCORDION */}
      <section id="faq" className="py-24 px-6 md:px-16 bg-brand-dark-card border-t border-brand-dark-border/40 relative z-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-brand-cyan uppercase tracking-widest">Dúvidas Frequentes</span>
            <h2 className="font-heading font-black text-3xl md:text-5xl mt-2 text-white tracking-tight uppercase">
              Perguntas e Respostas
            </h2>
            <p className="text-brand-gray-text text-base mt-4">
              Tudo o que você precisa saber sobre o nosso processo de lavagem e impermeabilização.
            </p>
          </div>

          <div className="space-y-4">
            {faqData.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div 
                  key={index} 
                  className="bg-brand-dark-deep border border-brand-dark-border/60 rounded-2xl overflow-hidden transition-all duration-300"
                >
                  <button 
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full py-5 px-6 flex justify-between items-center text-left hover:bg-white/5 transition-colors"
                  >
                    <span className="font-heading font-bold text-base md:text-lg text-white">
                      {faq.question}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-brand-cyan transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {isOpen && (
                    <div className="px-6 pb-6 pt-2 text-brand-gray-text text-sm md:text-base leading-relaxed border-t border-brand-dark-border/30">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* I. FOOTER */}
      <footer className="bg-brand-dark-deep border-t border-brand-dark-border/80 rounded-t-[3rem] pt-20 pb-10 px-6 md:px-16 relative z-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Logo e Slogan */}
          <div className="md:col-span-2 text-left">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-6 h-6 text-brand-cyan" />
              <span className="font-heading font-extrabold text-xl md:text-2xl tracking-tighter text-white">
                RALLS <span className="text-brand-cyan">CLEAN</span>
              </span>
            </div>
            <p className="text-brand-gray-text text-sm max-w-sm leading-relaxed mb-6">
              Higienização de alta performance de sofás, tapetes e colchões. Compromisso absoluto com a saúde dos seus estofados e o conforto do seu lar.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-brand-cyan-light">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
              SISTEMA OPERACIONAL: OPERANTE
            </div>
          </div>

          {/* Links de Navegação */}
          <div className="text-left">
            <h4 className="text-white font-heading font-bold text-sm uppercase tracking-wider mb-6">Navegação</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-brand-gray-text hover:text-brand-cyan text-sm transition-colors">Voltar ao Topo</a></li>
              <li><a href="#servicos" className="text-brand-gray-text hover:text-brand-cyan text-sm transition-colors">Serviços</a></li>
              <li><a href="#diferenciais" className="text-brand-gray-text hover:text-brand-cyan text-sm transition-colors">Diferenciais</a></li>
              <li><a href="#processo" className="text-brand-gray-text hover:text-brand-cyan text-sm transition-colors">Nosso Método</a></li>
            </ul>
          </div>

          {/* Contato e Endereço */}
          <div className="text-left">
            <h4 className="text-white font-heading font-bold text-sm uppercase tracking-wider mb-6">Contato</h4>
            <p className="text-brand-gray-text text-sm flex items-center gap-2 mb-3">
              <Phone className="w-4 h-4 text-brand-cyan shrink-0" />
              (31) 97169-3329
            </p>
            <p className="text-brand-gray-text text-sm flex items-start gap-2 leading-relaxed">
              <MapPin className="w-4 h-4 text-brand-cyan shrink-0 mt-0.5" />
              Av. dos Engenheiros, 400<br />
              Castelo, Belo Horizonte - MG<br />
              CEP 30840-300
            </p>
          </div>

        </div>

        {/* Linha de Copyright */}
        <div className="max-w-6xl mx-auto pt-8 border-t border-brand-dark-border/40 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-brand-gray-text">
          <p>© 2026 Ralls Clean Higienização. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a href={getWhatsAppLink("Olá Ralfe! Gostaria de tirar uma dúvida sobre a higienização.")} className="hover:text-brand-cyan transition-colors">Políticas de Privacidade</a>
            <a href="https://www.google.com/maps/place/Ralls+Clean+Higieniza%C3%A7%C3%A3o+de+Estofados+e+Tapetes/@-19.8918087,-43.9968857,17z" target="_blank" rel="noopener noreferrer" className="hover:text-brand-cyan transition-colors">Google Maps</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
