import SEO from '../components/SEO';
import { trackLead } from '../services/analytics';
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  CheckCircle2, 
  Shield, 
  ArrowRight,
  Check,
  AlertCircle,
  X,
  Send,
  Loader2,
  ChevronLeft,
  ChevronRight,
  Gift,
  CheckSquare,
  UserCheck,
  Sliders,
  Layers,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import Footer from '../components/Footer';
import PhoneInput from '../components/PhoneInput';
import { sendDemoEmail } from '../services/emailService';
import './Admissao55.css';


const OTHER_PRODUCTS = [
  {
    id: 'beneficios',
    badge: 'Benefícios',
    title: 'Gestão de Benefícios',
    description: 'Elegibilidade, inclusões e movimentações integradas a operadoras e à folha.',
    icon: Gift,
    iconColor: '#10b981',
    bgColor: 'rgba(16, 185, 129, 0.12)',
    features: ['Operadoras & Folha', 'Elegibilidade'],
    link: '/gestao-beneficios'
  },
  {
    id: 'tarefas',
    badge: 'Workflow & DP',
    title: 'Gestão de Tarefas',
    description: 'Rotinas operacionais de RH e DP organizadas com prazos e responsáveis.',
    icon: CheckSquare,
    iconColor: '#3b82f6',
    bgColor: 'rgba(59, 130, 246, 0.12)',
    features: ['Prazos & Etapas', 'Sem gargalos'],
    link: '/gestao-tarefas'
  },
  {
    id: 'portal',
    badge: 'Autosserviço',
    title: 'Portal do Colaborador',
    description: 'Acesso seguro a holerites, informes e solicitações direto pelo celular ou web.',
    icon: UserCheck,
    iconColor: '#8b5cf6',
    bgColor: 'rgba(139, 92, 246, 0.12)',
    features: ['Holerites digitais', 'Autosserviço 24/7'],
    link: '/portal-rh'
  },
  {
    id: 'bpms',
    badge: 'Processos',
    title: 'BPMS para RH',
    description: 'Modelagem visual de fluxos internos e aprovações multinível sob medida.',
    icon: Sliders,
    iconColor: '#f59e0b',
    bgColor: 'rgba(245, 158, 11, 0.12)',
    features: ['Workflows flexíveis', 'Aprovações'],
    link: '/bpms'
  },
  {
    id: 'integracoes',
    badge: 'Conectores',
    title: 'Integrações & ERPs',
    description: 'Conecte o Dirhect a TOTVS RM, SAP HCM, Gupy, LG e operadoras via APIs.',
    icon: Layers,
    iconColor: '#06b6d4',
    bgColor: 'rgba(6, 182, 212, 0.12)',
    features: ['TOTVS & SAP', 'APIs seguras'],
    link: '/integracoes'
  },
  {
    id: 'formulario',
    badge: 'Formulários',
    title: 'Formulários Customizados',
    description: 'Crie pesquisas de clima e coletas estruturadas de dados com links e QR Code.',
    icon: FileText,
    iconColor: '#ec4899',
    bgColor: 'rgba(236, 72, 153, 0.12)',
    features: ['Link & QR Code', 'Validações'],
    link: '/formulario'
  }
];

const REPEAT_SETS = 5;
const BASE_SET_INDEX = 2; // Conjunto central
const BASE_OFFSET = BASE_SET_INDEX * OTHER_PRODUCTS.length; // 12
const CAROUSEL_ITEMS = Array.from({ length: REPEAT_SETS }).flatMap(() => OTHER_PRODUCTS);

const PV26_BRANDS = [
  { cls: 'fm', name: 'Forvis Mazars', logo: '/images/logos/clientes/forvis-mazars.svg' },
  { cls: 'amb', name: 'Ambipar', logo: '/images/logos/clientes/ambipar.png' },
  { cls: 'ebco', name: 'Ebco System', logo: '/images/logos/clientes/ebco.png' },
  { cls: 'bk', name: 'Burger King', logo: '/images/logos/clientes/burger-king.svg' },
  { cls: 'novita', name: 'Novitá Restaurantes', logo: '/images/logos/clientes/novita.png' },
  { cls: 'verde', name: 'Verdemais', main: 'Verdemais' },
  { cls: 'techscan', name: 'Techscan', logo: '/images/logos/clientes/techscan.png' },
  { cls: 'bwg', name: 'BWG', logo: '/images/logos/clientes/bwg.png' },
  { cls: 'eldorado', name: 'Eldorado Papel e Celulose', logo: '/images/logos/clientes/eldorado.svg' }
];

const PV26_MODULES = [
  { number: '01 · CELULAR', title: 'Tudo pelo celular', text: 'O novo colaborador recebe um link e envia dados e documentos de onde estiver, sem papel e sem WhatsApp.', cta: 'Como o colaborador envia' },
  { number: '02 · PAINEL', title: 'Tudo em um só painel', text: 'O RH acompanha cada admissão e sabe exatamente o que já chegou e o que ainda falta, sem cobrar ninguém por mensagem.', cta: 'Ver o painel do RH' },
  { number: '03 · SEM MENSALIDADE', title: 'R$ 55 por admissão', text: 'Você paga só pelas admissões que fizer, sem precisar contratar uma plataforma completa de RH.', cta: 'Começar por R$ 55' }
];

const FAQ_ITEMS = [
  {
    q: 'Preciso pagar mensalidade?',
    a: 'Não. No plano avulso você paga R$ 55 por admissão realizada, sem mensalidade fixa.'
  },
  {
    q: 'Preciso contratar uma plataforma completa de RH?',
    a: 'Não. Você usa apenas a Admissão Digital: o colaborador envia dados e documentos online e o RH acompanha tudo em um único lugar.'
  },
  {
    q: 'Funciona integrado ao meu ERP ou sistema de folha?',
    a: 'Sim. Conectamos a admissão a sistemas como TOTVS, SAP, LG e Gupy em planos sob medida. Fale com a equipe Dirhect para montar o seu.'
  },
  {
    q: 'Como eu começo?',
    a: 'Preencha o formulário desta página. Nossa equipe comercial entra em contato nas próximas horas para liberar o seu acesso.'
  },
  {
    q: 'Os dados dos colaboradores ficam seguros?',
    a: 'Sim. Os dados enviados são tratados de acordo com a LGPD.'
  }
];

const Admissao55 = () => {
  const [showModal, setShowModal] = useState(false);
  const [stickyVisible, setStickyVisible] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  
  const [formData, setFormData] = useState({
    nomeContato: '',
    email: '',
    telefone: '',
    nomeEmpresa: '',
    cnpj: '',
    numeroFuncionarios: '1-10 funcionários',
    mensagem: 'Tenho interesse na contratação da Admissão Digital avulsa por R$ 55 por admissão.'
  });

  const offerSectionRef = useRef(null);
  const finalCtaRef = useRef(null);
  const trackRef = useRef(null);
  const isSubmittingRef = useRef(false);
  const leadTrackedRef = useRef(false);

  // Carousel Infinite Loop & Autoplay State
  const [currentIndex, setCurrentIndex] = useState(BASE_OFFSET);
  const [isAnimating, setIsAnimating] = useState(true);
  const [isCarouselHovered, setIsCarouselHovered] = useState(false);

  // Active product index (0 a 5) para indicadores e acessibilidade
  const activeProductIndex = ((currentIndex % OTHER_PRODUCTS.length) + OTHER_PRODUCTS.length) % OTHER_PRODUCTS.length;

  // A rota fica dentro do MainLayout, que sempre renderiza o Header do site.
  // Nesta landing ele é escondido (ver .lp-hide-site-header no CSS) para valer só o header enxuto.
  useEffect(() => {
    document.body.classList.add('lp-hide-site-header');
    return () => document.body.classList.remove('lp-hide-site-header');
  }, []);

  // Autoplay: avança continuamente a cada 3.5 segundos (pausa ao interagir)
  useEffect(() => {
    if (isCarouselHovered) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => prev + 1);
    }, 3500);
    return () => clearInterval(interval);
  }, [isCarouselHovered]);

  // Pausa o autoplay se a aba do navegador ficar inativa
  useEffect(() => {
    const handleVisibility = () => {
      setIsCarouselHovered(document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  // Normalização invisível para carrossel infinito contínuo sem retorno brusco
  const handleTransitionEnd = (e) => {
    if (e.target !== trackRef.current || e.propertyName !== 'transform') return;

    const minThreshold = OTHER_PRODUCTS.length * 2; // 12
    const maxThreshold = OTHER_PRODUCTS.length * 3; // 18

    if (currentIndex >= maxThreshold || currentIndex < minThreshold) {
      const normalized = BASE_OFFSET + (((currentIndex % OTHER_PRODUCTS.length) + OTHER_PRODUCTS.length) % OTHER_PRODUCTS.length);
      setIsAnimating(false);
      setCurrentIndex(normalized);
    }
  };

  // Reabilita transições suaves logo após o reposicionamento imperceptível
  useEffect(() => {
    if (!isAnimating) {
      const timer = setTimeout(() => {
        setIsAnimating(true);
      }, 40);
      return () => clearTimeout(timer);
    }
  }, [isAnimating]);

  const handlePrevProduct = () => {
    if (!isAnimating) return;
    setCurrentIndex((prev) => prev - 1);
  };

  const handleNextProduct = () => {
    if (!isAnimating) return;
    setCurrentIndex((prev) => prev + 1);
  };

  const handleDotClick = (targetIndex) => {
    if (!isAnimating) return;
    let diff = targetIndex - activeProductIndex;
    if (diff > OTHER_PRODUCTS.length / 2) {
      diff -= OTHER_PRODUCTS.length;
    } else if (diff < -OTHER_PRODUCTS.length / 2) {
      diff += OTHER_PRODUCTS.length;
    }
    setCurrentIndex((prev) => prev + diff);
  };

  // Fontes das dobras copiadas da prévia 2026 (Manrope + DM Sans)
  useEffect(() => {
    const id = 'pv26-fonts';
    if (document.getElementById(id)) return;
    const link = document.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Manrope:wght@700;800&family=DM+Sans:wght@400;500;700;800;900&display=swap';
    document.head.appendChild(link);
  }, []);

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Sticky CTA visibility handler (show after hero, hide at final CTA)
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      
      // Mostrar após scrollar a primeira dobra (aproximadamente 600px ou altura da viewport)
      const showSticky = scrollPosition > windowHeight - 150;
      
      // Esconder se o usuário estiver próximo do CTA Final
      let nearFinalCta = false;
      if (finalCtaRef.current) {
        const finalCtaTop = finalCtaRef.current.getBoundingClientRect().top + window.scrollY;
        nearFinalCta = scrollPosition + windowHeight > finalCtaTop + 50;
      }

      setStickyVisible(showSticky && !nearFinalCta);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  const openFormModal = () => {
    setShowModal(true);
    setFormSubmitted(false);
    setSubmitError('');
    isSubmittingRef.current = false;
    leadTrackedRef.current = false;
  };

  const closeFormModal = () => {
    setShowModal(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePhoneChange = (eOrValue) => {
    const val = (eOrValue && typeof eOrValue === 'object' && 'target' in eOrValue)
      ? (eOrValue.target?.value ?? '')
      : (typeof eOrValue === 'string' ? eOrValue : String(eOrValue || ''));
    setFormData(prev => ({
      ...prev,
      telefone: val
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Previne envios concorrentes ou cliques múltiplos repetidos
    if (isSubmittingRef.current || isSubmitting || leadTrackedRef.current) {
      return;
    }

    setSubmitError('');

    const nome = typeof formData.nomeContato === 'string' ? formData.nomeContato.trim() : '';
    const email = typeof formData.email === 'string' ? formData.email.trim() : '';
    const rawTelefone = (
      typeof formData.telefone === 'string'
        ? formData.telefone
        : (formData.telefone?.target?.value || '')
    ).trim();
    // Garante que o telefone tenha pelo menos 10 dígitos (DDD + número)
    const phoneDigits = rawTelefone.replace(/\D/g, '');
    const telefone = phoneDigits.length >= 10 ? rawTelefone : '';

    // Validação estrita dos campos obrigatórios
    if (!nome || !email || !telefone) {
      setSubmitError('Por favor, preencha todos os campos obrigatórios com um telefone válido.');
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);

    try {
      const response = await sendDemoEmail({
        ...formData,
        nomeEmpresa: (formData.nomeEmpresa || '').trim() || 'Não informada',
        cnpj: (formData.cnpj || '').trim() || 'Não informado',
        cargo: 'Não informado',
        segmento: 'Outros',
        necessidades: ['Admissão Digital - R$ 55']
      });

      // Dispara generate_lead SOMENTE quando o backend confirmar sucesso na criação do lead
      if (response && response.success) {
        setFormSubmitted(true);
        if (!leadTrackedRef.current) {
          leadTrackedRef.current = true;
          trackLead({
            formName: 'admissao_digital',
            formLocation: 'landing_page_admissao_55'
          });
        }
      } else {
        throw new Error(response?.message || 'Erro ao enviar a solicitação.');
      }
    } catch (err) {
      // Reabilita em caso de falha de conexão / erro de servidor para que o usuário possa tentar novamente
      isSubmittingRef.current = false;
      setSubmitError(err.message || 'Houve um erro no envio. Por favor, tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="admissao-landing-page">
      <SEO
        title="Admissão Digital Avulsa por R$ 55 | Dirhect"
        description="Contrate a admissão digital avulsa do Dirhect por R$ 55 por admissão. Coleta rápida de documentos, validação e integração sem mensalidade fixa."
        canonical="https://dirhect.com.br/admissao_55"
      />
      {/* HEADER ENXUTO DA LANDING (sem menu, para não tirar o visitante da página) */}
      <header className="lp-header">
        <div className="landing-container lp-header-inner">
          <img src="/images/dirhect_color.svg" alt="Dirhect" width={120} className="lp-header-logo" />
          <button type="button" onClick={openFormModal} className="lp-header-cta">
            Começar por R$ 55
          </button>
        </div>
      </header>

      {/* SEÇÃO 01 — HERO */}
      <section className="admissao-hero" aria-label="Introdução">
        <div className="landing-container admissao-hero-grid">
          <div className="admissao-hero-content animate-fade-in-left">
            <h1 className="admissao-hero-title">
              Sua próxima admissão <span className="highlight-orange">pode levar minutos</span>, não horas.
            </h1>
            <p className="admissao-hero-desc">
              Centralize documentos, dados e informações do novo colaborador em um único lugar e reduza o trabalho manual do RH.
            </p>
            
            <div className="admissao-hero-price-box">
              <div className="price-promo-row">
                <span className="price-from-label">
                  De <span className="price-strikethrough">R$ 70</span> por
                </span>
              </div>
              <div className="price-current-row">
                <div className="price-value-container">
                  <span className="price-currency">R$</span>
                  <span className="price-value">55</span>
                </div>
                <div className="price-badge-period-cluster">
                  <span className="price-discount-tag">
                    <Check size={11} strokeWidth={3} className="discount-icon" />
                    21% OFF
                  </span>
                  <span className="price-period">por admissão</span>
                </div>
              </div>
            </div>

            <p className="admissao-hero-nofee">
              <CheckCircle2 size={18} className="nofee-icon" aria-hidden="true" />
              <span><strong>Sem mensalidade:</strong> você paga só pelas admissões que fizer.</span>
            </p>

            <div className="admissao-hero-action">
              <button onClick={openFormModal} className="admissao-btn-primary">
                COMEÇAR MINHA ADMISSÃO DIGITAL
                <ArrowRight size={18} className="admissao-btn-icon" />
              </button>
              <p className="admissao-microcopy">
                Sem precisar contratar uma plataforma completa de RH.
              </p>
            </div>
          </div>

          <div className="admissao-hero-media animate-fade-in-right">
            <img 
              src="/images/admissao-hero-professional.png" 
              alt="Profissional de Recursos Humanos trabalhando de forma tranquila em um escritório moderno com iluminação natural." 
              className="admissao-hero-img"
              width={600}
              height={600}
            />
          </div>
        </div>
      </section>

      {/* DOBRA 2 — CLIENTES E RELACIONAMENTOS (copiada da prévia 2026) */}
      <section className="pv26 pv26-clients-band" aria-labelledby="pv26-clientes-titulo">
        <div className="pv26-wrap">
          <div className="pv26-clients-heading">
            <div>
              <div className="pv26-eyebrow">CLIENTES E RELACIONAMENTOS</div>
              <h2 id="pv26-clientes-titulo">Marcas que fazem parte da nossa trajetória.</h2>
            </div>
            <p>Uma experiência de RH mais conectada para diferentes operações e setores.</p>
          </div>
        </div>
        <div className="pv26-brand-marquee" aria-label="Forvis Mazars, Ambipar, Ebco System, Burger King, Novitá Restaurantes, Verdemais, Techscan, BWG e Eldorado Papel e Celulose">
          <div className="pv26-brand-marquee-track">
            {[0, 1].map((g) => (
              <div key={g} className="pv26-brand-marquee-group" aria-hidden={g === 1 ? 'true' : undefined}>
                {PV26_BRANDS.map((b) => (
                  <div key={b.cls} className={`pv26-brand-item pv26-brand-${b.cls}`}>
                    {b.logo ? (
                      <img src={b.logo} alt={g === 0 ? b.name : ''} className="pv26-brand-logo" />
                    ) : (
                      <span className="pv26-brand-main">{b.main}</span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOBRA 3 — O QUE O DIRHECT OFERECE (copiada da prévia 2026) */}
      <section className="pv26 pv26-section" aria-labelledby="pv26-solucoes-titulo">
        <div className="pv26-wrap">
          <div className="pv26-section-head">
            <div className="pv26-eyebrow">POR QUE ADMITIR COM A DIRHECT</div>
            <h2 id="pv26-solucoes-titulo">Três motivos para sua admissão ser melhor com a Dirhect.</h2>
            <p>Menos trabalho manual para o RH e mais simplicidade para quem está chegando.</p>
          </div>
          <div className="pv26-module-grid">
            {PV26_MODULES.map((m) => (
              <button key={m.number} type="button" onClick={openFormModal} className="pv26-module-card">
                <span className="pv26-card-number">{m.number}</span>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
                <span className="pv26-card-bottom">{m.cta} <span aria-hidden="true">↗</span></span>
              </button>
            ))}
          </div>
          <div className="pv26-foundation">
            <div>
              <span className="pv26-foundation-kicker">O QUE FAZ AS SOLUÇÕES TRABALHAREM JUNTAS</span>
              <h3>BPMS + Custom Forms + Integrações</h3>
              <p>Os fluxos configuráveis conectam sistemas e pessoas: cada etapa tem responsável, prazo, decisão e histórico.</p>
            </div>
            <button type="button" onClick={openFormModal} className="pv26-btn">Conhecer a tecnologia <span aria-hidden="true">↗</span></button>
          </div>
        </div>
      </section>

      {/* SEÇÃO 02 — PRODUTO LOGO APÓS O HERO (dor em uma frase + painel + 3 passos) */}
      <section className="admissao-context-section admissao-context-first" aria-label="Como funciona a Admissão Digital">
        <p className="landing-container context-kicker">Chega de documentos perdidos no WhatsApp.</p>
        <div className="landing-container admissao-context-grid">
          <div className="admissao-context-visual" loading="lazy">
            {/* Mockup da Interface da Admissão Digital usando CSS Nativo */}
            <div className="dashboard-mockup-container">
              <div className="dashboard-mockup-header">
                <div className="mockup-dots">
                  <span></span><span></span><span></span>
                </div>
                <div className="mockup-title">Painel Dirhect - Admissões</div>
              </div>
              
              <div className="dashboard-mockup-body">
                <div className="dashboard-list-title">Admissões em Andamento</div>
                
                <div className="mockup-list-item">
                  <div className="mockup-item-info">
                    <div className="mockup-avatar">LA</div>
                    <div>
                      <div className="mockup-name">Lucas Alencar</div>
                      <div className="mockup-subtext">Analista de Vendas</div>
                    </div>
                  </div>
                  <div className="mockup-item-progress">
                    <div className="progress-bar-container">
                      <div className="progress-bar-fill" style={{ width: '80%' }}></div>
                    </div>
                    <span className="progress-percent">80%</span>
                  </div>
                  <span className="mockup-status-badge badge-warning">Aguardando RH</span>
                </div>

                <div className="mockup-list-item">
                  <div className="mockup-item-info">
                    <div className="mockup-avatar avatar-blue">BF</div>
                    <div>
                      <div className="mockup-name">Beatriz Farias</div>
                      <div className="mockup-subtext">Dev Frontend Senior</div>
                    </div>
                  </div>
                  <div className="mockup-item-progress">
                    <div className="progress-bar-container">
                      <div className="progress-bar-fill" style={{ width: '45%' }}></div>
                    </div>
                    <span className="progress-percent">45%</span>
                  </div>
                  <span className="mockup-status-badge badge-info">Em Preenchimento</span>
                </div>

                <div className="mockup-list-item">
                  <div className="mockup-item-info">
                    <div className="mockup-avatar avatar-green">MS</div>
                    <div>
                      <div className="mockup-name">Maurício Silva</div>
                      <div className="mockup-subtext">Coordenador Financeiro</div>
                    </div>
                  </div>
                  <div className="mockup-item-progress">
                    <div className="progress-bar-container">
                      <div className="progress-bar-fill fill-success" style={{ width: '100%' }}></div>
                    </div>
                    <span className="progress-percent">100%</span>
                  </div>
                  <span className="mockup-status-badge badge-success">Concluído</span>
                </div>

                <div className="mockup-checklist-box">
                  <div className="checklist-title">Documentos Recebidos - Lucas Alencar</div>
                  <div className="checklist-items">
                    <div className="checklist-item done">
                      <CheckCircle2 size={16} className="check-icon-done" />
                      <span>Documento de Identidade (RG/CNH)</span>
                    </div>
                    <div className="checklist-item done">
                      <CheckCircle2 size={16} className="check-icon-done" />
                      <span>Comprovante de Residência</span>
                    </div>
                    <div className="checklist-item pending">
                      <div className="check-icon-pending"></div>
                      <span>Carteira de Trabalho (CTPS)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="admissao-context-content">
            <h2>Tudo em um único lugar.</h2>
            <p>
              O colaborador envia as informações. O RH acompanha o andamento. E os documentos deixam de ficar espalhados entre e-mails, mensagens e planilhas.
            </p>

            <ol className="context-steps">
              <li><span className="context-step-num">1</span><span>Você envia o link de admissão</span></li>
              <li><span className="context-step-num">2</span><span>O colaborador manda dados e documentos pelo celular</span></li>
              <li><span className="context-step-num">3</span><span>O RH acompanha tudo no painel</span></li>
            </ol>

            <div className="context-chips">
              <span className="context-chip"><Check size={13} strokeWidth={3} aria-hidden="true" /> Sem mensalidade</span>
              <span className="context-chip"><Check size={13} strokeWidth={3} aria-hidden="true" /> Personalizável</span>
              <span className="context-chip"><Shield size={13} aria-hidden="true" /> Dados protegidos (LGPD)</span>
            </div>

            <button onClick={openFormModal} className="admissao-btn-primary context-btn">
              COMEÇAR MINHA ADMISSÃO DIGITAL
              <ArrowRight size={18} className="admissao-btn-icon" />
            </button>
          </div>
        </div>
      </section>

      {/* DOBRA — CONHEÇA A ARHIA (copiada da prévia 2026, no lugar de "Menos operação. Mais controle.") */}
      <section className="pv26 pv26-section pv26-arhia" aria-labelledby="pv26-arhia-title">
        <div className="pv26-wrap pv26-arhia-grid">
          <div className="pv26-arhia-copy">
            <div className="pv26-arhia-eyebrow"><span aria-hidden="true">✦</span> CONHEÇA A ARHIA · INTELIGÊNCIA ARTIFICIAL DO DIRHECT</div>
            <h2 id="pv26-arhia-title">Uma IA que lê os documentos da admissão <em>por você.</em></h2>
            <p>O novo colaborador envia RG, CPF, CNH, comprovante de residência e os demais documentos pelo celular. A ARHIA faz a leitura e organiza as informações para o RH conferir, com muito menos digitação manual.</p>
            <div className="pv26-arhia-benefits"><span>✦ Leitura de documentos</span><span>✦ Dados organizados para o RH</span><span>✦ Menos digitação manual</span></div>
            <button type="button" onClick={openFormModal} className="pv26-btn">Conhecer a ARHIA <span aria-hidden="true">↗</span></button>
          </div>
          <div className="pv26-arhia-preview" aria-label="Simulação de leitura de documentos com a ARHIA">
            <div className="pv26-arhia-top"><span className="pv26-arhia-pulse"></span><strong>ARHIA</strong><small>* EXEMPLO VISUAL</small></div>
            <div className="pv26-arhia-dialog"><span>O COLABORADOR ENVIA</span><p>Foto do RG ou da CNH e do comprovante de residência, tiradas pelo celular durante a admissão.</p></div>
            <div className="pv26-arhia-result">
              <span><span aria-hidden="true">✦</span> O QUE A ARHIA LEU *</span>
              <strong>Dados do novo colaborador</strong>
              <div className="pv26-arhia-fields"><i>Nome completo</i><i>CPF</i><i>Data de nascimento</i><i>Endereço</i></div>
              <small>Prévia ilustrativa, não conectada à IA real.</small>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 06 — HUMANIZAÇÃO */}
      <section className="admissao-human-section">
        <div className="landing-container admissao-human-grid">
          <div className="admissao-human-media">
            <img 
              src="/images/admissao-humanizacao-employee.png" 
              alt="Novo funcionário sorrindo ao enviar seus documentos pelo celular, usufruindo de uma ótima experiência de onboarding." 
              className="admissao-human-img"
              loading="lazy"
              width={600}
              height={600}
            />
          </div>

          <div className="admissao-human-content">
            <h2>Mais simples para quem entra. Mais fácil para quem contrata.</h2>
            <p>
              Enquanto o novo colaborador envia seus dados e documentos de forma digital, o RH acompanha tudo sem depender de dezenas de mensagens e arquivos espalhados.
            </p>
            <button onClick={openFormModal} className="admissao-btn-primary human-btn">
              COMEÇAR MINHA ADMISSÃO DIGITAL
              <ArrowRight size={18} className="admissao-btn-icon" />
            </button>
          </div>
        </div>
      </section>

      {/* SEÇÃO — INTEGRAÇÃO (RESUMIDA) */}
      <section className="admissao-integration-short" aria-label="Integração com ERPs">
        <div className="landing-container">
          <div className="integration-short-card">
            <Layers size={22} className="integration-short-icon" aria-hidden="true" />
            <p>
              <strong>Precisa integrar com seu ERP ou folha?</strong> Conectamos a admissão a sistemas como TOTVS, SAP, LG e Gupy em planos sob medida.{' '}
              <button type="button" onClick={openFormModal} className="integration-short-link">
                Fale com a equipe Dirhect
              </button>
            </p>
          </div>
        </div>
      </section>

      {/* SEÇÃO 07 — OFERTA */}
      <section ref={offerSectionRef} className="admissao-offer-section" id="oferta">
        <div className="landing-container">
          <div className="admissao-offer-card animate-pulse-border">
            <span className="offer-tag">ADMISSÃO DIGITAL DIRHECT</span>
            <h2>Quanto vale uma admissão sem retrabalho?</h2>
            
            <div className="offer-price-block">
              <span className="offer-currency">R$</span>
              <span className="offer-price">55</span>
              <span className="offer-per-admissao">por admissão</span>
            </div>

            <p className="offer-text">
              Digitalize o processo sem precisar contratar toda uma plataforma de RH.
            </p>
            
            <button onClick={openFormModal} className="admissao-btn-primary offer-btn">
              COMEÇAR AGORA POR R$ 55
              <ArrowRight size={18} className="admissao-btn-icon" />
            </button>
            
            <div className="offer-details">
              <span className="offer-detail-item">Você paga apenas pela admissão.</span>
              <span className="offer-detail-divider">•</span>
              <span className="offer-detail-item highlight-free">Sem mensalidade</span>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO — PERGUNTAS FREQUENTES (estrutura da dobra "Dúvidas comuns" da prévia 2026, conteúdo da página atual) */}
      <section className="pv26 pv26-section pv26-faq-section" aria-labelledby="faq-title">
        <div className="pv26-wrap pv26-faq-wrap">
          <div>
            <div className="pv26-eyebrow">DÚVIDAS COMUNS DE QUEM AVALIA</div>
            <h2 id="faq-title">O que você precisa saber antes de contratar.</h2>
            <p className="pv26-faq-intro">Mais clareza para RH, TI, Financeiro e Compras.</p>
            <button type="button" onClick={openFormModal} className="pv26-btn pv26-btn-ghost">
              Solicitar conversa comercial <span aria-hidden="true">↗</span>
            </button>
          </div>
          <div className="pv26-faq-list">
            {FAQ_ITEMS.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO 08 — OUTROS PRODUTOS (CARROSSEL AUTOMÁTICO COM DESTAQUE CENTRAL) */}
      <section className="admissao-other-products-section" aria-labelledby="other-products-title">
        <div className="landing-container">
          <div className="admissao-other-products-header">
            <div className="other-products-badge">
              <Sparkles size={14} className="other-products-badge-icon" />
              <span>ECOSSISTEMA DIRHECT</span>
            </div>
            <h2 id="other-products-title">Conheça nossos outros produtos</h2>
            <p className="admissao-section-desc">
              Além da admissão digital, explore soluções integradas projetadas para simplificar e automatizar o dia a dia do seu RH.
            </p>
          </div>

          <div 
            className="other-products-carousel-shell"
            onMouseEnter={() => setIsCarouselHovered(true)}
            onMouseLeave={() => setIsCarouselHovered(false)}
            onTouchStart={() => setIsCarouselHovered(true)}
            onTouchEnd={() => setTimeout(() => setIsCarouselHovered(false), 2000)}
          >
            <button 
              type="button" 
              className="carousel-arrow-btn prev"
              onClick={handlePrevProduct}
              aria-label="Produto anterior"
            >
              <ChevronLeft size={22} />
            </button>

            <div className="other-products-carousel-stage">
              <div 
                ref={trackRef}
                className={`other-products-carousel-track ${!isAnimating ? 'no-transition' : ''}`}
                onTransitionEnd={handleTransitionEnd}
                style={{
                  transform: `translateX(calc(50% - (var(--card-w) / 2) - (${currentIndex} * (var(--card-w) + var(--card-gap)))))`
                }}
              >
                {CAROUSEL_ITEMS.map((prod, loopIdx) => {
                  const isActive = loopIdx === currentIndex;
                  const IconComponent = prod.icon;
                  return (
                    <Link
                      to={prod.link}
                      key={`${prod.id}-${loopIdx}`}
                      className={`other-product-card ${isActive ? 'is-active' : 'is-side'}`}
                      aria-current={isActive ? 'true' : undefined}
                      title={`Conhecer ${prod.title}`}
                    >
                      <div className="other-product-card-top">
                        <div className="other-product-icon-wrap" style={{ color: prod.iconColor, backgroundColor: prod.bgColor }}>
                          <IconComponent size={20} strokeWidth={2.2} />
                        </div>
                        <span className="other-product-pill" style={{ color: prod.iconColor, backgroundColor: prod.bgColor }}>
                          {prod.badge}
                        </span>
                      </div>

                      <div className="other-product-card-body">
                        <h3 className="other-product-card-title">{prod.title}</h3>
                        <p className="other-product-card-desc">{prod.description}</p>
                      </div>

                      <div className="other-product-card-footer">
                        <div className="other-product-tags">
                          {prod.features.map((feat, fIdx) => (
                            <span key={fIdx} className="other-product-tag-chip">
                              <Check size={11} strokeWidth={2.8} className="tag-check" />
                              {feat}
                            </span>
                          ))}
                        </div>
                        <div className="other-product-cta-link">
                          <span>Acessar</span>
                          <ArrowRight size={14} className="cta-arrow" />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            <button 
              type="button" 
              className="carousel-arrow-btn next"
              onClick={handleNextProduct}
              aria-label="Próximo produto"
            >
              <ChevronRight size={22} />
            </button>
          </div>

          {/* Dots Pagination */}
          <div className="other-products-dots" role="tablist" aria-label="Navegação do carrossel">
            {OTHER_PRODUCTS.map((prod, idx) => (
              <button
                key={prod.id}
                type="button"
                role="tab"
                aria-selected={activeProductIndex === idx}
                aria-label={`Ir para ${prod.title}`}
                className={`other-products-dot ${activeProductIndex === idx ? 'active' : ''}`}
                onClick={() => handleDotClick(idx)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO 09 — CTA FINAL */}
      <section ref={finalCtaRef} className="admissao-final-cta-section">
        <div className="landing-container">
          <div className="final-cta-content">
            <h2>Sua próxima admissão pode começar diferente.</h2>
            <p className="final-cta-subtitle">
              Menos papelada para o colaborador. Menos trabalho operacional para o RH.
            </p>
            
            <div className="final-cta-pricing">
              <strong className="final-cta-title-tag">Admissão Digital Dirhect</strong>
              <div className="final-price-value">R$ 55 por admissão</div>
            </div>

            <button onClick={openFormModal} className="admissao-btn-primary final-btn">
              COMEÇAR MINHA ADMISSÃO DIGITAL
              <ArrowRight size={18} className="admissao-btn-icon animate-arrow-hover" />
            </button>
          </div>
        </div>
      </section>

      <Footer />

      {/* STICKY CTA (MOBILE ONLY) */}
      {stickyVisible && (
        <div className="admissao-sticky-cta-mobile animate-slide-up">
          <div className="sticky-cta-content">
            <div className="sticky-price-info">
              <span className="sticky-title">Admissão Digital</span>
              <span className="sticky-price">R$ 55 /admissão</span>
            </div>
            <button onClick={openFormModal} className="admissao-btn-primary sticky-btn">
              Começar
            </button>
          </div>
        </div>
      )}

      {/* LEAD CAPTURE FORM MODAL */}
      {showModal && (
        <div className="admissao-modal-overlay animate-fade-in" onClick={closeFormModal}>
          <div className="admissao-modal-container animate-scale-up" onClick={e => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={closeFormModal} aria-label="Fechar">
              <X size={20} />
            </button>
            
            {!formSubmitted ? (
              <div className="modal-form-content">
                <div className="modal-header">
                  <h3>Iniciar Admissão Digital</h3>
                </div>
                
                {submitError && (
                  <div className="modal-error-message">
                    <AlertCircle size={18} />
                    <span>{submitError}</span>
                  </div>
                )}
                
                <form onSubmit={handleSubmit} className="modal-form">
                  <div className="form-row-2">
                    <div className="form-group">
                      <label htmlFor="nomeContato">Seu Nome *</label>
                      <input 
                        type="text" 
                        id="nomeContato" 
                        name="nomeContato" 
                        required 
                        value={formData.nomeContato}
                        onChange={handleInputChange}
                        placeholder="Nome completo"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">E-mail Corporativo *</label>
                      <input 
                        type="email" 
                        id="email" 
                        name="email" 
                        required 
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="email@empresa.com"
                      />
                    </div>
                  </div>

                  <div className="form-group form-group--phone">
                    <label htmlFor="telefone">Telefone / WhatsApp *</label>
                    <PhoneInput
                      id="telefone"
                      name="telefone"
                      value={formData.telefone}
                      onChange={handlePhoneChange}
                      placeholder="(11) 99999-9999"
                      required
                    />
                  </div>

                  <div className="form-row-2">
                    <div className="form-group">
                      <label htmlFor="nomeEmpresa">Nome da Empresa</label>
                      <input 
                        type="text" 
                        id="nomeEmpresa" 
                        name="nomeEmpresa" 
                        value={formData.nomeEmpresa}
                        onChange={handleInputChange}
                        placeholder="Empresa Ltda"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="numeroFuncionarios">Tamanho da Empresa</label>
                      <select 
                        id="numeroFuncionarios" 
                        name="numeroFuncionarios" 
                        value={formData.numeroFuncionarios}
                        onChange={handleInputChange}
                      >
                        <option value="1-10 funcionários">1 a 10 funcionários</option>
                        <option value="11-50 funcionários">11 a 50 funcionários</option>
                        <option value="51-200 funcionários">51 a 200 funcionários</option>
                        <option value="201-500 funcionários">201 a 500 funcionários</option>
                        <option value="Mais de 500 funcionários">Mais de 500 funcionários</option>
                      </select>
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className="admissao-btn-primary submit-btn"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        <span>Enviando solicitação...</span>
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        <span>Entrar em contato</span>
                      </>
                    )}
                  </button>
                  
                  <span className="form-security-note">
                    <Shield size={12} /> Seus dados estão seguros e protegidos pela LGPD.
                  </span>
                </form>
              </div>
            ) : (
              <div className="modal-success-content animate-fade-in">
                <div className="success-icon-wrapper">
                  <Check className="success-icon animate-check" size={40} />
                </div>
                <h3>Solicitação enviada com sucesso!</h3>
                <p>Obrigado pelo seu interesse. Nossa equipe comercial entrará em contato nas próximas horas para liberar o seu acesso à <strong>Admissão Digital por R$ 55</strong>.</p>
                <button onClick={closeFormModal} className="admissao-btn-primary success-btn">
                  Fechar Janela
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Admissao55;
