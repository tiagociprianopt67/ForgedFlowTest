import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronRight,
  ClipboardCheck,
  Globe2,
  Hammer,
  Languages,
  LockKeyhole,
  MapPin,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { InteractiveLight } from "./components/ui/interactive-light";
import { ShineBorder } from "./components/ui/shine-border";
import "./styles.css";

const whatsappUrl = "https://wa.me/351911538327";

const copy = {
  en: {
    nav: {
      problems: "Problems",
      included: "Included",
      process: "Process",
      contact: "Contact",
      audit: "Free Audit",
    },
    hero: {
      badge: "Flow Starter System · €400 setup + €75/month",
      headline: "Turn messy enquiries into organized jobs without losing hours to admin.",
      subheadline:
        "ForgedFlow builds a simple premium intake and WhatsApp follow-up system for builders, renovation teams, property managers, and construction operators, so serious project enquiries are captured, qualified, and organized before they reach you.",
      primary: "Request My Free Flow Audit",
      secondary: "WhatsApp Us Now",
      support: "Free audit first. We review your current enquiry flow and show where time is being lost.",
      statHours: "hours saved weekly",
      statRepliesTitle: "Faster replies",
      statRepliesText: "WhatsApp-ready intake",
      statLeadsTitle: "Cleaner leads",
      statLeadsText: "Tracked in one place",
      badges: ["Built for construction", "Renovations & property", "Site-ready WhatsApp", "Project lead tracking"],
    },
    offer: {
      name: "Flow Starter System",
      price: "€400 setup + €75/month",
      note: "Best for construction and property operators in Portugal who need every project enquiry captured, qualified, and tracked before it becomes admin noise.",
      request: "Request Audit",
      whatsapp: "WhatsApp",
      items: ["Lead intake form", "WhatsApp handoff", "Basic lead qualification", "Google Sheet or Airtable tracking", "Monthly maintenance"],
    },
    trust: {
      eyebrow: "Built for construction operators",
      title: "Designed for companies that manage projects, sites, tenants, owners, and expensive decisions.",
      cards: [
        ["Construction-first intake", "Forms and WhatsApp flows collect job type, location, urgency, budget range, and project details clearly."],
        ["Portugal-ready trust", "European Portuguese and English copy, +351 WhatsApp handoff, and RGPD-conscious data capture."],
        ["Built for busy site operators", "Practical systems for builders, renovation teams, property managers, and logistics-heavy operations."],
      ],
    },
    problems: {
      eyebrow: "Pain points",
      title: "Is this happening in your business?",
      items: [
        "Project enquiries arrive across calls, forms, and WhatsApp with no clean handoff.",
        "Owners waste time replying to people who are not serious yet.",
        "Site photos, locations, budgets, and project details get buried in messages.",
        "Follow-ups happen late, or not at all, when the week gets busy.",
      ],
    },
    benefits: {
      eyebrow: "The fix",
      title: "The Flow Starter System fixes the messy middle.",
      items: [
        ["Capture every serious enquiry", "A focused intake flow asks the right questions before the lead reaches you."],
        ["Reply faster on WhatsApp", "Turn slow manual follow-ups into clean handoffs and next steps."],
        ["See every lead clearly", "Keep names, project details, problems, and status in one simple tracker."],
      ],
    },
    included: {
      eyebrow: "What is included",
      title: "Everything needed for a cleaner enquiry system.",
      text: "Built for construction, renovation, property, real estate management, and logistics teams that need practical systems without complexity.",
      items: [
        "Website or landing page improvement",
        "Contact form and lead intake flow",
        "WhatsApp direct handoff",
        "Basic lead qualification questions",
        "Google Sheet or Airtable lead tracker",
        "Simple automation setup",
        "Monthly maintenance and small updates",
        "Support for improvements",
      ],
    },
    process: {
      eyebrow: "How it works",
      title: "Simple setup. Clear next step.",
      steps: [
        "We audit where leads and admin are leaking time",
        "We build the intake, WhatsApp handoff, and tracker",
        "We maintain the system monthly so it keeps improving",
      ],
    },
    contact: {
      eyebrow: "Free Flow Audit",
      title: "See exactly where your enquiry flow is losing time.",
      text: "The audit comes first. We review your current enquiry flow, then show how the Flow Starter System can capture, qualify, and organize serious leads.",
      offerLabel: "Main offer",
      offerNote: "No complex software. No bloated setup. Just a cleaner enquiry system.",
      success: "Opening WhatsApp with your condensed request. Tap send in WhatsApp to deliver it directly to ForgedFlow.",
    },
    form: {
      name: "Full name",
      company: "Company name",
      industry: "Industry",
      phone: "Phone number",
      email: "Email",
      problem: "Biggest problem",
      message: "Message",
      placeholder: "Tell us what your current enquiry flow looks like.",
      select: "Select one",
      submit: "Request My Free Flow Audit",
      industries: ["Construction", "Renovation", "Property Management", "Real Estate Management", "Logistics", "Other"],
      problems: ["Too many unqualified enquiries", "Slow replies", "Admin overload", "Disorganized leads", "Outdated website", "Need automation", "Other"],
    },
    sticky: {
      audit: "Free Audit",
      whatsapp: "WhatsApp",
    },
    footer: {
      slogan: "You build. We make your business flow.",
      phone: "Phone/WhatsApp: +351 911 538 327",
    },
    whatsappSummary: {
      title: "New ForgedFlow Free Flow Audit request",
      name: "Name",
      company: "Company",
      industry: "Industry",
      phone: "Phone",
      email: "Email",
      problem: "Main problem",
      condensed: "Condensed request",
      message: "Message",
      noMessage: "No extra message provided.",
      fallbackBusiness: "This business",
      fallbackProblem: "their enquiry flow",
      fallbackIndustry: "their operation",
      sentence: (company, problem, industry) => `${company} needs help with ${problem.toLowerCase()} in ${industry.toLowerCase()}.`,
    },
  },
  pt: {
    nav: {
      problems: "Problemas",
      included: "Incluído",
      process: "Processo",
      contact: "Contacto",
      audit: "Auditoria Grátis",
    },
    hero: {
      badge: "Flow Starter System · €400 instalação + €75/mês",
      headline: "Transforme pedidos de obra confusos em oportunidades organizadas sem perder horas em administração.",
      subheadline:
        "A ForgedFlow cria um sistema premium e simples de captação, qualificação e seguimento por WhatsApp para construtoras, empresas de renovação, gestores de imóveis e operações ligadas à construção em Portugal.",
      primary: "Pedir Auditoria Flow Grátis",
      secondary: "Falar no WhatsApp",
      support: "Primeiro fazemos uma auditoria gratuita. Vemos onde o seu fluxo de pedidos está a perder tempo.",
      statHours: "horas poupadas por semana",
      statRepliesTitle: "Respostas mais rápidas",
      statRepliesText: "Captação pronta para WhatsApp",
      statLeadsTitle: "Leads mais limpos",
      statLeadsText: "Tudo registado num só lugar",
      badges: ["Focado em construção", "Renovação e imóveis", "WhatsApp pronto para obra", "Registo de leads de projeto"],
    },
    offer: {
      name: "Flow Starter System",
      price: "€400 instalação + €75/mês",
      note: "Ideal para empresas de construção e gestão de imóveis em Portugal que precisam de captar, qualificar e organizar pedidos de projeto antes que virem ruído administrativo.",
      request: "Pedir Auditoria",
      whatsapp: "WhatsApp",
      items: ["Formulário de captação", "Encaminhamento para WhatsApp", "Qualificação básica de leads", "Registo em Google Sheet ou Airtable", "Manutenção mensal"],
    },
    trust: {
      eyebrow: "Criado para operações de construção",
      title: "Pensado para empresas que gerem obras, imóveis, equipas, clientes e decisões de alto valor.",
      cards: [
        ["Captação focada em obra", "Os fluxos recolhem tipo de projeto, localização, urgência, orçamento aproximado e detalhes essenciais."],
        ["Confiança para Portugal", "Copy em português europeu e inglês, WhatsApp +351 e recolha de dados pensada com atenção ao RGPD."],
        ["Feito para operadores ocupados", "Sistemas práticos para construtoras, renovação, gestores de imóveis e operações com muita coordenação."],
      ],
    },
    problems: {
      eyebrow: "Problemas comuns",
      title: "Isto está a acontecer na sua empresa?",
      items: [
        "Os pedidos de obra chegam por chamadas, formulários e WhatsApp sem um processo claro.",
        "Perde tempo a responder a pessoas que ainda não são clientes sérios.",
        "Fotos, localizações, orçamentos e detalhes de obra ficam perdidos em mensagens.",
        "Os seguimentos atrasam-se quando a semana fica cheia.",
      ],
    },
    benefits: {
      eyebrow: "A solução",
      title: "O Flow Starter System organiza o meio do processo.",
      items: [
        ["Captar pedidos sérios", "Um fluxo de entrada faz as perguntas certas antes da lead chegar até si."],
        ["Responder mais depressa no WhatsApp", "Transforme seguimentos manuais em encaminhamentos claros e próximos passos."],
        ["Ver todas as leads com clareza", "Nomes, detalhes, problemas e estado ficam num registo simples."],
      ],
    },
    included: {
      eyebrow: "O que está incluído",
      title: "Tudo o que precisa para um sistema de pedidos mais limpo.",
      text: "Pensado para empresas de construção, renovação, gestão de imóveis, gestão imobiliária e logística que precisam de sistemas práticos sem complexidade.",
      items: [
        "Melhoria do website ou landing page",
        "Formulário de contacto e captação",
        "Encaminhamento direto para WhatsApp",
        "Perguntas básicas de qualificação",
        "Registo de leads em Google Sheet ou Airtable",
        "Automação simples",
        "Manutenção mensal e pequenos ajustes",
        "Apoio para melhorias",
      ],
    },
    process: {
      eyebrow: "Como funciona",
      title: "Configuração simples. Próximo passo claro.",
      steps: [
        "Auditamos onde as leads e a administração estão a perder tempo",
        "Construímos a captação, o encaminhamento WhatsApp e o registo",
        "Mantemos o sistema mensalmente para continuar a melhorar",
      ],
    },
    contact: {
      eyebrow: "Auditoria Flow Grátis",
      title: "Veja exatamente onde o seu fluxo de pedidos está a perder tempo.",
      text: "A auditoria vem primeiro. Revemos o seu processo atual e mostramos como o Flow Starter System pode captar, qualificar e organizar leads sérias.",
      offerLabel: "Oferta principal",
      offerNote: "Sem software complexo. Sem configuração pesada. Apenas um sistema de pedidos mais limpo.",
      success: "A abrir o WhatsApp com o pedido resumido. Toque em enviar no WhatsApp para entregar a mensagem à ForgedFlow.",
    },
    form: {
      name: "Nome completo",
      company: "Nome da empresa",
      industry: "Setor",
      phone: "Telefone",
      email: "Email",
      problem: "Maior problema",
      message: "Mensagem",
      placeholder: "Conte-nos como funciona hoje o seu fluxo de pedidos.",
      select: "Selecionar",
      submit: "Pedir Auditoria Flow Grátis",
      industries: ["Construção", "Renovação", "Gestão de Imóveis", "Gestão Imobiliária", "Logística", "Outro"],
      problems: ["Muitos pedidos sem qualidade", "Respostas lentas", "Demasiada administração", "Leads desorganizadas", "Website desatualizado", "Preciso de automação", "Outro"],
    },
    sticky: {
      audit: "Auditoria Grátis",
      whatsapp: "WhatsApp",
    },
    footer: {
      slogan: "Você constrói. Nós fazemos o seu negócio fluir.",
      phone: "Telefone/WhatsApp: +351 911 538 327",
    },
    whatsappSummary: {
      title: "Novo pedido de Auditoria Flow da ForgedFlow",
      name: "Nome",
      company: "Empresa",
      industry: "Setor",
      phone: "Telefone",
      email: "Email",
      problem: "Problema principal",
      condensed: "Pedido resumido",
      message: "Mensagem",
      noMessage: "Sem mensagem adicional.",
      fallbackBusiness: "Esta empresa",
      fallbackProblem: "o fluxo de pedidos",
      fallbackIndustry: "a operação",
      sentence: (company, problem, industry) => `${company} precisa de ajuda com ${problem.toLowerCase()} no setor ${industry.toLowerCase()}.`,
    },
  },
};

function buildLeadSummary(form, lang) {
  const data = Object.fromEntries(new FormData(form).entries());
  const labels = copy[lang].whatsappSummary;
  const company = data.company || labels.fallbackBusiness;
  const problem = data.problem || labels.fallbackProblem;
  const industry = data.industry || labels.fallbackIndustry;
  const message = [
    labels.title,
    "",
    `${labels.name}: ${data.name}`,
    `${labels.company}: ${data.company}`,
    `${labels.industry}: ${data.industry}`,
    `${labels.phone}: ${data.phone}`,
    `${labels.email}: ${data.email}`,
    `${labels.problem}: ${data.problem}`,
    "",
    `${labels.condensed}:`,
    labels.sentence(company, problem, industry),
    "",
    `${labels.message}:`,
    data.message || labels.noMessage,
  ];

  return message.join("\n");
}

function FadeIn({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function AnimatedNumber() {
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true });
  const value = useMotionValue(0);
  const spring = useSpring(value, { duration: 1400, bounce: 0 });
  const rounded = useTransform(spring, (latest) => `${Math.round(latest)}+`);
  useEffect(() => {
    if (inView) value.set(10);
  }, [inView, value]);
  return <motion.span ref={ref}>{rounded}</motion.span>;
}

function Button({ href, children, variant = "primary", type = "button" }) {
  const classes =
    variant === "primary"
      ? "bg-forge-mist text-forge-black hover:shadow-[0_0_35px_rgba(215,180,106,0.32)]"
      : "border border-white/15 bg-white/[0.04] text-forge-mist hover:border-forge-gold/60 hover:bg-white/[0.07]";

  const content = (
    <motion.span
      whileHover={{ scale: 1.025 }}
      whileTap={{ scale: 0.98 }}
      className={`group inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition ${classes}`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
    </motion.span>
  );

  if (href) return <a href={href}>{content}</a>;
  return (
    <button type={type} className="appearance-none">
      {content}
    </button>
  );
}

function BlueprintBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        animate={{ backgroundPosition: ["0px 0px", "80px 80px"] }}
        transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 opacity-[0.18] blueprint-grid"
      />
      <motion.div
        animate={{ x: [0, 32, 0], y: [0, -18, 0], opacity: [0.2, 0.34, 0.2] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[8%] top-32 h-32 w-48 border border-forge-gold/25"
      />
      <motion.div
        animate={{ x: [0, -24, 0], y: [0, 20, 0], opacity: [0.15, 0.28, 0.15] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[9%] top-52 h-44 w-28 border-l border-t border-forge-bronze/35"
      />
      <motion.div
        animate={{ scaleX: [0.35, 1, 0.35], opacity: [0.08, 0.28, 0.08] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-24 left-0 h-px w-full origin-left bg-forge-gold"
      />
      <div className="construction-ruler absolute left-5 top-28 h-48 w-px opacity-50" />
      <div className="construction-ruler construction-ruler-horizontal absolute bottom-16 right-8 h-px w-56 opacity-40" />
    </div>
  );
}

function ConstructionBlueprintPanel() {
  return (
    <div className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-3">
      <div className="construction-chip">
        <span className="construction-chip-label">PROJECT TYPE</span>
        <span className="construction-chip-value">Renovation / Build</span>
      </div>
      <div className="construction-chip">
        <span className="construction-chip-label">LOCATION</span>
        <span className="construction-chip-value">Portugal · +351</span>
      </div>
      <div className="construction-chip">
        <span className="construction-chip-label">STATUS</span>
        <span className="construction-chip-value">Qualified lead</span>
      </div>
    </div>
  );
}

function LanguageToggle({ lang, setLang }) {
  const options = [
    ["en", "EN"],
    ["pt", "PT"],
  ];

  return (
    <div className="relative inline-flex items-center rounded-full border border-white/10 bg-white/[0.045] p-1 shadow-[0_0_28px_rgba(215,180,106,0.08)] backdrop-blur">
      <Languages className="ml-2 h-4 w-4 text-forge-gold" />
      <div className="relative ml-2 grid grid-cols-2">
        <motion.span
          layout
          className="absolute bottom-0 top-0 w-10 rounded-full bg-forge-gold"
          animate={{ x: lang === "en" ? 0 : 40 }}
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
        />
        {options.map(([value, label]) => (
          <button
            key={value}
            type="button"
            onClick={() => setLang(value)}
            className={`relative z-10 h-8 w-10 rounded-full text-xs font-bold transition ${lang === value ? "text-forge-black" : "text-forge-steel hover:text-forge-mist"}`}
            aria-pressed={lang === value}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

function Header({ lang, setLang, t }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-forge-black/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-4">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-md border border-forge-gold/35 bg-forge-gold/10">
            <Hammer className="h-4 w-4 text-forge-gold" />
          </span>
          <span className="font-display text-lg font-semibold tracking-wide text-forge-mist">ForgedFlow</span>
        </a>
        <div className="hidden items-center gap-7 text-sm text-forge-steel lg:flex">
          <a href="#problems" className="hover:text-forge-mist">{t.nav.problems}</a>
          <a href="#included" className="hover:text-forge-mist">{t.nav.included}</a>
          <a href="#process" className="hover:text-forge-mist">{t.nav.process}</a>
          <a href="#contact" className="hover:text-forge-mist">{t.nav.contact}</a>
        </div>
        <div className="flex items-center gap-3">
          <LanguageToggle lang={lang} setLang={setLang} />
          <a
            href="#contact"
            className="hidden rounded-md border border-forge-gold/35 px-4 py-2 text-sm font-semibold text-forge-mist transition hover:bg-forge-gold/10 sm:inline-block"
          >
            {t.nav.audit}
          </a>
        </div>
      </nav>
    </header>
  );
}

function Hero({ t }) {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden bg-forge-black pt-28">
      <BlueprintBackground />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_55%_20%,rgba(184,138,74,0.18),transparent_30%),linear-gradient(180deg,transparent,rgba(7,7,7,0.98)_88%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-12 lg:grid-cols-[1fr_0.82fr] lg:items-center">
        <motion.div initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-forge-gold/25 bg-forge-gold/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-forge-gold">
            <Sparkles className="h-3.5 w-3.5" />
            {t.hero.badge}
          </div>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-[1.05] text-forge-mist sm:text-5xl lg:text-6xl">
            {t.hero.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-forge-steel sm:text-lg">{t.hero.subheadline}</p>
          <div className="mt-7 grid max-w-2xl gap-3 text-sm text-forge-steel sm:grid-cols-3">
            <div className="rounded-md border border-white/10 bg-white/[0.035] p-4">
              <span className="block font-display text-3xl font-semibold text-forge-gold"><AnimatedNumber /></span>
              {t.hero.statHours}
            </div>
            <div className="rounded-md border border-white/10 bg-white/[0.035] p-4">
              <span className="block font-semibold text-forge-mist">{t.hero.statRepliesTitle}</span>
              {t.hero.statRepliesText}
            </div>
            <div className="rounded-md border border-white/10 bg-white/[0.035] p-4">
              <span className="block font-semibold text-forge-mist">{t.hero.statLeadsTitle}</span>
              {t.hero.statLeadsText}
            </div>
          </div>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="#contact">{t.hero.primary}</Button>
            <Button href={whatsappUrl} variant="secondary">{t.hero.secondary}</Button>
          </div>
          <p className="mt-4 text-sm text-forge-steel">{t.hero.support}</p>
          <ConstructionBlueprintPanel />
          <div className="mt-10 flex flex-wrap gap-3">
            {t.hero.badges.map((badge) => (
              <span key={badge} className="rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-sm text-forge-steel">
                {badge}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <HeroOfferCard t={t} />
        </motion.div>
      </div>
    </section>
  );
}

function HeroOfferCard({ t }) {
  return (
    <ShineBorder borderWidth={3} duration={4} gradient="demo" glow="strong" className="rounded-2xl">
      <div className="shine relative overflow-hidden rounded-2xl bg-[linear-gradient(145deg,rgba(255,255,255,0.12),rgba(255,255,255,0.028))] p-6 shadow-panel backdrop-blur">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-forge-gold to-transparent" />
        <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-forge-gold/10 blur-3xl" />
        <div className="flex items-start justify-between gap-5">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-forge-gold">{t.offer.name}</p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-tight text-forge-mist">{t.offer.price}</h2>
          </div>
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md border border-forge-gold/35 bg-forge-gold/10 text-forge-gold shadow-[0_0_28px_rgba(215,180,106,0.24)]">
            <ShieldCheck className="h-6 w-6" />
          </span>
        </div>
        <p className="mt-5 rounded-md border border-white/10 bg-forge-black/35 p-4 text-sm leading-6 text-forge-steel">{t.offer.note}</p>
        <div className="mt-6 grid gap-3">
          {t.offer.items.map((item) => (
            <div key={item} className="flex items-center gap-3 text-sm font-medium text-forge-mist">
              <Check className="h-4 w-4 shrink-0 text-forge-gold" />
              {item}
            </div>
          ))}
        </div>
        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          <Button href="#contact">{t.offer.request}</Button>
          <Button href={whatsappUrl} variant="secondary">{t.offer.whatsapp}</Button>
        </div>
      </div>
    </ShineBorder>
  );
}

function TrustSection({ t }) {
  const icons = [MapPin, LockKeyhole, Globe2];
  return (
    <Section id="trust" eyebrow={t.trust.eyebrow} title={t.trust.title}>
      <div className="grid gap-5 lg:grid-cols-3">
        {t.trust.cards.map(([title, text], index) => {
          const Icon = icons[index];
          return (
            <Card key={title} delay={index * 0.07}>
              <Icon className="mb-6 h-7 w-7 text-forge-gold" />
              <h3 className="text-xl font-semibold text-forge-mist">{title}</h3>
              <p className="mt-4 text-sm leading-6 text-forge-steel">{text}</p>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}

function ProblemSection({ t }) {
  return (
    <Section id="problems" eyebrow={t.problems.eyebrow} title={t.problems.title}>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {t.problems.items.map((problem, index) => (
          <Card key={problem} delay={index * 0.05}>
            <div className="mb-5 grid h-11 w-11 place-items-center rounded-md bg-white/[0.045] text-forge-gold">
              <ChevronRight className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold text-forge-mist">{problem}</h3>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function BenefitsSection({ t }) {
  return (
    <Section id="solution" eyebrow={t.benefits.eyebrow} title={t.benefits.title}>
      <div className="grid gap-5 lg:grid-cols-3">
        {t.benefits.items.map(([title, text], index) => (
          <Card key={title} delay={index * 0.07}>
            <ClipboardCheck className="mb-6 h-7 w-7 text-forge-gold" />
            <h3 className="text-xl font-semibold text-forge-mist">{title}</h3>
            <p className="mt-4 text-sm leading-6 text-forge-steel">{text}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function IncludedSection({ t }) {
  return (
    <Section id="included" eyebrow={t.included.eyebrow} title={t.included.title}>
      <FadeIn>
        <ShineBorder borderWidth={2} duration={5} gradient="forge" glow="soft" className="rounded-2xl">
          <div className="grid gap-8 rounded-xl bg-white/[0.035] p-6 shadow-panel lg:grid-cols-[0.82fr_1.18fr] lg:p-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-forge-gold">{t.offer.name}</p>
              <h3 className="mt-3 font-display text-4xl font-semibold text-forge-mist">{t.offer.price}</h3>
              <p className="mt-5 text-sm leading-7 text-forge-steel">{t.included.text}</p>
              <div className="mt-7">
                <Button href="#contact">{t.hero.primary}</Button>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {t.included.items.map((item) => (
                <div key={item} className="flex gap-3 rounded-md border border-white/10 bg-forge-black/30 p-4 text-sm text-forge-steel">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-forge-gold" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </ShineBorder>
      </FadeIn>
    </Section>
  );
}

function HowItWorks({ t }) {
  return (
    <Section id="process" eyebrow={t.process.eyebrow} title={t.process.title}>
      <div className="grid gap-5 lg:grid-cols-3">
        {t.process.steps.map((step, index) => (
          <FadeIn key={step} delay={index * 0.11}>
            <motion.div whileHover={{ y: -8 }} className="h-full rounded-md border border-white/10 bg-white/[0.035] p-6 transition hover:border-forge-gold/35 hover:shadow-bronze">
              <p className="mb-8 text-sm font-semibold uppercase tracking-[0.18em] text-forge-gold">Step {index + 1}</p>
              <h3 className="text-xl font-semibold leading-7 text-forge-mist">{step}</h3>
            </motion.div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}

function ContactSection({ lang, t }) {
  const [submitted, setSubmitted] = useState(false);
  const fields = useMemo(() => t.form, [t]);

  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/10 bg-forge-black px-5 py-24">
      <BlueprintBackground />
      <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-forge-gold">{t.contact.eyebrow}</p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-forge-mist sm:text-5xl">{t.contact.title}</h2>
          <p className="mt-5 max-w-xl leading-8 text-forge-steel">{t.contact.text}</p>
          <div className="mt-7 rounded-lg border border-forge-gold/30 bg-forge-gold/10 p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-forge-gold">{t.contact.offerLabel}</p>
            <p className="mt-2 font-display text-3xl font-semibold text-forge-mist">{t.offer.price}</p>
            <p className="mt-3 text-sm leading-6 text-forge-steel">{t.contact.offerNote}</p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#contact">{t.hero.primary}</Button>
            <Button href={whatsappUrl} variant="secondary">{t.hero.secondary}</Button>
          </div>
        </FadeIn>

        <FadeIn delay={0.12}>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const summary = buildLeadSummary(event.currentTarget, lang);
              const whatsappMessageUrl = `${whatsappUrl}?text=${encodeURIComponent(summary)}`;
              setSubmitted(true);
              window.setTimeout(() => {
                window.location.href = whatsappMessageUrl;
              }, 150);
            }}
            className="rounded-lg border border-white/10 bg-white/[0.045] p-5 shadow-panel backdrop-blur sm:p-7"
          >
            {submitted && (
              <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="mb-5 rounded-md border border-forge-gold/35 bg-forge-gold/10 p-4 text-sm leading-6 text-forge-mist">
                {t.contact.success}
              </motion.div>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={fields.name} name="name" />
              <Field label={fields.company} name="company" />
              <Select label={fields.industry} name="industry" options={fields.industries} placeholder={fields.select} />
              <Field label={fields.phone} name="phone" type="tel" />
              <Field label={fields.email} name="email" type="email" />
              <Select label={fields.problem} name="problem" options={fields.problems} placeholder={fields.select} />
            </div>
            <label className="mt-4 block">
              <span className="mb-2 block text-sm font-medium text-forge-mist">{fields.message}</span>
              <textarea name="message" rows="5" className="premium-input resize-none" placeholder={fields.placeholder} />
            </label>
            <div className="mt-6">
              <Button type="submit">{fields.submit}</Button>
            </div>
          </form>
        </FadeIn>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text" }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-forge-mist">{label}</span>
      <input className="premium-input" name={name} type={type} required />
    </label>
  );
}

function Select({ label, name, options, placeholder }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-forge-mist">{label}</span>
      <select className="premium-input" name={name} required defaultValue="">
        <option value="" disabled>{placeholder}</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="border-t border-white/10 bg-forge-black px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="mb-12 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-forge-gold">{eyebrow}</p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-forge-mist sm:text-5xl">{title}</h2>
        </FadeIn>
        {children}
      </div>
    </section>
  );
}

function StickyOfferBar({ t }) {
  return (
    <div className="fixed bottom-4 left-4 right-24 z-40 rounded-lg border border-forge-gold/25 bg-forge-black/90 p-3 shadow-panel backdrop-blur-xl md:left-1/2 md:right-auto md:w-[680px] md:-translate-x-1/2">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-forge-gold">{t.offer.name}</p>
          <p className="text-sm font-semibold text-forge-mist">{t.offer.price}</p>
        </div>
        <div className="flex gap-2">
          <a href="#contact" className="rounded-md bg-forge-mist px-4 py-2 text-xs font-semibold text-forge-black transition hover:shadow-[0_0_30px_rgba(215,180,106,0.28)]">
            {t.sticky.audit}
          </a>
          <a href={whatsappUrl} className="hidden rounded-md border border-white/15 px-4 py-2 text-xs font-semibold text-forge-mist transition hover:border-forge-gold/60 sm:inline-block">
            {t.sticky.whatsapp}
          </a>
        </div>
      </div>
    </div>
  );
}

function Card({ children, delay = 0 }) {
  return (
    <FadeIn delay={delay}>
      <motion.div
        whileHover={{ y: -7, boxShadow: "0 0 38px rgba(184, 138, 74, 0.14)" }}
        transition={{ duration: 0.25 }}
        className="h-full rounded-md border border-white/10 bg-white/[0.035] p-6 transition-colors hover:border-forge-gold/35"
      >
        {children}
      </motion.div>
    </FadeIn>
  );
}

function FloatingWhatsapp() {
  return (
    <motion.a
      href={whatsappUrl}
      aria-label="Message ForgedFlow on WhatsApp"
      animate={{ scale: [1, 1.06, 1] }}
      transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_0_35px_rgba(37,211,102,0.35)]"
    >
      <MessageCircle className="h-6 w-6" />
    </motion.a>
  );
}

function Footer({ t }) {
  return (
    <footer className="border-t border-white/10 bg-forge-black px-5 py-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 text-sm text-forge-steel md:flex-row md:items-center">
        <div>
          <p className="font-display text-lg font-semibold text-forge-mist">ForgedFlow</p>
          <p className="mt-1">{t.footer.slogan}</p>
        </div>
        <a href={whatsappUrl} className="inline-flex items-center gap-2 text-forge-mist hover:text-forge-gold">
          <PhoneCall className="h-4 w-4" />
          {t.footer.phone}
        </a>
      </div>
    </footer>
  );
}

function App() {
  const [lang, setLang] = useState("pt");
  const t = copy[lang];

  return (
    <>
      <Header lang={lang} setLang={setLang} t={t} />
      <div className="pointer-events-none fixed inset-0 z-[1] opacity-30 mix-blend-screen">
        <InteractiveLight shineColor="#d7b46a" lampHeight="9vh" lampWidth="9vh" transitionDuration={700} />
      </div>
      <main>
        <Hero t={t} />
        <TrustSection t={t} />
        <ProblemSection t={t} />
        <BenefitsSection t={t} />
        <IncludedSection t={t} />
        <HowItWorks t={t} />
        <ContactSection lang={lang} t={t} />
      </main>
      <Footer t={t} />
      <StickyOfferBar t={t} />
      <FloatingWhatsapp />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
