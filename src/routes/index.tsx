import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Hammer,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MoveUpRight,
  PackageCheck,
  Phone,
  Ruler,
  ShieldCheck,
  Sparkles,
  Layers3,
  X,
} from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

const PHONE = "5562994596143";
const whatsapp = (message: string) =>
  "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(message);

const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Ambientes", href: "#ambientes" },
  { label: "Orçamento", href: "#orcamento" },
  { label: "Processo", href: "#processo" },
  { label: "Dúvidas", href: "#duvidas" },
];

const services = [
  {
    number: "01",
    title: "Cozinhas planejadas",
    tag: "O ambiente em destaque",
    description:
      "Um espaço pensado para acompanhar sua rotina, com circulação inteligente, marcenaria sob medida e cada detalhe no seu lugar.",
    image:
      "https://images.unsplash.com/photo-1761656630581-69a58e4e1c09?auto=format&fit=crop&w=1100&q=85",
    alt: "Cozinha contemporânea com marcenaria em madeira natural",
    message: "Olá! Quero planejar uma cozinha sob medida.",
  },
  {
    number: "02",
    title: "Dormitórios & closets",
    tag: "Conforto e organização",
    description:
      "Armários, painéis e closets desenhados para aproveitar melhor o espaço e deixar a organização mais natural no dia a dia.",
    image:
      "https://images.unsplash.com/photo-1791140842017-ff731195de5c?auto=format&fit=crop&w=1100&q=85",
    alt: "Dormitório contemporâneo com mobiliário planejado",
    message: "Olá! Quero planejar meu quarto ou closet.",
  },
  {
    number: "03",
    title: "Banheiros & lavabos",
    tag: "Detalhes funcionais",
    description:
      "Gabinetes e soluções sob medida que combinam praticidade, proporção e materiais adequados para a rotina do ambiente.",
    image: "/foto%20banheiro.png",
    alt: "Banheiro contemporâneo com bancada e gabinete planejado",
    message: "Olá! Quero planejar um banheiro ou lavabo.",
  },
  {
    number: "04",
    title: "Salas & ambientes integrados",
    tag: "Integração com personalidade",
    description:
      "Painéis, racks, divisórias e espaços gourmet que conectam os ambientes com unidade visual e aproveitamento inteligente.",
    image:
      "https://images.unsplash.com/photo-1794250346636-ea20b56e8528?auto=format&fit=crop&w=1100&q=85",
    alt: "Sala de estar contemporânea com painel de madeira",
    message: "Olá! Quero planejar minha sala ou ambiente integrado.",
  },
];

const introGallerySlides = [
  {
    number: "01 / 05",
    caption: "Marcenaria planejada integrada ao ambiente.",
    image:
      "https://images.unsplash.com/photo-1755288556391-c4911fa13627?auto=format&fit=crop&w=2200&q=88",
    alt: "Sala de estar com painel de madeira e mobiliário planejado integrado ao ambiente",
  },
  {
    number: "02 / 05",
    caption: "Cozinha planejada com madeira natural e linhas contemporâneas.",
    image:
      "https://images.unsplash.com/photo-1771371282665-545256b20dca?auto=format&fit=crop&w=2200&q=88",
    alt: "Cozinha contemporânea com armários de madeira, bancada clara e ampla iluminação natural",
  },
  {
    number: "03 / 05",
    caption: "Closet sob medida com organização e iluminação integrada.",
    image:
      "https://images.unsplash.com/photo-1752407828514-660d6945d392?auto=format&fit=crop&w=2200&q=88",
    alt: "Closet de madeira com armários planejados, prateleiras e iluminação suave",
  },
  {
    number: "04 / 05",
    caption: "Gabinete de banheiro com acabamento amadeirado.",
    image:
      "https://images.unsplash.com/photo-1763485956235-0f9a1217f58c?auto=format&fit=crop&w=2200&q=88",
    alt: "Banheiro contemporâneo com gabinete suspenso de madeira e bancada em pedra",
  },
  {
    number: "05 / 05",
    caption: "Home office com bancada e nichos desenhados sob medida.",
    image:
      "https://images.unsplash.com/photo-1772475385529-92037713a057?auto=format&fit=crop&w=2200&q=88",
    alt: "Escritório residencial com bancada de madeira e estantes planejadas iluminadas",
  },
];

const steps = [
  {
    number: "01",
    title: "Conversa inicial",
    description:
      "Conte o que você deseja transformar. Entendemos suas prioridades e reunimos as primeiras informações pelo WhatsApp.",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "Medição técnica",
    description:
      "As medidas do ambiente orientam o desenvolvimento de um projeto coerente com o espaço e com sua rotina.",
    icon: Ruler,
  },
  {
    number: "03",
    title: "Projeto personalizado",
    description:
      "Definimos a composição, a distribuição dos móveis e os acabamentos para dar forma à sua ideia.",
    icon: Layers3,
  },
  {
    number: "04",
    title: "Fabricação sob medida",
    description:
      "Cada peça é produzida de acordo com as especificações definidas para o seu ambiente.",
    icon: Hammer,
  },
  {
    number: "05",
    title: "Entrega e montagem",
    description:
      "O projeto ganha forma no imóvel com montagem especializada e atenção aos detalhes de acabamento.",
    icon: PackageCheck,
  },
];

const faqs = [
  {
    question: "Quanto custa uma cozinha planejada?",
    answer:
      "As cozinhas planejadas da Ambientar partem de R$ 9.990,00, com possibilidade de parcelamento em até 12x no cartão de crédito. O valor final depende das medidas, da composição, dos acessórios e dos acabamentos escolhidos.",
  },
  {
    question: "Como faço para solicitar um orçamento?",
    answer:
      "Clique em Iniciar orçamento para abrir o formulário em uma janela separada e enviar as informações básicas do ambiente. Se preferir, também pode iniciar a conversa diretamente pelo WhatsApp. O primeiro contato é gratuito.",
  },
  {
    question: "A Ambientar atende somente Goiânia?",
    answer:
      "O atendimento é voltado para Goiânia e região metropolitana. Envie sua localização pelo WhatsApp para confirmar a disponibilidade de atendimento no seu endereço.",
  },
  {
    question: "Os móveis são realmente feitos sob medida?",
    answer:
      "Sim. A proposta é desenvolver móveis personalizados de acordo com as dimensões, a arquitetura e as necessidades de cada ambiente, aproveitando melhor o espaço disponível.",
  },
  {
    question: "A montagem está incluída no orçamento?",
    answer:
      "A Ambientar oferece montagem especializada. A inclusão e as condições da montagem são detalhadas na proposta, de acordo com o escopo de cada projeto.",
  },
];

type QuoteFormData = {
  projectType: string;
  otherProject: string;
  propertyType: string;
  projectStage: string;
  city: string;
  neighborhood: string;
  dimensions: string;
  timeline: string;
  budget: string;
  details: string;
  name: string;
  phone: string;
  email: string;
};

const projectTypes = [
  "Cozinha",
  "Quarto / closet",
  "Banheiro / lavabo",
  "Sala / painel",
  "Área gourmet",
  "Lavanderia",
  "Ambiente completo",
  "Outro",
];

function WhatsAppMark() {
  return (
    <svg viewBox="0 0 32 32" width="25" height="25" aria-hidden="true" fill="none">
      <path
        d="M16 3.1A12.8 12.8 0 0 0 4.9 22.3L3.4 28.7l6.5-1.7A12.8 12.8 0 1 0 16 3.1Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M11.3 9.8c-.3-.6-.6-.6-.9-.6h-.8c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.3 3.5 1.5 3.7c.2.3 2.6 4.1 6.3 5.6 3.1 1.2 3.7 1 4.4.9.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.2-.4-.3-.8-.5-.4-.2-2.2-1.1-2.5-1.2-.3-.1-.6-.2-.8.2-.2.4-.9 1.2-1.1 1.5-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.8-1.1-1-1.8-2.2-2-2.6-.2-.4 0-.6.2-.8.2-.2.4-.5.6-.7.2-.2.3-.4.4-.6.1-.2 0-.5 0-.7-.1-.2-.8-2-1.1-2.7Z"
        fill="currentColor"
      />
    </svg>
  );
}

function InstagramMark() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.5" cy="6.7" r="1.1" fill="currentColor" />
    </svg>
  );
}

function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="4 3 56 58" fill="none" aria-hidden="true" focusable="false">
      <path className="brand-mark-primary" pathLength="100" d="M31.5 10L12 53" />
      <path className="brand-mark-primary" pathLength="100" d="M31.5 10L52 53" />
      <path className="brand-mark-crossbar" pathLength="100" d="M20.5 36.5H43.5" />
      <path className="brand-mark-detail" pathLength="100" d="M31.5 36.5V53" />
      <path className="brand-mark-detail" pathLength="100" d="M8 53H18" />
      <path className="brand-mark-detail" pathLength="100" d="M46 53H56" />
    </svg>
  );
}

function BrandPresentation() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!visible) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [visible]);

  useEffect(() => {
    const motionPreference = null as MediaQueryList | null;
    let leaveTimer = 0;
    let removeTimer = 0;

    const scheduleExit = () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(removeTimer);
      const reducedMotion = motionPreference?.matches ?? false;
      leaveTimer = window.setTimeout(() => setLeaving(true), reducedMotion ? 180 : 2450);
      removeTimer = window.setTimeout(() => setVisible(false), reducedMotion ? 650 : 3300);
    };

    scheduleExit();
    if (motionPreference?.addEventListener) {
      motionPreference.addEventListener("change", scheduleExit);
    } else {
      motionPreference?.addListener?.(scheduleExit);
    }

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(removeTimer);
      if (motionPreference?.removeEventListener) {
        motionPreference.removeEventListener("change", scheduleExit);
      } else {
        motionPreference?.removeListener?.(scheduleExit);
      }
    };
  }, []);

  const skipIntro = () => {
    setLeaving(true);
    window.setTimeout(() => setVisible(false), 780);
  };

  if (!visible) return null;

  return (
    <div
      className={"brand-intro" + (leaving ? " is-leaving" : "")}
      role="presentation"
      aria-label="Apresentação da identidade visual Ambientar"
    >
      <div className="brand-intro-content">
        <div className="brand-intro-mark">
          <BrandMark className="brand-mark brand-mark-intro" />
        </div>
        <div className="brand-intro-wordmark">
          <strong>ambientar</strong>
          <span>MÓVEIS SOB MEDIDA</span>
        </div>
        <div className="brand-intro-rule" />
        <p>ESPAÇOS PENSADOS. FEITOS PARA VOCÊ.</p>
      </div>
      <button
        className="brand-intro-skip"
        type="button"
        onClick={skipIntro}
        aria-label="Pular apresentação da marca"
      >
        Pular <span aria-hidden="true">↗</span>
      </button>
    </div>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [scrolled, setScrolled] = useState(false);
  const [quoteForm, setQuoteForm] = useState<QuoteFormData>({
    projectType: "",
    otherProject: "",
    propertyType: "",
    projectStage: "",
    city: "",
    neighborhood: "",
    dimensions: "",
    timeline: "Ainda sem prazo definido",
    budget: "Prefiro conversar antes",
    details: "",
    name: "",
    phone: "",
    email: "",
  });

  useEffect(() => {
    if (!quoteModalOpen) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setQuoteModalOpen(false);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);
    document.getElementById("quote-modal-close")?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [quoteModalOpen]);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 28);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const elements = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const motionPreference = null as MediaQueryList | null;
    let observer: IntersectionObserver | null = null;

    const revealEverything = () => {
      elements.forEach((element) => element.classList.add("is-visible"));
    };

    const stopObserver = () => {
      observer?.disconnect();
      observer = null;
    };

    const enableMotion = () => {
      stopObserver();
      root.classList.remove("motion-reduced");
      root.classList.add("motion-ready");

      if (!("IntersectionObserver" in window)) {
        revealEverything();
        return;
      }

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer?.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.08,
          rootMargin: "0px 0px -40px 0px",
        },
      );

      elements.forEach((element) => {
        const isAlreadyInView = element.getBoundingClientRect().top < window.innerHeight * 0.92;
        if (isAlreadyInView) {
          element.classList.add("is-visible");
        } else {
          element.classList.remove("is-visible");
          observer?.observe(element);
        }
      });
    };

    const enableReducedMotion = () => {
      stopObserver();
      root.classList.remove("motion-ready");
      root.classList.add("motion-reduced");
      revealEverything();
    };

    const syncMotionPreference = () => {
      if (motionPreference?.matches) {
        enableReducedMotion();
      } else {
        enableMotion();
      }
    };

    syncMotionPreference();
    if (motionPreference?.addEventListener) {
      motionPreference.addEventListener("change", syncMotionPreference);
    } else {
      motionPreference?.addListener?.(syncMotionPreference);
    }

    return () => {
      stopObserver();
      if (motionPreference?.removeEventListener) {
        motionPreference.removeEventListener("change", syncMotionPreference);
      } else {
        motionPreference?.removeListener?.(syncMotionPreference);
      }
      root.classList.remove("motion-ready", "motion-reduced");
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const gallery = document.querySelector<HTMLElement>(".intro-gallery-scroll");
    const motionPreference = null as MediaQueryList | null;
    let frame = 0;
    let reducedMotion = motionPreference?.matches ?? false;

    const clearGalleryMotion = () => {
      root.style.setProperty("--scroll-progress", "0");
      root.style.setProperty("--hero-shift", "0px");
      root.style.setProperty("--gallery-progress", "0");
      root.style.setProperty("--gallery-offset", "0%");
      root.style.setProperty("--gallery-parallax", "0px");
    };

    const update = () => {
      if (reducedMotion || frame || !gallery) return;

      frame = window.requestAnimationFrame(() => {
        const pageScrollDistance = document.documentElement.scrollHeight - window.innerHeight;
        const pageProgress =
          pageScrollDistance > 0 ? Math.min(window.scrollY / pageScrollDistance, 1) : 0;
        const scrollDistance = Math.max(gallery.offsetHeight - window.innerHeight, 1);
        const bounds = gallery.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, -bounds.top / scrollDistance));

        root.style.setProperty("--scroll-progress", pageProgress.toFixed(4));
        root.style.setProperty("--hero-shift", `${Math.min(window.scrollY * 0.12, 92)}px`);
        root.style.setProperty("--gallery-progress", progress.toFixed(4));
        root.style.setProperty("--gallery-offset", `${(-progress * 80).toFixed(4)}%`);
        root.style.setProperty("--gallery-parallax", `${((0.5 - progress) * 56).toFixed(2)}px`);
        frame = 0;
      });
    };

    const syncMotionPreference = () => {
      reducedMotion = motionPreference?.matches ?? false;
      if (reducedMotion) {
        if (frame) window.cancelAnimationFrame(frame);
        frame = 0;
        clearGalleryMotion();
      } else {
        update();
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    if (motionPreference?.addEventListener) {
      motionPreference.addEventListener("change", syncMotionPreference);
    } else {
      motionPreference?.addListener?.(syncMotionPreference);
    }

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      if (motionPreference?.removeEventListener) {
        motionPreference.removeEventListener("change", syncMotionPreference);
      } else {
        motionPreference?.removeListener?.(syncMotionPreference);
      }
      if (frame) window.cancelAnimationFrame(frame);
      clearGalleryMotion();
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const openQuoteModal = () => setQuoteModalOpen(true);

  const updateQuote = (field: keyof QuoteFormData, value: string) => {
    setQuoteForm((current) => ({ ...current, [field]: value }));
  };

  const submitQuote = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const message = [
      "Olá! Quero solicitar um orçamento pelo site da Ambientar.",
      "",
      "DADOS DE CONTATO",
      "Nome: " + quoteForm.name,
      "WhatsApp: " + quoteForm.phone,
      "E-mail: " + (quoteForm.email || "Não informado"),
      "",
      "SOBRE O PROJETO",
      "Ambiente: " +
        (quoteForm.projectType === "Outro" ? quoteForm.otherProject : quoteForm.projectType),
      "Tipo de imóvel: " + quoteForm.propertyType,
      "Situação do imóvel: " + quoteForm.projectStage,
      "Cidade: " + quoteForm.city,
      "Bairro: " + (quoteForm.neighborhood || "Não informado"),
      "Medidas aproximadas: " + (quoteForm.dimensions || "Ainda não tenho"),
      "Prazo desejado: " + quoteForm.timeline,
      "Faixa de investimento: " + quoteForm.budget,
      "",
      "DETALHES",
      quoteForm.details || "Sem observações adicionais.",
    ].join("\n");

    const destination = whatsapp(message);
    const popup = window.open(destination, "_blank");
    if (popup) popup.opener = null;
    else window.location.href = destination;
    setQuoteModalOpen(false);
  };

  return (
    <div className="site-shell">
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <div className="scroll-progress" aria-hidden="true" />
      <BrandPresentation />

      <header className={"site-header" + (scrolled ? " is-scrolled" : "")}>
        <div className="header-inner">
          <a className="brand" href="#inicio" aria-label="Ambientar — início">
            <BrandMark className="brand-mark" />
            <span className="brand-copy">
              <strong>ambientar</strong>
              <small>MÓVEIS SOB MEDIDA</small>
            </span>
          </a>
          <nav className="desktop-nav" aria-label="Navegação principal">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <a className="header-cta" href="#orcamento">
            <span>Solicitar orçamento</span>
            <ArrowUpRight size={16} />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
        <nav className={"mobile-nav" + (menuOpen ? " is-open" : "")} aria-label="Navegação mobile">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
              <ArrowUpRight size={16} />
            </a>
          ))}
          <a className="mobile-nav-cta" href="#orcamento" onClick={closeMenu}>
            Preencher formulário <ArrowUpRight size={17} />
          </a>
        </nav>
      </header>

      <main id="conteudo">
        <section className="hero" id="inicio">
          <div className="hero-media" aria-hidden="true">
            <img
              src="https://images.unsplash.com/photo-1771287490583-ab03482ba338?auto=format&fit=crop&w=2400&q=90"
              alt=""
              fetchPriority="high"
            />
          </div>
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-content container">
            <div className="hero-copy">
              <div className="eyebrow eyebrow-light">
                <span className="eyebrow-line" />
                MÓVEIS SOB MEDIDA
              </div>
              <h1>
                Seu espaço.
                <br />
                <em>Do seu jeito.</em>
              </h1>
              <p className="hero-description">
                Móveis planejados sob medida, feitos para a sua rotina.
              </p>
              <div className="hero-actions">
                <a className="button button-light" href="#orcamento">
                  Preencher formulário <ArrowUpRight size={18} />
                </a>
                <a className="text-link text-link-light" href="#ambientes">
                  Explorar ambientes <ArrowDown size={16} />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="intro-section section-pad" id="sobre">
          <div className="container intro-grid">
            <div className="intro-heading reveal">
              <div className="eyebrow">
                <span className="eyebrow-line" />A AMBIENTAR
              </div>
              <h2>
                Marcenaria que aproveita cada espaço.
                <br />
                <em>Feita para a sua rotina.</em>
              </h2>
            </div>
            <div className="intro-text reveal reveal-delay-1">
              <p>
                Armários, gavetas, painéis, nichos e bancadas podem transformar cada centímetro da
                casa em espaço útil. É a marcenaria que se adapta ao imóvel — nunca o contrário.
              </p>
              <p>
                Na Ambientar, os móveis são planejados de acordo com as medidas, a rotina e o estilo
                de cada cliente, com atenção à distribuição interna, aos acabamentos e à integração
                com o ambiente.
              </p>
              <a className="underlined-link" href="#processo">
                Conheça nosso processo <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
          <div
            className="container intro-gallery-scroll"
            aria-label="Galeria de ambientes planejados"
          >
            <div className="intro-gallery-sticky">
              <div className="intro-gallery-viewport">
                <div className="intro-gallery-track">
                  {introGallerySlides.map((slide) => (
                    <figure className="intro-gallery-slide" key={slide.number}>
                      <img src={slide.image} alt={slide.alt} loading="lazy" decoding="async" />
                      <figcaption className="image-caption">
                        <span>{slide.number}</span>
                        <span>{slide.caption}</span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="container cabinet-gallery reveal">
            <div className="cabinet-gallery-heading">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-line" />
                  SOLUÇÕES EM MARCENARIA
                </div>
                <h3>
                  O cuidado aparece <em>em cada detalhe.</em>
                </h3>
              </div>
              <p>
                Referências visuais de cozinhas, closets e gabinetes com armários e soluções de
                armazenamento sob medida.
              </p>
            </div>
            <div className="cabinet-gallery-grid">
              <figure className="gallery-card">
                <img
                  src="https://images.unsplash.com/photo-1778074976002-6e5d96cc294a?auto=format&fit=crop&w=1000&q=85"
                  alt="Cozinha com armários planejados em madeira clara e bancada integrada"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>
                  <span>01 / COZINHA</span>
                  <strong>Armários e bancadas</strong>
                </figcaption>
              </figure>
              <figure className="gallery-card">
                <img
                  src="https://images.unsplash.com/photo-1791140842017-ff731195de5c?auto=format&fit=crop&w=1000&q=85"
                  alt="Closet sob medida com prateleiras de madeira, gavetas e iluminação integrada"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>
                  <span>02 / DORMITÓRIO</span>
                  <strong>Closets personalizados</strong>
                </figcaption>
              </figure>
              <figure className="gallery-card">
                <img
                  src="/foto%20banheiro.png"
                  alt="Gabinete de banheiro suspenso em madeira com gavetas planejadas"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>
                  <span>03 / BANHEIRO</span>
                  <strong>Gabinetes sob medida</strong>
                </figcaption>
              </figure>
            </div>
          </div>
          <div className="container values-row">
            <div className="value-item reveal">
              <span className="value-icon">
                <Ruler size={20} />
              </span>
              <div>
                <strong>Personalização real</strong>
                <p>Projetos desenvolvidos para as medidas do seu espaço.</p>
              </div>
            </div>
            <div className="value-item reveal reveal-delay-1">
              <span className="value-icon">
                <Layers3 size={20} />
              </span>
              <div>
                <strong>Estética e função</strong>
                <p>Beleza, organização e praticidade na mesma composição.</p>
              </div>
            </div>
            <div className="value-item reveal reveal-delay-2">
              <span className="value-icon">
                <ShieldCheck size={20} />
              </span>
              <div>
                <strong>Atenção aos detalhes</strong>
                <p>Do planejamento à montagem especializada.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="services-section section-pad" id="ambientes">
          <div className="container">
            <div className="section-heading reveal">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-line" />
                  AMBIENTES PLANEJADOS
                </div>
                <h2>
                  Cada ambiente,
                  <br />
                  <em>uma nova possibilidade.</em>
                </h2>
              </div>
              <p>
                Soluções sob medida para diferentes momentos da sua casa. Descubra o que podemos
                criar juntos.
              </p>
            </div>
            <div className="services-grid">
              {services.map((service, index) => (
                <article
                  className={"service-card reveal reveal-delay-" + (index % 3)}
                  key={service.number}
                >
                  <a
                    className="service-image"
                    href={whatsapp(service.message)}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={"Solicitar orçamento: " + service.title}
                  >
                    <img src={service.image} alt={service.alt} loading="lazy" decoding="async" />
                    <span className="service-image-arrow">
                      <ArrowUpRight size={20} />
                    </span>
                  </a>
                  <div className="service-meta">
                    <span>{service.number} / 04</span>
                    <span>{service.tag}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a
                    className="service-link"
                    href={whatsapp(service.message)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Planejar este ambiente <ArrowRight size={16} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="quote-section quote-cta-section section-pad" id="orcamento">
          <div className="container quote-cta-panel reveal">
            <div className="quote-cta-copy">
              <div className="eyebrow">
                <span className="eyebrow-line" />
                ORÇAMENTO PERSONALIZADO
              </div>
              <h2>Vamos tirar seu projeto do papel?</h2>
              <p>
                Conte o que você deseja planejar e receba um atendimento pensado para seu ambiente.
              </p>
            </div>
            <button
              className="button button-dark quote-cta-button"
              type="button"
              onClick={openQuoteModal}
            >
              Iniciar orçamento <ArrowUpRight size={18} />
            </button>
          </div>
        </section>

        <section className="process-section section-pad" id="processo">
          <div className="container">
            <div className="section-heading process-heading reveal">
              <div>
                <div className="eyebrow eyebrow-light">
                  <span className="eyebrow-line" />
                  DO PRIMEIRO CONTATO À MONTAGEM
                </div>
                <h2>
                  Um caminho claro.
                  <br />
                  <em>Um projeto com a sua cara.</em>
                </h2>
              </div>
              <p>
                Você acompanha cada etapa com clareza para transformar sua ideia em um ambiente
                planejado para viver.
              </p>
            </div>
            <div className="process-grid">
              {steps.map((step, index) => {
                const StepIcon = step.icon;
                return (
                  <article
                    className={"process-card reveal reveal-delay-" + (index % 3)}
                    key={step.number}
                  >
                    <div className="process-card-top">
                      <span>{step.number}</span>
                      <StepIcon size={23} strokeWidth={1.45} />
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                    <span className="process-line" />
                  </article>
                );
              })}
            </div>
            <div className="process-note reveal">
              <Check size={17} />
              <span>Planejamento personalizado, do início à instalação final.</span>
            </div>
          </div>
        </section>

        <section className="offer-section section-pad" id="cozinha">
          <div className="container offer-grid">
            <div className="offer-copy reveal">
              <div className="eyebrow">
                <span className="eyebrow-line" />
                UM BOM COMEÇO PARA SUA CASA
              </div>
              <h2>
                A cozinha dos seus planos.
                <br />
                <em>Mais perto da realidade.</em>
              </h2>
              <p>
                Um projeto de cozinha sob medida começa entendendo seu espaço, seus hábitos e o que
                realmente importa na sua rotina.
              </p>
              <ul className="offer-points">
                <li>
                  <Check size={17} />
                  Projeto personalizado
                </li>
                <li>
                  <Check size={17} />
                  Fabricação sob medida
                </li>
                <li>
                  <Check size={17} />
                  Montagem especializada
                </li>
                <li>
                  <Check size={17} />
                  Orçamento inicial gratuito
                </li>
              </ul>
              <a
                className="button button-dark"
                href={whatsapp(
                  "Olá! Quero receber informações sobre a cozinha planejada a partir de R$ 9.990.",
                )}
                target="_blank"
                rel="noreferrer"
              >
                Quero planejar minha cozinha <ArrowUpRight size={18} />
              </a>
            </div>
            <div className="offer-visual reveal reveal-delay-1">
              <img
                src="https://images.unsplash.com/photo-1764526624453-db32c24eca55?auto=format&fit=crop&w=1300&q=85"
                alt="Cozinha planejada com armários de madeira, ilha central e armazenamento integrado"
                loading="lazy"
                decoding="async"
              />
              <div className="offer-price">
                <span>COZINHA PLANEJADA</span>
                <small>A partir de</small>
                <strong>
                  R$ 9.990<span>,00</span>
                </strong>
                <small>em até 12x no cartão de crédito</small>
                <div className="offer-price-rule" />
                <span className="offer-price-foot">ORÇAMENTO GRATUITO VIA WHATSAPP</span>
              </div>
            </div>
          </div>
        </section>

        <section className="faq-section section-pad" id="duvidas">
          <div className="container faq-grid">
            <div className="faq-intro reveal">
              <div className="eyebrow">
                <span className="eyebrow-line" />
                PERGUNTAS FREQUENTES
              </div>
              <h2>
                Antes de começar,
                <br />
                <em>vale saber.</em>
              </h2>
              <p>
                Reunimos algumas respostas para ajudar você a dar o primeiro passo com mais
                tranquilidade.
              </p>
              <a
                className="underlined-link"
                href={whatsapp("Olá! Tenho uma dúvida sobre móveis planejados.")}
                target="_blank"
                rel="noreferrer"
              >
                Fale com a Ambientar <ArrowUpRight size={17} />
              </a>
            </div>
            <div className="faq-list reveal reveal-delay-1">
              {faqs.map((faq, index) => {
                const open = activeFaq === index;
                return (
                  <div className={"faq-item" + (open ? " is-open" : "")} key={faq.question}>
                    <button
                      className="faq-question"
                      type="button"
                      aria-expanded={open}
                      aria-controls={"faq-answer-" + index}
                      onClick={() => setActiveFaq(open ? null : index)}
                    >
                      <span className="faq-number">0{index + 1}</span>
                      <span>{faq.question}</span>
                      <ChevronDown size={19} />
                    </button>
                    <div className="faq-panel" id={"faq-answer-" + index} aria-hidden={!open}>
                      <div className="faq-answer-inner">
                        <p>{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contato">
          <div className="container contact-panel reveal">
            <div className="contact-decoration" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="contact-content">
              <div className="eyebrow eyebrow-light">
                <span className="eyebrow-line" />
                SEU PROJETO COMEÇA COM UMA CONVERSA
              </div>
              <h2>
                Vamos pensar
                <br />
                <em>no seu próximo ambiente?</em>
              </h2>
              <p>
                Conte o que você deseja transformar. Abra o formulário em uma janela separada ou, se
                preferir, fale diretamente pelo WhatsApp.
              </p>
              <div className="contact-actions">
                <button className="button button-light" type="button" onClick={openQuoteModal}>
                  Preencher formulário de orçamento <ArrowUpRight size={18} />
                </button>
                <a
                  className="contact-whatsapp-link"
                  href={whatsapp(
                    "Olá! Quero solicitar um orçamento gratuito para móveis sob medida.",
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  Prefiro conversar pelo WhatsApp <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
            <div className="contact-side">
              <div className="contact-side-item">
                <span>ATENDIMENTO</span>
                <strong>Goiânia e região</strong>
                <small>
                  <MapPin size={14} />
                  Goiás, Brasil
                </small>
              </div>
              <div className="contact-side-item">
                <span>WHATSAPP / TELEFONE</span>
                <a href="tel:+5562994596143">(62) 99459-6143</a>
                <small>
                  <Phone size={14} />
                  Fale diretamente com a Ambientar
                </small>
              </div>
              <div className="contact-side-item">
                <span>E-MAIL</span>
                <a href="mailto:ambientararmariosecozinhas@gmail.com">
                  ambientararmariosecozinhas@gmail.com
                </a>
                <small>
                  <Mail size={14} />
                  Atendimento comercial
                </small>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand-block">
            <a className="brand brand-footer" href="#inicio">
              <BrandMark className="brand-mark" />
              <span className="brand-copy">
                <strong>ambientar</strong>
                <small>MÓVEIS SOB MEDIDA</small>
              </span>
            </a>
            <p>Móveis planejados que respeitam o seu espaço e valorizam a sua maneira de viver.</p>
          </div>
          <div className="footer-column">
            <span className="footer-label">NAVEGUE</span>
            <a href="#sobre">Sobre a Ambientar</a>
            <a href="#ambientes">Ambientes</a>
            <a href="#processo">Nosso processo</a>
            <a href="#duvidas">Perguntas frequentes</a>
          </div>
          <div className="footer-column">
            <span className="footer-label">CONTATO</span>
            <a href="tel:+5562994596143">(62) 99459-6143</a>
            <a href="mailto:ambientararmariosecozinhas@gmail.com">E-mail</a>
            <a
              href="https://www.instagram.com/marcenaria_especializada/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram <ArrowUpRight size={13} />
            </a>
            <span>Goiânia — GO</span>
          </div>
          <div className="footer-cta-block">
            <span className="footer-label">VAMOS CONVERSAR?</span>
            <a
              className="footer-cta"
              href={whatsapp("Olá! Quero falar sobre um projeto sob medida.")}
              target="_blank"
              rel="noreferrer"
            >
              Iniciar conversa <MoveUpRight size={18} />
            </a>
            <span className="footer-availability">Orçamento inicial gratuito</span>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Ambientar Móveis sob Medida.</span>
          <span>Feito para viver melhor.</span>
          <a href="#inicio">Voltar ao topo ↑</a>
        </div>
      </footer>

      {quoteModalOpen && (
        <div
          className="quote-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setQuoteModalOpen(false);
          }}
        >
          <div
            className="quote-modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="quote-modal-title"
          >
            <div className="quote-card quote-modal-card">
              <div className="quote-card-header quote-modal-header">
                <div>
                  <span className="quote-overline">ORÇAMENTO PERSONALIZADO</span>
                  <h3 id="quote-modal-title">Conte um pouco sobre seu projeto.</h3>
                  <p className="quote-modal-description">
                    Preencha as etapas abaixo. Se ainda não tiver todas as respostas, podemos
                    conversar.
                  </p>
                </div>
                <button
                  className="quote-modal-close"
                  id="quote-modal-close"
                  type="button"
                  aria-label="Fechar formulário"
                  onClick={() => setQuoteModalOpen(false)}
                >
                  <X size={20} />
                </button>
              </div>
              <form className="quote-form" onSubmit={submitQuote}>
                <fieldset className="quote-fieldset">
                  <legend>
                    <span>01</span> O que você deseja planejar?
                  </legend>
                  <p className="quote-field-hint">Escolha o ambiente principal do seu projeto.</p>
                  <div className="quote-project-grid">
                    {projectTypes.map((type, index) => (
                      <label
                        className={
                          "quote-project-option" +
                          (quoteForm.projectType === type ? " is-selected" : "")
                        }
                        key={type}
                      >
                        <input
                          type="radio"
                          name="projectType"
                          value={type}
                          checked={quoteForm.projectType === type}
                          onChange={() => updateQuote("projectType", type)}
                          required
                        />
                        <span className="quote-project-number">0{index + 1}</span>
                        <span className="quote-project-name">{type}</span>
                        <span className="quote-project-check">
                          <Check size={14} />
                        </span>
                      </label>
                    ))}
                  </div>
                  {quoteForm.projectType === "Outro" && (
                    <label className="quote-field quote-other-field">
                      <span>Qual ambiente ou móvel?</span>
                      <input
                        type="text"
                        value={quoteForm.otherProject}
                        onChange={(event) => updateQuote("otherProject", event.target.value)}
                        placeholder="Ex.: escritório, home office, painel..."
                        required
                      />
                    </label>
                  )}
                  <div className="quote-form-grid">
                    <label className="quote-field">
                      <span>Tipo de imóvel</span>
                      <select
                        value={quoteForm.propertyType}
                        onChange={(event) => updateQuote("propertyType", event.target.value)}
                        required
                      >
                        <option value="" disabled>
                          Selecione uma opção
                        </option>
                        <option>Casa</option>
                        <option>Apartamento</option>
                        <option>Imóvel comercial</option>
                        <option>Outro</option>
                      </select>
                    </label>
                    <label className="quote-field">
                      <span>Em que etapa está o imóvel?</span>
                      <select
                        value={quoteForm.projectStage}
                        onChange={(event) => updateQuote("projectStage", event.target.value)}
                        required
                      >
                        <option value="" disabled>
                          Selecione uma opção
                        </option>
                        <option>Pronto para receber os móveis</option>
                        <option>Em reforma</option>
                        <option>Em construção</option>
                        <option>Ainda estou planejando</option>
                      </select>
                    </label>
                  </div>
                </fieldset>

                <fieldset className="quote-fieldset">
                  <legend>
                    <span>02</span> Onde e quando?
                  </legend>
                  <p className="quote-field-hint">
                    Esses detalhes ajudam a entender o atendimento e o planejamento.
                  </p>
                  <div className="quote-form-grid">
                    <label className="quote-field">
                      <span>Cidade</span>
                      <input
                        type="text"
                        value={quoteForm.city}
                        onChange={(event) => updateQuote("city", event.target.value)}
                        placeholder="Ex.: Goiânia"
                        autoComplete="address-level2"
                        required
                      />
                    </label>
                    <label className="quote-field">
                      <span>
                        Bairro <small>(opcional)</small>
                      </span>
                      <input
                        type="text"
                        value={quoteForm.neighborhood}
                        onChange={(event) => updateQuote("neighborhood", event.target.value)}
                        placeholder="Em qual bairro fica o imóvel?"
                        autoComplete="address-level3"
                      />
                    </label>
                    <label className="quote-field">
                      <span>
                        Medidas aproximadas <small>(opcional)</small>
                      </span>
                      <input
                        type="text"
                        value={quoteForm.dimensions}
                        onChange={(event) => updateQuote("dimensions", event.target.value)}
                        placeholder="Ex.: parede de 3 m ou ambiente de 12 m²"
                      />
                    </label>
                    <label className="quote-field">
                      <span>Quando pretende começar?</span>
                      <select
                        value={quoteForm.timeline}
                        onChange={(event) => updateQuote("timeline", event.target.value)}
                      >
                        <option>Ainda sem prazo definido</option>
                        <option>O quanto antes</option>
                        <option>Nos próximos 30 dias</option>
                        <option>Em 1 a 3 meses</option>
                        <option>Em 3 a 6 meses</option>
                        <option>Estou apenas pesquisando</option>
                      </select>
                    </label>
                    <label className="quote-field quote-field-full">
                      <span>
                        Faixa de investimento <small>(opcional)</small>
                      </span>
                      <select
                        value={quoteForm.budget}
                        onChange={(event) => updateQuote("budget", event.target.value)}
                      >
                        <option>Prefiro conversar antes</option>
                        <option>Até R$ 10 mil</option>
                        <option>De R$ 10 mil a R$ 20 mil</option>
                        <option>De R$ 20 mil a R$ 40 mil</option>
                        <option>Acima de R$ 40 mil</option>
                      </select>
                    </label>
                    <label className="quote-field quote-field-full">
                      <span>
                        Conte um pouco mais <small>(opcional)</small>
                      </span>
                      <textarea
                        rows={4}
                        value={quoteForm.details}
                        onChange={(event) => updateQuote("details", event.target.value)}
                        placeholder={
                          "O que você gostaria de guardar, organizar ou transformar? " +
                          "Tem alguma preferência de cor, acabamento ou estilo?"
                        }
                      />
                    </label>
                  </div>
                </fieldset>

                <fieldset className="quote-fieldset">
                  <legend>
                    <span>03</span> Como podemos falar com você?
                  </legend>
                  <p className="quote-field-hint">
                    Preencha seus dados para a equipe retornar sobre o orçamento.
                  </p>
                  <div className="quote-form-grid">
                    <label className="quote-field">
                      <span>Seu nome</span>
                      <input
                        type="text"
                        value={quoteForm.name}
                        onChange={(event) => updateQuote("name", event.target.value)}
                        placeholder="Como podemos chamar você?"
                        autoComplete="name"
                        required
                      />
                    </label>
                    <label className="quote-field">
                      <span>WhatsApp com DDD</span>
                      <input
                        type="tel"
                        value={quoteForm.phone}
                        onChange={(event) => updateQuote("phone", event.target.value)}
                        placeholder="(62) 99999-9999"
                        autoComplete="tel"
                        minLength={10}
                        required
                      />
                    </label>
                    <label className="quote-field quote-field-full">
                      <span>
                        E-mail <small>(opcional)</small>
                      </span>
                      <input
                        type="email"
                        value={quoteForm.email}
                        onChange={(event) => updateQuote("email", event.target.value)}
                        placeholder="voce@email.com"
                        autoComplete="email"
                      />
                    </label>
                  </div>
                </fieldset>

                <div className="quote-form-footer">
                  <p>
                    <ShieldCheck size={16} /> Ao enviar, suas informações serão encaminhadas à
                    equipe da Ambientar pelo WhatsApp.
                  </p>
                  <button className="button button-dark quote-submit" type="submit">
                    Enviar solicitação <ArrowUpRight size={18} />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <div className="floating-social-stack" aria-label="Redes sociais da Ambientar">
        <a
          className="floating-social floating-instagram"
          href="https://www.instagram.com/marcenaria_especializada/"
          target="_blank"
          rel="noreferrer"
          aria-label="Abrir Instagram da Ambientar"
        >
          <InstagramMark />
        </a>
        <a
          className="floating-social floating-whatsapp"
          href={whatsapp("Olá! Vim pelo site da Ambientar e gostaria de um orçamento.")}
          target="_blank"
          rel="noreferrer"
          aria-label="Conversar com a Ambientar pelo WhatsApp"
        >
          <WhatsAppMark />
        </a>
      </div>
    </div>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ambientar Móveis sob Medida | Móveis Planejados em Goiânia" },
      {
        name: "description",
        content:
          "Marcenaria especializada em móveis planejados sob medida em Goiânia e região. Cozinhas a partir de R$ 9.990 em até 12x. Solicite seu orçamento gratuito.",
      },
      {
        name: "keywords",
        content:
          "móveis planejados Goiânia, marcenaria sob medida Goiânia, cozinha planejada Goiânia, quarto planejado, Ambientar Móveis sob Medida",
      },
      { property: "og:title", content: "Ambientar Móveis sob Medida" },
      {
        property: "og:description",
        content:
          "Design personalizado, fabricação sob medida e montagem especializada em Goiânia e região.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});
