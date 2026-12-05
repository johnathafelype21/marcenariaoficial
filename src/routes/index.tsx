import { useEffect, useState } from "react";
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
    image:
      "https://images.unsplash.com/photo-1763485956310-55f3c0e822d5?auto=format&fit=crop&w=1100&q=85",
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
      "É simples: clique em um dos botões de WhatsApp e conte um pouco sobre o ambiente. Você pode enviar medidas aproximadas ou a planta do imóvel para iniciar a avaliação. O orçamento inicial é gratuito.",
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

function WhatsAppMark() {
  return (
    <svg
      viewBox="0 0 32 32"
      width="25"
      height="25"
      aria-hidden="true"
      fill="none"
    >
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
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      aria-hidden="true"
      fill="none"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.5" cy="6.7" r="1.1" fill="currentColor" />
    </svg>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 28);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal"),
    );
    const motionPreference = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    );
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
        const isAlreadyInView =
          element.getBoundingClientRect().top < window.innerHeight * 0.92;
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
    const motionPreference = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    );
    const parallaxImage = document.querySelector<HTMLImageElement>(
      ".intro-parallax img",
    );
    let frame = 0;
    let reducedMotion = motionPreference?.matches ?? false;

    const clearParallax = () => {
      root.style.setProperty("--hero-shift", "0px");
      root.style.setProperty("--scroll-progress", "0");
      root.style.setProperty("--intro-parallax-x", "0px");
      root.style.setProperty("--intro-parallax-y", "0px");
      root.style.setProperty("--intro-parallax-scale", "1.08");
    };

    const update = () => {
      if (reducedMotion || frame) return;

      frame = window.requestAnimationFrame(() => {
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        const scrollProgress =
          maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0;
        root.style.setProperty("--scroll-progress", String(scrollProgress));
        root.style.setProperty(
          "--hero-shift",
          `${Math.min(window.scrollY * 0.12, 92)}px`,
        );

        const bounds = parallaxImage?.parentElement?.getBoundingClientRect();
        if (bounds) {
          const sectionProgress = Math.max(
            0,
            Math.min(
              1,
              (window.innerHeight - bounds.top) /
                (window.innerHeight + bounds.height),
            ),
          );
          const maxShift =
            window.innerWidth <= 600 ? 42 : window.innerWidth <= 900 ? 64 : 88;
          const horizontalOffset = (0.5 - sectionProgress) * maxShift * 2;
          const verticalOffset = (0.5 - sectionProgress) * -20;

          root.style.setProperty(
            "--intro-parallax-x",
            `${horizontalOffset.toFixed(2)}px`,
          );
          root.style.setProperty(
            "--intro-parallax-y",
            `${verticalOffset.toFixed(2)}px`,
          );
          root.style.setProperty("--intro-parallax-scale", "1.08");
        }

        frame = 0;
      });
    };

    const syncMotionPreference = () => {
      reducedMotion = motionPreference?.matches ?? false;
      if (reducedMotion) {
        if (frame) window.cancelAnimationFrame(frame);
        frame = 0;
        clearParallax();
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
      root.style.removeProperty("--hero-shift");
      root.style.removeProperty("--scroll-progress");
      root.style.removeProperty("--intro-parallax-x");
      root.style.removeProperty("--intro-parallax-y");
      root.style.removeProperty("--intro-parallax-scale");
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <div className="scroll-progress" aria-hidden="true" />

      <header className={"site-header" + (scrolled ? " is-scrolled" : "")}>
        <div className="header-inner">
          <a className="brand" href="#inicio" aria-label="Ambientar — início">
            <span className="brand-symbol" aria-hidden="true">
              <span />
              <span />
            </span>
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
          <a
            className="header-cta"
            href={whatsapp("Olá! Quero solicitar um orçamento gratuito.")}
            target="_blank"
            rel="noreferrer"
          >
            <span>Orçamento grátis</span>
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
        <nav
          className={"mobile-nav" + (menuOpen ? " is-open" : "")}
          aria-label="Navegação mobile"
        >
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
              <ArrowUpRight size={16} />
            </a>
          ))}
          <a
            className="mobile-nav-cta"
            href={whatsapp("Olá! Quero solicitar um orçamento gratuito.")}
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            Solicitar orçamento <ArrowUpRight size={17} />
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
                <a
                  className="button button-light"
                  href={whatsapp(
                    "Olá! Quero conversar sobre um projeto de móveis planejados.",
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  Solicitar orçamento grátis <ArrowUpRight size={18} />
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
                Armários, gavetas, painéis, nichos e bancadas podem transformar
                cada centímetro da casa em espaço útil. É a marcenaria que se
                adapta ao imóvel — nunca o contrário.
              </p>
              <p>
                Na Ambientar, os móveis são planejados de acordo com as medidas,
                a rotina e o estilo de cada cliente, com atenção à distribuição
                interna, aos acabamentos e à integração com o ambiente.
              </p>
              <a className="underlined-link" href="#processo">
                Conheça nosso processo <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
          <div className="container intro-image-wrap intro-parallax reveal">
            <img
              src="https://images.unsplash.com/photo-1755288556391-c4911fa13627?auto=format&fit=crop&w=2000&q=88"
              alt="Sala de estar com mobiliário em madeira e painel planejado, fotografada para um projeto de marcenaria"
              loading="lazy"
              decoding="async"
            />
            <div className="image-caption">
              <span>01 / 04</span>
              <span>Marcenaria planejada integrada ao ambiente.</span>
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
                Referências visuais de cozinhas, closets e gabinetes com
                armários e soluções de armazenamento sob medida.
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
                  src="https://images.unsplash.com/photo-1763485956310-55f3c0e822d5?auto=format&fit=crop&w=1000&q=85"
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
                Soluções sob medida para diferentes momentos da sua casa.
                Descubra o que podemos criar juntos.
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
                    <img
                      src={service.image}
                      alt={service.alt}
                      loading="lazy"
                      decoding="async"
                    />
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
                Você acompanha cada etapa com clareza para transformar sua ideia
                em um ambiente planejado para viver.
              </p>
            </div>
            <div className="process-grid">
              {steps.map((step, index) => {
                const StepIcon = step.icon;
                return (
                  <article
                    className={
                      "process-card reveal reveal-delay-" + (index % 3)
                    }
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
              <span>
                Planejamento personalizado, do início à instalação final.
              </span>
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
                Um projeto de cozinha sob medida começa entendendo seu espaço,
                seus hábitos e o que realmente importa na sua rotina.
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
                <span className="offer-price-foot">
                  ORÇAMENTO GRATUITO VIA WHATSAPP
                </span>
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
                Reunimos algumas respostas para ajudar você a dar o primeiro
                passo com mais tranquilidade.
              </p>
              <a
                className="underlined-link"
                href={whatsapp(
                  "Olá! Tenho uma dúvida sobre móveis planejados.",
                )}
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
                  <div
                    className={"faq-item" + (open ? " is-open" : "")}
                    key={faq.question}
                  >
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
                    <div
                      className="faq-panel"
                      id={"faq-answer-" + index}
                      aria-hidden={!open}
                    >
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
                Conte sua ideia para a gente. O primeiro orçamento é gratuito e
                pode ser iniciado diretamente pelo WhatsApp.
              </p>
              <a
                className="button button-light"
                href={whatsapp(
                  "Olá! Quero solicitar um orçamento gratuito para móveis sob medida.",
                )}
                target="_blank"
                rel="noreferrer"
              >
                Conversar pelo WhatsApp <ArrowUpRight size={18} />
              </a>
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
              <span className="brand-symbol" aria-hidden="true">
                <span />
                <span />
              </span>
              <span className="brand-copy">
                <strong>ambientar</strong>
                <small>MÓVEIS SOB MEDIDA</small>
              </span>
            </a>
            <p>
              Móveis planejados que respeitam o seu espaço e valorizam a sua
              maneira de viver.
            </p>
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
            <span className="footer-availability">
              Orçamento inicial gratuito
            </span>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Ambientar Móveis sob Medida.</span>
          <span>Feito para viver melhor.</span>
          <a href="#inicio">Voltar ao topo ↑</a>
        </div>
      </footer>

      <div
        className="floating-social-stack"
        aria-label="Redes sociais da Ambientar"
      >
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
          href={whatsapp(
            "Olá! Vim pelo site da Ambientar e gostaria de um orçamento.",
          )}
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
