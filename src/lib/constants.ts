export const BUSINESS = {
  name: "Studio 420 Hairstyle",
  tagline: "Visagismo masculino & cortes de excelência",
  phone: "+554199315170",
  phoneDisplay: "+55 41 9931-5170",
  email: "studio420hairstyle@gmail.com",
  address: "R. Neusa Gusso, 420 - Campo de Santana",
  city: "Curitiba - PR, 81490-460",
  country: "Brasil",
  instagram: "https://www.instagram.com/studio420hairstyle/",
  threads: "https://www.threads.com/@studio420hairstyle",
  whatsapp: "https://wa.me/554199315170",
  visagistaId: "CBV-79540",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=R.+Neusa+Gusso,+420+-+Campo+de+Santana,+Curitiba+-+PR,+81490-460",
} as const;

export const NAV_LINKS = [
  { href: "#inicio", label: "Início" },
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Serviços" },
  { href: "#videos", label: "Vídeos" },
  { href: "#curso", label: "Curso" },
  { href: "#agendamento", label: "Agendar" },
  { href: "#contato", label: "Contato" },
] as const;

export const SERVICES = [
  {
    id: "corte-masculino",
    title: "Corte Masculino",
    description:
      "Cortes personalizados com análise de visagismo para valorizar seu estilo e formato de rosto.",
    duration: 45,
    price: "A partir de R$ 80",
    icon: "scissors",
  },
  {
    id: "barba",
    title: "Barba & Acabamento",
    description:
      "Modelagem, alinhamento e tratamento completo para um visual impecável.",
    duration: 30,
    price: "A partir de R$ 50",
    icon: "sparkles",
  },
  {
    id: "combo",
    title: "Combo Corte + Barba",
    description:
      "Experiência completa com atendimento exclusivo e personalizado.",
    duration: 75,
    price: "A partir de R$ 120",
    icon: "crown",
  },
  {
    id: "visagismo",
    title: "Consultoria de Visagismo",
    description:
      "Análise profissional do formato do rosto para definir o corte ideal — certificado CBV-79540.",
    duration: 30,
    price: "Sob consulta",
    icon: "brain",
  },
] as const;

export const CERTIFICATES = [
  "Visagista Profissional — CBV-79540",
  "Especialista em Cortes Masculinos",
  "Técnicas Avançadas de Barbearia",
  "Colorimetria & Texturização",
] as const;

export const HAIRCUT_VIDEOS = [
  {
    id: "fade-degrade",
    title: "Fade & Degradê Perfeito",
    description: "Técnicas para um degradê limpo e natural.",
    thumbnail: "/videos/fade.jpg",
    youtubeId: "dQw4w9WgXcQ",
    category: "cortes",
  },
  {
    id: "corte-classico",
    title: "Corte Clássico Masculino",
    description: "O atemporal que nunca sai de moda.",
    thumbnail: "/videos/classico.jpg",
    youtubeId: "dQw4w9WgXcQ",
    category: "cortes",
  },
  {
    id: "texturizado",
    title: "Corte Texturizado Moderno",
    description: "Volume, movimento e personalidade.",
    thumbnail: "/videos/texturizado.jpg",
    youtubeId: "dQw4w9WgXcQ",
    category: "cortes",
  },
] as const;

export const COURSE_VIDEOS = [
  {
    id: "intro-visagismo",
    title: "Introdução ao Visagismo Masculino",
    description: "Fundamentos para analisar formatos de rosto.",
    thumbnail: "/videos/visagismo.jpg",
    youtubeId: "dQw4w9WgXcQ",
    locked: true,
  },
  {
    id: "tecnicas-tesoura",
    title: "Técnicas com Tesoura",
    description: "Domine os movimentos essenciais do profissional.",
    thumbnail: "/videos/tesoura.jpg",
    youtubeId: "dQw4w9WgXcQ",
    locked: true,
  },
  {
    id: "acabamento-pro",
    title: "Acabamento Profissional",
    description: "Detalhes que fazem a diferença no resultado final.",
    thumbnail: "/videos/acabamento.jpg",
    youtubeId: "dQw4w9WgXcQ",
    locked: true,
  },
] as const;

export const BUSINESS_HOURS = {
  monday: { open: "09:00", close: "19:00", enabled: true },
  tuesday: { open: "09:00", close: "19:00", enabled: true },
  wednesday: { open: "09:00", close: "19:00", enabled: true },
  thursday: { open: "09:00", close: "19:00", enabled: true },
  friday: { open: "09:00", close: "19:00", enabled: true },
  saturday: { open: "08:00", close: "17:00", enabled: true },
  sunday: { open: "00:00", close: "00:00", enabled: false },
} as const;

export const SLOT_INTERVAL_MINUTES = 30;
