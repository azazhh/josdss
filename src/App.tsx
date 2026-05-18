import { useState, useEffect, type FormEvent, type ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  MessageCircle, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  Gem, 
  ArrowRight, 
  Instagram, 
  Menu, 
  X, 
  Star,
  ChevronRight,
  ArrowRightCircle
} from 'lucide-react';

// @ts-ignore - Images are generated at runtime
import HeroImg from './assets/images/luxury_living_room_clean_1779114815522.png';
// @ts-ignore
import DetailImg from './assets/images/cleaning_service_detail_1779114833324.png';
// @ts-ignore
import BeforeImg from './assets/images/construction_messy_site_1779114851873.png';

const WHATSAPP_LINK = "https://wa.me/5516993644115";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audio] = useState(new Audio('https://cdn.pixabay.com/download/audio/2022/11/22/audio_fe24106584.mp3?filename=piano-moment-126245.mp3'));

  useEffect(() => {
    audio.loop = true;
    audio.volume = 0;
    
    const handleVisibilityChange = () => {
      if (document.hidden) {
        audio.pause();
      } else if (isPlaying) {
        audio.play().catch(() => setIsPlaying(false));
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      audio.pause();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [audio, isPlaying]);

  const toggleAudio = () => {
    if (isPlaying) {
      // Fade out
      let vol = audio.volume;
      const fadeOut = setInterval(() => {
        if (vol > 0.01) {
          vol -= 0.01;
          audio.volume = vol;
        } else {
          clearInterval(fadeOut);
          audio.pause();
          setIsPlaying(false);
        }
      }, 50);
    } else {
      setIsPlaying(true);
      audio.play().catch(e => {
        console.log("Autoplay blocked", e);
        setIsPlaying(false);
      });
      // Fade in to 8%
      let vol = 0;
      audio.volume = 0;
      const fadeIn = setInterval(() => {
        if (vol < 0.08) {
          vol += 0.002;
          audio.volume = Math.min(vol, 0.08);
        } else {
          clearInterval(fadeIn);
        }
      }, 50);
    }
  };

  // Lead Form State
  const [formData, setFormData] = useState({
    name: '',
    city: '',
    type: 'Apartamento',
    size: '',
    project: 'Pós-Construção'
  });

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    const message = `Olá Brilho Final! Gostaria de um orçamento pós-obra. 
    
*Dados do Imóvel:*
- *Nome:* ${formData.name}
- *Cidade:* ${formData.city}
- *Tipo:* ${formData.type}
- *Área:* ${formData.size}m²
- *Estado da Obra:* ${formData.project}`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`${WHATSAPP_LINK}?text=${encodedMessage}`, '_blank');
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-sans selection:bg-secondary-gold/30 scroll-smooth">
      {/* --- NAVBAR --- */}
      <nav id="navbar" className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass-morphism py-3 shadow-lg' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Sparkles className="text-secondary-gold w-8 h-8" />
            <span className={`text-2xl font-serif font-bold tracking-tight ${scrolled ? 'text-primary-navy' : 'text-white'}`}>
              Brilho <span className="text-secondary-gold italic">Final</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <button 
              onClick={toggleAudio}
              className={`flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full border transition-all ${
                isPlaying 
                ? 'border-secondary-gold text-secondary-gold bg-secondary-gold/10' 
                : (scrolled ? 'border-primary-navy/20 text-primary-navy' : 'border-white/20 text-white')
              }`}
            >
              <div className="flex gap-[2px] items-end h-3 w-4">
                {[0.4, 0.8, 0.6].map((h, i) => (
                  <motion.div 
                    key={i}
                    animate={isPlaying ? { height: ['20%', '100%', '20%'] } : { height: '20%' }}
                    transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
                    className={`w-1 rounded-full ${isPlaying ? 'bg-secondary-gold' : (scrolled ? 'bg-primary-navy' : 'bg-white')}`}
                    style={{ height: `${h * 100}%` }}
                  />
                ))}
              </div>
              Som Ambiente: {isPlaying ? 'ON' : 'OFF'}
            </button>
            {['Início', 'Benefícios', 'Antes & Depois', 'Como Funciona', 'Depoimentos'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`} 
                className={`text-sm font-medium hover:text-secondary-gold transition-colors ${scrolled ? 'text-primary-navy' : 'text-white'}`}
              >
                {item}
              </a>
            ))}
            <a 
              href={WHATSAPP_LINK}
              className="px-6 py-2.5 gold-gradient text-white font-bold rounded-full text-sm shadow-lg hover:scale-105 transition-transform"
            >
              Orçamento Grátis
            </a>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="text-primary-navy" /> : <Menu className={scrolled ? 'text-primary-navy' : 'text-white'} />}
          </button>
        </div>
      </nav>

      {/* --- MOBILE MENU --- */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              <button 
                onClick={toggleAudio}
                className="flex items-center justify-between w-full p-4 rounded-2xl bg-soft-white border border-gray-100"
              >
                <span className="font-bold text-primary-navy">Som Ambiente</span>
                <div className={`px-4 py-1 rounded-full text-xs font-bold ${isPlaying ? 'bg-secondary-gold text-white' : 'bg-gray-200 text-gray-500'}`}>
                  {isPlaying ? 'ATIVADO' : 'DESATIVADO'}
                </div>
              </button>
              {['Início', 'Benefícios', 'Antes & Depois', 'Como Funciona', 'Depoimentos'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`} 
                  className="text-2xl font-serif text-primary-navy border-b border-gray-100 pb-4"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <a 
                href={WHATSAPP_LINK}
                className="mt-4 w-full py-4 gold-gradient text-white text-center font-bold rounded-xl text-lg shadow-xl"
              >
                Solicitar Orçamento no WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- HERO SECTION --- */}
      <section id="inicio" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={HeroImg} 
            alt="Luxury Clean Environment" 
            className="w-full h-full object-cover brightness-[0.4]"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-primary-navy/80 via-transparent to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-morphism text-secondary-gold font-medium text-xs mb-6 uppercase tracking-widest">
              <Star className="w-4 h-4 fill-secondary-gold" /> Especialistas em Brilho Pós-Obra
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif text-white mb-6 leading-[1.1]">
              Sua obra terminou? <br />
              <span className="text-secondary-gold italic">Deixamos tudo pronto para usar.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-xl leading-relaxed font-light">
              Especialistas em limpeza pós-obra para casas, apartamentos e empresas. Elimine a poeira pesada e receba as chaves de um ambiente impecável.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 px-2 sm:px-0">
              <a 
                href={WHATSAPP_LINK}
                className="inline-flex items-center justify-center gap-2 px-6 md:px-8 py-4 md:py-5 green-gradient text-white font-bold rounded-2xl text-base md:text-lg shadow-2xl hover:shadow-whatsapp-green/20 hover:-translate-y-1 transition-all"
              >
                Solicitar Orçamento <ArrowRight className="w-5 h-5" />
              </a>
              <a 
                href="#lead-form"
                className="inline-flex items-center justify-center gap-2 px-6 md:px-8 py-4 md:py-5 bg-accent-blue text-white font-bold rounded-2xl text-base md:text-lg hover:bg-primary-navy transition-all border border-white/10 shadow-lg shadow-black/20"
              >
                Preencher Formulário
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10">
              <img src={DetailImg} alt="Luxury detail" className="w-full h-auto" />
            </div>
            <div className="absolute -bottom-6 -left-6 z-20 glass-morphism p-6 rounded-2xl shadow-xl max-w-[200px]">
              <div className="text-secondary-gold font-bold text-3xl mb-1">100%</div>
              <div className="text-primary-navy text-sm font-medium">Garantia de satisfação no acabamento final.</div>
            </div>
            <div className="absolute -top-6 -right-6 z-0 w-64 h-64 bg-secondary-gold/20 blur-3xl rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* --- BENEFITS SECTION --- */}
      <section id="benefícios" className="py-24 bg-soft-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-primary-navy mb-4">Transformação & Excelência</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Cuidamos de cada detalhe para que você possa apenas abrir a porta e desfrutar do seu novo espaço.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Sparkles, title: "Limpeza Profissional", desc: "Remoção técnica de poeira fina, manchas de gesso e resto de obra." },
              { icon: Clock, title: "Atendimento Rápido", desc: "Sua cotação respondida em minutos e equipe pronta para agendar." },
              { icon: Gem, title: "Produtos Especializados", desc: "Usamos as melhores químicas para não danificar seus revestimentos premium." },
              { icon: ShieldCheck, title: "Ambiente Higienizado", desc: "Entrega do local livre de resíduos nocivos e pronto para habitação." },
            ].map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-soft-white rounded-2xl flex items-center justify-center mb-6 text-secondary-gold group-hover:bg-secondary-gold group-hover:text-white transition-colors duration-300">
                  <benefit.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-primary-navy mb-3">{benefit.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- BEFORE & AFTER SECTION --- */}
      <section id="antes-depois" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif text-primary-navy mb-6">O Poder da <span className="text-secondary-gold italic">Brilho Final</span></h2>
              <p className="text-xl text-gray-500 mb-8 leading-relaxed">
                A diferença entre uma obra terminada e um lar pronto. Não é apenas limpeza, é o acabamento que sua obra merece.
              </p>
              <ul className="space-y-4 mb-10">
                {[
                  "Remoção de respingos de tinta e gesso",
                  "Polimento de metais e vidros",
                  "Aspiração industrial de poeira fina",
                  "Limpeza técnica de armários e gavetas"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-primary-navy font-medium">
                    <CheckCircle2 className="text-secondary-gold w-5 h-5 flex-shrink-0" /> {item}
                  </li>
                ))}
              </ul>

            </div>

            <div className="relative">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img src={HeroImg} alt="Brilho Final Resultado" className="w-full h-full object-cover" />
                <div className="absolute top-6 right-6 gold-gradient text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">ENTREGA FINALIZADA</div>
              </div>
              <div className="absolute -z-10 -bottom-8 -right-8 w-40 h-40 bg-secondary-gold/10 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* --- HOW IT WORKS --- */}
      <section id="como-funciona" className="py-24 bg-primary-navy text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary-gold/5 blur-[120px]" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif mb-4">Experiência Sem Estresse</h2>
            <p className="text-gray-400 max-w-xl mx-auto">Do primeiro contato à entrega das chaves, um processo desenhado para sua comodidade.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-12 relative">
            <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            
            {[
              { step: "01", title: "Envie Fotos", desc: "Mande fotos ou vídeos do local pelo WhatsApp para análise rápida." },
              { step: "02", title: "Orçamento Rápido", desc: "Receba uma proposta personalizada em menos de 15 minutos." },
              { step: "03", title: "Agende a Limpeza", desc: "Escolha a melhor data. Nossa equipe chega pontualmente." },
              { step: "04", title: "Ambiente Impecável", desc: "Vistoria presencial e entrega de um local brilhando." },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="text-center relative"
              >
                <div className="w-16 h-16 bg-accent-blue border border-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-secondary-gold font-serif text-2xl font-bold">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- TESTIMONIALS --- */}
      <section id="depoimentos" className="py-24 bg-soft-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif text-primary-navy mb-4">Quem Confia</h2>
              <p className="text-gray-500">O que nossos clientes dizem após a transformação visual.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                text: "Profissionalismo de alto nível. O apartamento estava impossível por causa da obra de gesso e pintura, e eles entregaram um brilho que eu não esperava.",
                author: "Ricardo Mendes",
                role: "Proprietário de Imóvel"
              },
              { 
                text: "O atendimento pelo WhatsApp foi muito rápido. Em 10 minutos tinha o orçamento. A equipe foi super educada e cuidadosa com meu piso novo.",
                author: "Juliana Costa",
                role: "Arquiteta"
              },
              { 
                text: "Já contratei várias empresas, mas o ‘Brilho Final’ é outro patamar. Realmente se nota o cuidado nos detalhes mais difíceis.",
                author: "Marcelo Alves",
                role: "Escritório Jurídico"
              }
            ].map((t, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-lg transition-all">
                <p className="text-gray-600 italic mb-8 leading-relaxed">"{t.text}"</p>
                <div>
                  <div className="font-bold text-primary-navy">{t.author}</div>
                  <div className="text-secondary-gold text-xs font-medium uppercase tracking-widest">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FINAL CTA & LEAD FORM --- */}
      <section id="lead-form" className="py-16 md:py-24 px-4 md:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-16 items-start">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="navy-gradient rounded-[2rem] md:rounded-[3rem] p-8 md:p-16 text-white relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-secondary-gold/10 blur-3xl -mr-20 -mt-20" />
              <div className="relative z-10">
                <span className="text-secondary-gold font-bold uppercase tracking-widest text-xs mb-4 block">Orçamento Rápido</span>
                <h2 className="text-3xl md:text-5xl font-serif mb-6 md:mb-8 leading-tight">Pronto para ver o brilho final do seu imóvel?</h2>
                
                <div className="space-y-6 mb-8 md:mb-10">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                      <Clock className="text-secondary-gold w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold">Tempo Recorde</h4>
                      <p className="text-gray-400 text-sm">Respondemos seu orçamento em até 15 minutos úteis.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                      <Gem className="text-secondary-gold w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold">Padrão Premium</h4>
                      <p className="text-gray-400 text-sm">Equipe treinada para superfícies de alto padrão e luxo.</p>
                    </div>
                  </div>
                </div>

                <div className="p-5 md:p-6 bg-white/5 border border-white/10 rounded-2xl">
                  <p className="text-sm italic text-gray-300">"Preencha ao lado para que possamos chegar com a proposta exata para o seu caso."</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-soft-white p-6 md:p-12 rounded-[2rem] md:rounded-[2.5rem] shadow-xl border border-gray-100"
            >
              <form onSubmit={handleFormSubmit} className="grid grid-cols-1 gap-5 md:gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-primary-navy ml-1">Nome Completo</label>
                    <input 
                      required
                      type="text" 
                      name="name"
                      placeholder="Nome"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-5 py-3.5 md:py-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-secondary-gold outline-none transition-all placeholder:text-gray-400"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-primary-navy ml-1">Cidade</label>
                    <input 
                      required
                      type="text" 
                      name="city"
                      placeholder="Ex: São Paulo"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full px-5 py-3.5 md:py-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-secondary-gold outline-none transition-all placeholder:text-gray-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-primary-navy ml-1">Tipo de Imóvel</label>
                    <select 
                      name="type"
                      value={formData.type}
                      onChange={handleInputChange}
                      className="w-full px-5 py-3.5 md:py-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-secondary-gold outline-none transition-all"
                    >
                      <option>Apartamento</option>
                      <option>Casa</option>
                      <option>Escritório</option>
                      <option>Comercial</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-primary-navy ml-1">Área (m²)</label>
                    <input 
                      required
                      type="number" 
                      name="size"
                      placeholder="Ex: 100"
                      value={formData.size}
                      onChange={handleInputChange}
                      className="w-full px-5 py-3.5 md:py-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-secondary-gold outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-primary-navy ml-1">Tipo de Obra</label>
                  <select 
                    name="project"
                    value={formData.project}
                    onChange={handleInputChange}
                    className="w-full px-5 py-3.5 md:py-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-secondary-gold outline-none transition-all"
                  >
                    <option>Pós-Construção</option>
                    <option>Reforma</option>
                    <option>Pré-Mudança</option>
                  </select>
                </div>

                <button 
                  type="submit" 
                  className="w-full py-4 md:py-5 green-gradient text-white font-bold rounded-2xl text-base md:text-lg shadow-xl hover:shadow-whatsapp-green/20 hover:-translate-y-1 transition-all flex items-center justify-center gap-3"
                >
                  <MessageCircle className="w-6 h-6" /> Obter Orçamento
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-white pt-20 pb-10 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="text-secondary-gold w-10 h-10" />
              <span className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-primary-navy">
                Brilho <span className="text-secondary-gold italic">Final</span>
              </span>
            </div>
            <p className="text-gray-500 max-w-xl mb-8 leading-relaxed">
              Referência em limpeza técnica pós-obra. Transformamos resíduos de construção em ambientes de luxo prontos para viver e trabalhar. Atendimento especializado em São Paulo e Região.
            </p>
            <div className="flex gap-6">
              <a href="#" className="w-12 h-12 border border-gray-200 rounded-full flex items-center justify-center text-primary-navy hover:bg-primary-navy hover:text-white transition-all shadow-sm">
                <Instagram className="w-6 h-6" />
              </a>
              <a href={WHATSAPP_LINK} className="w-12 h-12 border border-gray-200 rounded-full flex items-center justify-center text-primary-navy hover:bg-primary-navy hover:text-white transition-all shadow-sm">
                <MessageCircle className="w-6 h-6" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16 pt-12 border-t border-gray-50">
            <div className="text-center md:text-left">
              <h4 className="font-bold text-primary-navy mb-6 uppercase tracking-widest text-xs">Navegação</h4>
              <ul className="flex flex-wrap justify-center md:justify-start gap-6 text-gray-500 text-sm">
                <li><a href="#inicio" className="hover:text-secondary-gold">Início</a></li>
                <li><a href="#benefícios" className="hover:text-secondary-gold">Benefícios</a></li>
                <li><a href="#antes-depois" className="hover:text-secondary-gold">Resultados</a></li>
                <li><a href="#como-funciona" className="hover:text-secondary-gold">Como Funciona</a></li>
              </ul>
            </div>

            <div className="text-center md:text-right">
              <h4 className="font-bold text-primary-navy mb-6 uppercase tracking-widest text-xs">Horário de Atendimento</h4>
              <ul className="space-y-2 text-gray-500 text-sm">
                <li>Segunda a Sexta: 08:00 - 18:00</li>
                <li>Sábados: 08:00 - 14:00</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-100 flex flex-col items-center gap-4 text-gray-400 text-xs">
            <p className="text-center">© {new Date().getFullYear()} Brilho Final - Limpeza Pós-Obra. Todos os direitos reservados.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary-navy text-primary-navy/50">Privacidade</a>
              <a href="#" className="hover:text-primary-navy text-primary-navy/50">Termos de Uso</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
