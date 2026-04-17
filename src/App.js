import React, { useState, useEffect, useCallback } from "react";
import {
  BookOpen,
  Target,
  Calendar,
  DollarSign,
  Clock,
  CheckCircle2,
  Circle,
  ChevronRight,
  AlertTriangle,
  TrendingUp,
  Zap,
  Brain,
  Code,
  Send,
  BarChart3,
  Shield,
  Flame,
  Trophy,
  ArrowUpRight,
  Lock,
  Play,
  RotateCcw,
  Dumbbell,
  Heart,
  Activity,
  Timer,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

/* ══════════════════════════════════════════
   STYLE SYSTEM
   ══════════════════════════════════════════ */
const T = {
  bg: "#080b14",
  bgCard: "#0d1120",
  border: "rgba(99,102,241,0.1)",
  text: "#e2e8f0",
  textMuted: "#64748b",
  textDim: "#475569",
  cyan: "#06b6d4",
  purple: "#8b5cf6",
  amber: "#f59e0b",
  green: "#10b981",
  red: "#ef4444",
  pink: "#e11d48",
  grad: "linear-gradient(135deg,#06b6d4,#8b5cf6)",
};
const mono = "'JetBrains Mono','Fira Code',monospace";
const sans = "'Manrope','Segoe UI',system-ui,sans-serif";
const bCard = {
  background: T.bgCard,
  border: `1px solid ${T.border}`,
  borderRadius: 14,
  padding: 20,
  marginBottom: 14,
};

/* ══════════════════════════════════════════
   STUDY PLAN — synced with actual course + sources
   ══════════════════════════════════════════ */
const SOURCES = {
  podcasts: [
    {
      name: "Hipsters.tech (Alura)",
      url: "https://open.spotify.com/show/2p0Vx75OmfsXktyLBuLuSf",
      desc: "Episódios sobre REST, APIs, arquitetura",
    },
    {
      name: "DevNaEstrada",
      url: "https://open.spotify.com/show/29elAXfHuEOJiErzCZHxCp",
      desc: "Carreira dev, mercado, tecnologias",
    },
    {
      name: "FalaDev (Rocketseat)",
      url: "https://open.spotify.com/show/3TNsKUGlP9YbV1pgy3ACrW",
      desc: "Node.js, APIs, backend",
    },
  ],
  instagram: [
    {
      name: "@terminaldeinformacao",
      url: "https://instagram.com/terminaldeinformacao",
      desc: "ADVPL, Protheus, REST — referência direta",
    },
    {
      name: "@rfbsistemas",
      url: "https://instagram.com/rfbsistemas",
      desc: "Protheus, PO-UI, TL++, REST",
    },
    {
      name: "@filipedev_",
      url: "https://instagram.com/filipedev_",
      desc: "Node.js, APIs, carreira dev",
    },
    {
      name: "@dicasdedev",
      url: "https://instagram.com/dicasdedev",
      desc: "Dicas rápidas de dev, HTTP, REST",
    },
  ],
  youtube: [
    {
      name: "Terminal de Informação",
      url: "https://youtube.com/TerminalDeInformacao",
      desc: "FWRest, WSRESTFUL, ADVPL — aulas práticas",
    },
    {
      name: "RFB Sistemas",
      url: "https://youtube.com/@rfbsistemas",
      desc: "REST no Protheus, PO-UI",
    },
  ],
};

const STUDY_PLAN = [
  {
    week: 1,
    range: "14–20 abr",
    theme: "Fundamentos REST + cURL",
    sessions: [
      {
        day: "TER 15/04",
        time: "20:30–22:00",
        min: 90,
        done: true,
        course: "REST/RESTful — Jackson Pires",
        section: "Aulas 1–5 · REST, Resource, URI/URL, Representações",
        content: "6 constraints REST, Resource=substantivo/plural, JSON vs XML",
        practice:
          "Mapear 5 recursos Protheus (SRA,CTT,RFO,SRJ,SQ3) para URIs REST com JSON de exemplo",
        deliverable: "rest-recursos-protheus.md",
      },
      {
        day: "QUI 17/04",
        time: "20:30–22:00",
        min: 90,
        done: true,
        course: "REST/RESTful — Jackson Pires",
        section: "Aulas 6–7 · REST vs SOAP, cURL",
        content:
          "REST=arquitetural vs SOAP=protocolo. Flags cURL: -H,-d,-i,-I,-X,-v,-u",
        practice:
          "3 comandos cURL no terminal (GET json, HEAD only, verbose) + tabela REST vs SOAP",
        deliverable: "curl-primeiros-testes.md",
      },
    ],
  },
  {
    week: 2,
    range: "21–27 abr",
    theme: "Verbos HTTP + Postman primeiras chamadas",
    sessions: [
      {
        day: "TER 22/04",
        time: "20:30–22:00",
        min: 90,
        course: "REST/RESTful — Jackson Pires",
        section:
          "Aulas 8–10 · Resposta HTTP, Verbos (GET/POST/PUT/PATCH/DELETE)",
        content:
          "Estrutura resposta HTTP. Idempotência. Safe methods. HTTP 1.0 vs 1.1.",
        practice:
          "INSTALAR Postman. Collection 'REST-Study'. 5 requests: GET,POST,PUT,PATCH,DELETE em jsonplaceholder",
        deliverable: "Collection com 5 requests + anotações",
      },
      {
        day: "QUI 24/04",
        time: "20:30–22:00",
        min: 90,
        course: "REST/RESTful — Jackson Pires",
        section: "Aulas 11–13 · Richardson (4 níveis), HATEOAS",
        content: "Nível 0 POX → Nível 3 HATEOAS. Environments no Postman.",
        practice:
          "DELETE+GET sequencial. Classificar JSONPlaceholder no modelo Richardson. Criar environments com {{base_url}}",
        deliverable: "richardson-analise.md + environments configurados",
      },
    ],
  },
  {
    week: 3,
    range: "28 abr–04 mai",
    theme: "Status Codes + Content Negotiation",
    sessions: [
      {
        day: "TER 29/04",
        time: "20:30–22:00",
        min: 90,
        course: "REST/RESTful — Jackson Pires",
        section: "Aulas 14–18 · Idempotência, Status Codes, erros",
        content: "200,201,204,400,404,405,406,410,500. Safe vs idempotent.",
        practice:
          "Forçar erros no Postman (404,405). Testar idempotência (DELETE 2x). Tabela status→Protheus",
        deliverable: "status-codes-referencia.md",
      },
      {
        day: "QUI 01/05",
        time: "20:30–22:00",
        min: 90,
        course: "REST/RESTful — Jackson Pires",
        section:
          "Aulas 19–22 · Content-Type, Accept, Versionamento, Cache, ETag",
        content:
          "Content-Type vs Accept. Media Types. Versionamento path/header/query. ETag.",
        practice:
          "Headers Accept json/xml no Postman. Cache com httpbin.org/cache. Pre-request script timestamp",
        deliverable: "3 requests cache + pre-request script",
      },
    ],
  },
  {
    week: 4,
    range: "05–11 mai",
    theme: "Auth + Swagger + FWRest discovery",
    sessions: [
      {
        day: "TER 06/05",
        time: "20:30–22:00",
        min: 90,
        course: "REST/RESTful — Jackson Pires",
        section: "Aulas 23–27 · Basic Auth, API Key, OAuth 2.0, JWT",
        content: "Authorization header base64. Token vs JWT. Stateless auth.",
        practice:
          "Basic Auth httpbin. API Key teste. Anotar diferenças para contexto Protheus",
        deliverable: "Collection 'Auth-Tests' + auth-protheus.md",
      },
      {
        day: "QUI 08/05",
        time: "20:30–22:00",
        min: 90,
        course: "REST/RESTful — Jackson Pires + ADVPL",
        section: "Módulo 2 Swagger + Discovery FWRest",
        content:
          "OpenAPI spec, paths, schemas. FWRest():New(), Get(), GetResult().",
        practice:
          "Swagger Editor: spec 'Benefícios' c/ GET+POST. Buscar FWRest em fontes .prw do ambiente",
        deliverable: "beneficios-api-spec.yaml + fwrest-discovery.md",
      },
    ],
  },
  {
    week: 5,
    range: "12–18 mai",
    theme: "Postman Tests + FWRest GET no Protheus",
    sessions: [
      {
        day: "TER 13/05",
        time: "20:30–22:00",
        min: 90,
        course: "Postman Do Zero ao Avançado",
        section: "Testes Automatizados + Collection Runner",
        content: "pm.test(), assertions status/body/headers, Runner",
        practice:
          "5+ testes na collection REST-Study. Rodar Runner. Screenshot resultado",
        deliverable: "Collection com testes passando no Runner",
      },
      {
        day: "QUI 15/05",
        time: "20:30–22:00",
        min: 90,
        course: "Hands-on ADVPL",
        section: "FWRest GET: consumir ViaCEP",
        content:
          "FWRest():New(), SetPath(), Get(), JsonObject():FromJson(), GetJsonObject()",
        practice:
          "User Function zViaCep() — consultar CEP, parsear JSON, FWAlertInfo logradouro",
        deliverable: "zViaCep.prw compilado e funcionando",
      },
    ],
  },
  {
    week: 6,
    range: "19–25 mai",
    theme: "FWRest POST + WSRESTFUL + Portfolio",
    sessions: [
      {
        day: "TER 20/05",
        time: "20:30–22:00",
        min: 90,
        course: "Hands-on ADVPL",
        section: "FWRest POST + JsonObject",
        content:
          "oJson['campo']:=val. ToJson(). Post(aHeader,cBody). GetResultCode().",
        practice:
          "User Function zPostTest() — POST httpbin.org/post c/ payload RFO. Tratar erro.",
        deliverable: "zPostTest.prw + log envio/resposta",
      },
      {
        day: "QUI 22/05",
        time: "20:30–22:00",
        min: 90,
        course: "Hands-on ADVPL",
        section: "WSRESTFUL + documentação final",
        content:
          "WSRESTFUL, WSMETHOD GET, SetResponse(), RESTFul.ch. Reiniciar AppServer.",
        practice:
          "WS 'zWSBenef' GET /get_all lendo RFO → JSON. Testar Postman. Criar fase0-portfolio.md",
        deliverable: "zWSBenef.prw + fase0-portfolio.md completo",
      },
    ],
    bonus: "MARCO: Fase 0 concluída.",
  },
];

/* ══════════════════════════════════════════
   TRAINING — ABCD Adaptive
   A=Peito+Tri B=Costas+Bi C=Pernas D=Ombros+Core
   5 dias: A-B-C-D-Core/Func
   Se faltar dia: rota ABC (merge D em A e B)
   ══════════════════════════════════════════ */
const TRAIN_FULL = [
  {
    day: "SEG",
    letter: "A",
    group: "Peito + Tríceps",
    emoji: "🫁",
    hasCardio: false,
    jiu: true,
    dur: "50–60min",
    int: "Moderada-Alta",
    note: "Push de manhã, grappling à noite. Conflito mínimo com jiu.",
    ex: [
      {
        n: "Supino reto barra/halter",
        s: "4×8-10",
        r: "75s",
        muscle: "peitoral",
      },
      {
        n: "Supino inclinado halter",
        s: "3×10-12",
        r: "60s",
        muscle: "peitoral sup",
      },
      { n: "Crucifixo máquina", s: "3×12-15", r: "45s", muscle: "peitoral" },
      { n: "Cross-over polia", s: "3×12-15", r: "45s", muscle: "peitoral" },
      { n: "Tríceps pulley corda", s: "3×12-15", r: "45s", muscle: "tríceps" },
      { n: "Tríceps francês", s: "3×10-12", r: "45s", muscle: "tríceps" },
    ],
  },
  {
    day: "TER",
    letter: "B",
    group: "Costas + Bíceps + Cardio",
    emoji: "🦅",
    hasCardio: true,
    cardio: "25min esteira incl. 4-6% / bike moderada — zona 2",
    jiu: false,
    dur: "60–70min",
    int: "Alta + Cardio moderado",
    note: "Sem jiu. Cardio obrigatório pro HDL 25. Zona 2 = conseguir conversar.",
    ex: [
      { n: "Puxada frontal aberta", s: "4×10-12", r: "60s", muscle: "dorsal" },
      { n: "Remada curvada barra", s: "4×8-10", r: "60s", muscle: "dorsal" },
      {
        n: "Remada unilateral halter",
        s: "3×10-12",
        r: "60s",
        muscle: "dorsal",
      },
      { n: "Pulldown corda", s: "3×12-15", r: "45s", muscle: "dorsal" },
      { n: "Rosca direta barra", s: "3×10-12", r: "45s", muscle: "bíceps" },
      { n: "Rosca martelo", s: "3×10-12", r: "45s", muscle: "bíceps" },
      { n: "⟶ CARDIO 25min zona 2", s: "—", r: "—", muscle: "cardio" },
    ],
  },
  {
    day: "QUA",
    letter: "C",
    group: "Pernas completo",
    emoji: "🦵",
    hasCardio: false,
    jiu: true,
    dur: "50–60min",
    int: "Alta",
    note: "Pernas de manhã, jiu à noite. 15h de gap = ok. Evitar volume extremo.",
    ex: [
      {
        n: "Agachamento livre/Smith",
        s: "4×8-10",
        r: "90s",
        muscle: "quadríceps",
      },
      { n: "Leg press 45°", s: "4×10-12", r: "75s", muscle: "quadríceps" },
      { n: "Cadeira extensora", s: "3×12-15", r: "60s", muscle: "quadríceps" },
      { n: "Mesa flexora", s: "3×12-15", r: "60s", muscle: "posterior" },
      { n: "Panturrilha Smith", s: "4×15-20", r: "45s", muscle: "panturrilha" },
      { n: "Stiff c/ halter", s: "3×10-12", r: "60s", muscle: "posterior" },
    ],
  },
  {
    day: "QUI",
    letter: "D",
    group: "Ombros + Trapézio + Cardio",
    emoji: "🏔️",
    hasCardio: true,
    cardio: "25min elíptico / bike resistência moderada — zona 2",
    jiu: false,
    dur: "55–65min",
    int: "Moderada + Cardio",
    note: "Ombro volume moderado — preservar articulação pro jiu de sexta.",
    ex: [
      {
        n: "Desenvolvimento halter sentado",
        s: "4×10-12",
        r: "60s",
        muscle: "deltóide",
      },
      { n: "Elevação lateral", s: "4×12-15", r: "45s", muscle: "deltóide lat" },
      {
        n: "Elevação frontal alternada",
        s: "3×12-15",
        r: "45s",
        muscle: "deltóide ant",
      },
      { n: "Face pull polia", s: "3×15-20", r: "45s", muscle: "deltóide post" },
      { n: "Encolhimento halter", s: "3×12-15", r: "45s", muscle: "trapézio" },
      { n: "⟶ CARDIO 25min zona 2", s: "—", r: "—", muscle: "cardio" },
    ],
  },
  {
    day: "SEX",
    letter: "—",
    group: "Core + Funcional Leve",
    emoji: "🧘",
    hasCardio: false,
    jiu: true,
    dur: "35–45min",
    int: "Leve-Moderada",
    note: "Preservar energia pro último jiu da semana. Core fortalece guarda.",
    ex: [
      { n: "Prancha frontal", s: "3×45-60s", r: "30s", muscle: "core" },
      {
        n: "Prancha lateral cada lado",
        s: "3×30s",
        r: "30s",
        muscle: "oblíquo",
      },
      { n: "Abdominal infra", s: "3×15-20", r: "45s", muscle: "abdômen" },
      {
        n: "Russian twist c/ anilha",
        s: "3×20 total",
        r: "45s",
        muscle: "oblíquo",
      },
      {
        n: "Pallof press anti-rotação",
        s: "3×12/lado",
        r: "45s",
        muscle: "core",
      },
      { n: "Hip thrust moderado", s: "3×12-15", r: "60s", muscle: "glúteo" },
    ],
  },
];
const TRAIN_COMPACT = [
  {
    letter: "A",
    group: "Peito+Tri + Ombro",
    merge: "+ 2 exercícios de ombro (desenv. + lateral)",
  },
  {
    letter: "B",
    group: "Costas+Bi + Trapézio",
    merge: "+ encolhimento + face pull",
  },
  { letter: "C", group: "Pernas + Core", merge: "+ prancha + abdominal infra" },
];

/* ══════════════════════════════════════════
   DIET — Lean mass + Tirzepatide context
   Mounjaro 5mg: appetite ↓ 30-50%
   Target: 1.8-2.0g protein/kg (~150-160g/day @ ~82kg)
   4-5 smaller meals. Protein FIRST.
   ══════════════════════════════════════════ */
const DIET = {
  rules: [
    "Proteína 1.8–2.0g/kg/dia (~150g para ~82kg)",
    "Distribuir em 4–5 refeições (30–40g cada)",
    "Proteína PRIMEIRO em cada refeição",
    "Whey isolado nos dias de apetite baixo",
    "Creatina 5g/dia (preservar massa magra)",
    "Hidratação 2.5–3L/dia (tirzepatida desidrata)",
    "Evitar fibra em excesso pré-treino (gastroparesia)",
  ],
  meals: [
    {
      name: "Pré-treino (04:30)",
      time: "04:30",
      items: "Banana + 1 scoop whey isolado c/ água (30g prot)",
      prot: 30,
      cal: 250,
      note: "Leve e rápido. Tirzepatida retarda esvaziamento gástrico — evitar gordura aqui.",
    },
    {
      name: "Pós-treino / Café (07:00)",
      time: "07:00",
      items: "3 ovos mexidos + 2 fatias pão integral + queijo branco + café",
      prot: 35,
      cal: 450,
      note: "Janela anabólica. Se apetite baixo: trocar ovos por shake + aveia.",
    },
    {
      name: "Almoço (12:00)",
      time: "12:00",
      items:
        "150g frango grelhado/carne magra + arroz integral (150g) + feijão + salada verde",
      prot: 40,
      cal: 550,
      note: "Refeição principal. Comer a proteína ANTES do arroz/feijão.",
    },
    {
      name: "Lanche (16:00)",
      time: "16:00",
      items:
        "Iogurte grego + granola + 1 scoop whey (ou frango desfiado + wrap)",
      prot: 30,
      cal: 300,
      note: "Se apetite zerado: shake de whey + banana liquidificado.",
    },
    {
      name: "Jantar (19:00–20:00)",
      time: "19:00",
      items: "Omelete 3 ovos + legumes + queijo cottage OU 120g peixe + batata",
      prot: 30,
      cal: 400,
      note: "Antes do jiu: mais leve. Sem jiu: pode ser refeição normal.",
    },
  ],
  totals: {
    prot: "~165g",
    cal: "~1.950kcal",
    note: "Déficit moderado (~300-500kcal). Perda de peso lenta preserva músculo.",
  },
  supplements: [
    "Whey Isolado (1-2 scoops/dia conforme apetite)",
    "Creatina monohidratada 5g/dia (qualquer horário)",
    "Ômega 3 (ajuda HDL)",
    "Vitamina D (se lab indicar)",
    "Eletrólitos (se náusea frequente com Mounjaro)",
  ],
};

/* ══════════════════════════════════════════
   MEDICATIONS
   ══════════════════════════════════════════ */
const MEDS = [
  {
    id: "mounjaro",
    name: "Mounjaro (tirzepatida)",
    dose: "5mg",
    freq: "1x/semana (mesmo dia)",
    via: "SC abdômen/coxa",
    color: T.green,
    effects: [
      "Apetite ↓ 30-50%",
      "Esvaziamento gástrico lento",
      "Insulina sensibilidade ↑",
      "Perda 15-22% peso (estudos)",
    ],
    training_impact:
      "Apetite reduzido → risco de perda muscular se proteína < 1.6g/kg. Priorizar protein shakes nos dias de apetite zero.",
    diet_impact:
      "Náusea possível → refeições menores e frequentes. Evitar gordura saturada em excesso. Hidratação crítica.",
    adjustNotes:
      "Se subir para 7.5mg ou 10mg: aumentar whey para 2 scoops/dia, reduzir porções sólidas, manter treino pesado.",
  },
  {
    id: "testo",
    name: "Testosterona enantato",
    dose: "0.25ml",
    freq: "2x/semana",
    via: "IM glúteo/deltóide",
    color: T.amber,
    effects: [
      "Síntese proteica ↑",
      "Recuperação muscular ↑",
      "Libido e energia",
      "HDL pode cair (monitorar)",
    ],
    training_impact:
      "Permite manter intensidade alta mesmo em déficit calórico. Recuperação entre gym (05h) e jiu (20h) otimizada.",
    diet_impact:
      "Demanda proteica alta para aproveitar estímulo anabólico. Mínimo 1.8g/kg.",
    adjustNotes:
      "Se alterar dose: ajustar volume de treino proporcionalmente. Dose ↑ = pode aumentar volume. Dose ↓ = reduzir séries.",
  },
];

/* ══════════════════════════════════════════
   FINANCE — defaults (editable in UI)
   ══════════════════════════════════════════ */
const FIN_DEFAULT = {
  income: [
    { name: "CLT líquido", val: 5000 },
    { name: "Laísa PJ", val: 5500 },
  ],
  expenses: [
    { name: "Nubank", val: 7500, cat: "divida" },
    { name: "Renner", val: 6627, cat: "divida" },
    { name: "Empréstimo 1", val: 1450, cat: "divida" },
    { name: "Empréstimo 2", val: 1333, cat: "divida" },
    { name: "Mãe", val: 1700, cat: "fixo" },
    { name: "Plano Laísa", val: 813, cat: "fixo" },
    { name: "Damião", val: 335, cat: "fixo" },
    { name: "INSS", val: 300, cat: "fixo" },
    { name: "IPVA", val: 157, cat: "fixo" },
    { name: "Pós", val: 89, cat: "fixo" },
    { name: "Luz", val: 150, cat: "essencial" },
    { name: "Água", val: 137, cat: "essencial" },
    { name: "Internet casa", val: 100, cat: "essencial" },
    { name: "Internet Laísa", val: 60, cat: "essencial" },
    { name: "Mercado Livre", val: 300, cat: "essencial" },
  ],
};
const catColors = { divida: T.red, fixo: T.purple, essencial: T.textMuted };
const catLabels = { divida: "Dívidas", fixo: "Fixos", essencial: "Essenciais" };

/* ══════════════════════════════════════════
   ROUTINE
   ══════════════════════════════════════════ */
const ROUTINE_DATA = [
  {
    day: "SEG",
    blocks: [
      { t: "04:20", a: "Acordar + meditação 5min", icon: "🧘" },
      { t: "04:30", a: "Pré-treino + deslocamento", icon: "🍌" },
      { t: "05:00", a: "Gym: A (Peito+Tri)", icon: "💪" },
      { t: "06:30", a: "Banho + café da manhã", icon: "☕" },
      { t: "07:30", a: "Trabalho", icon: "💼" },
      { t: "19:00", a: "Rotina Anahís", icon: "👶" },
      { t: "19:40", a: "Ho'oponopono 5min", icon: "✨" },
      { t: "20:00", a: "Jiu-jitsu", icon: "🥋" },
      { t: "22:00", a: "Banho + dormir", icon: "🌙" },
    ],
  },
  {
    day: "TER",
    blocks: [
      { t: "04:20", a: "Acordar + meditação 5min", icon: "🧘" },
      { t: "04:30", a: "Pré-treino", icon: "🍌" },
      { t: "05:00", a: "Gym: B (Costas+Bi) + Cardio 25min", icon: "💪" },
      { t: "06:45", a: "Banho + café", icon: "☕" },
      { t: "07:30", a: "Trabalho", icon: "💼" },
      { t: "19:00", a: "Rotina Anahís", icon: "👶" },
      { t: "20:25", a: "Ho'oponopono 5min", icon: "✨" },
      { t: "20:30", a: "ESTUDO (Pomodoro 25+5 × 3)", icon: "📚" },
      { t: "22:00", a: "Dormir", icon: "🌙" },
    ],
  },
  {
    day: "QUA",
    blocks: [
      { t: "04:20", a: "Acordar + meditação 5min", icon: "🧘" },
      { t: "04:30", a: "Pré-treino", icon: "🍌" },
      { t: "05:00", a: "Gym: C (Pernas)", icon: "💪" },
      { t: "06:30", a: "Banho + café", icon: "☕" },
      { t: "07:30", a: "Trabalho", icon: "💼" },
      { t: "19:00", a: "Rotina Anahís", icon: "👶" },
      { t: "19:40", a: "Ho'oponopono 5min", icon: "✨" },
      { t: "20:00", a: "Jiu-jitsu", icon: "🥋" },
      { t: "22:00", a: "Dormir", icon: "🌙" },
    ],
  },
  {
    day: "QUI",
    blocks: [
      { t: "04:20", a: "Acordar + meditação 5min", icon: "🧘" },
      { t: "04:30", a: "Pré-treino", icon: "🍌" },
      { t: "05:00", a: "Gym: D (Ombros+Trap) + Cardio 25min", icon: "💪" },
      { t: "06:45", a: "Banho + café", icon: "☕" },
      { t: "07:30", a: "Trabalho", icon: "💼" },
      { t: "19:00", a: "Rotina Anahís", icon: "👶" },
      { t: "20:25", a: "Ho'oponopono 5min", icon: "✨" },
      { t: "20:30", a: "ESTUDO (Pomodoro 25+5 × 3)", icon: "📚" },
      { t: "22:00", a: "Dormir", icon: "🌙" },
    ],
  },
  {
    day: "SEX",
    blocks: [
      { t: "04:20", a: "Acordar + meditação 5min", icon: "🧘" },
      { t: "04:30", a: "Pré-treino", icon: "🍌" },
      { t: "05:00", a: "Gym: Core+Funcional leve", icon: "💪" },
      { t: "06:15", a: "Banho + café", icon: "☕" },
      { t: "07:30", a: "Trabalho", icon: "💼" },
      { t: "19:00", a: "Rotina Anahís", icon: "👶" },
      { t: "19:40", a: "Ho'oponopono 5min", icon: "✨" },
      { t: "20:00", a: "Jiu-jitsu", icon: "🥋" },
      { t: "22:00", a: "Dormir", icon: "🌙" },
    ],
  },
  {
    day: "SÁB",
    blocks: [
      { t: "07:00", a: "Acordar natural + meditação 10min", icon: "🧘" },
      { t: "07:30", a: "Café com Laísa", icon: "☕" },
      { t: "08:00", a: "Check-in semanal 15min", icon: "✓" },
      { t: "08:30", a: "Família / livre", icon: "👨‍👩‍👧" },
      { t: "21:00", a: "Ho'oponopono 5min", icon: "✨" },
      { t: "22:00", a: "Dormir", icon: "🌙" },
    ],
  },
  {
    day: "DOM",
    blocks: [
      { t: "—", a: "Descanso completo. Família. Sem obrigações.", icon: "🏠" },
    ],
  },
];

/* ══════════════════════════════════════════
   TABS
   ══════════════════════════════════════════ */
/* ══════════════════════════════════════════
   AI ENGINE — dose-aware adjustments + insights
   ══════════════════════════════════════════ */
function getAIAdjustments(meds) {
  const mj = Number(meds?.mounjaro_mg) || 5;
  const tmlDose = Number(meds?.testo_ml) || 0.25;
  const tmlWk = tmlDose * 2; // 2x/sem

  // PROTEIN target (g/kg bodyweight)
  let protein = 1.8;
  if (mj >= 5) protein = 1.9;
  if (mj >= 7.5) protein = 2.0;
  if (mj >= 10) protein = 2.2;
  if (tmlWk >= 1.0) protein = Math.max(protein, 2.0);
  if (tmlWk >= 2.0) protein = Math.max(protein, 2.2);

  // PROTEIN absolute (~82kg)
  const proteinG = Math.round(protein * 82);

  // TRAINING volume multiplier
  let vol = 1.0;
  if (mj >= 7.5) vol -= 0.1;
  if (mj >= 10) vol -= 0.05;
  if (mj >= 15) vol -= 0.05;
  if (tmlWk >= 0.5) vol += 0.05;
  if (tmlWk >= 1.0) vol += 0.05;
  if (tmlWk >= 2.0) vol += 0.05;
  vol = Math.max(0.7, Math.min(1.25, vol));

  // CALORIES adjustment
  let kcal = 1950;
  if (mj >= 10) kcal = 1800; // apetite muito reduzido
  if (tmlWk >= 1.0) kcal += 200; // demanda anabólica

  // WHEY servings per day
  let whey = 1;
  if (mj >= 5) whey = 2;
  if (mj >= 10) whey = 3;

  // WARNINGS
  const warn = [];
  if (mj >= 10 && protein < 2.0)
    warn.push(
      "Mounjaro ≥10mg: risco alto de perda muscular. Priorize proteína."
    );
  if (mj >= 7.5)
    warn.push("Apetite muito reduzido: whey obrigatório nos dias difíceis.");
  if (tmlWk >= 1.0 && vol < 1.05)
    warn.push("Testo em dose alta: volume de treino subutilizado.");
  if (mj >= 5 && tmlWk < 0.5)
    warn.push("Mounjaro sem suporte anabólico adequado: monitore força.");
  if (mj === 0 && tmlWk >= 1.0)
    warn.push("Testo alto sem déficit: risco de ganho de gordura.");

  return {
    mj,
    tmlDose,
    tmlWk,
    protein,
    proteinG,
    vol,
    volPct: Math.round(vol * 100),
    kcal,
    whey,
    warn,
    summary: `MJ ${mj}mg + Testo ${tmlWk.toFixed(
      2
    )}ml/sem → ${proteinG}g prot · vol ${Math.round(vol * 100)}% · ${kcal}kcal`,
  };
}

function getAIInsights(d, wk) {
  const ins = [];
  const gymDone = TRAIN_FULL.filter((t) => d.gym?.[`${wk}-${t.day}`]).length;
  const gymMissed = 5 - gymDone;
  const studyDone = Object.values(d.checks || {}).filter(Boolean).length;
  const totSessions = STUDY_PLAN.flatMap((w) => w.sessions).length;
  const medsTracked = Object.values(d.meds || {}).filter(
    (v) => v === true
  ).length;
  const lastCI = d.checkins?.[0];

  // Gym patterns
  if (gymMissed >= 3)
    ins.push({
      type: "warn",
      icon: "⚠️",
      msg: `${gymMissed} treinos perdidos esta semana — comprimir para ABC (3 dias)`,
    });
  else if (gymDone === 5)
    ins.push({
      type: "good",
      icon: "🔥",
      msg: "5/5 treinos na semana — mantenha consistência",
    });
  else if (gymDone >= 3)
    ins.push({
      type: "ok",
      icon: "✓",
      msg: `${gymDone}/5 treinos — dentro do aceitável`,
    });

  // Study patterns
  const studyPct = Math.round((studyDone / totSessions) * 100);
  if (studyPct >= 50)
    ins.push({
      type: "good",
      icon: "📚",
      msg: `${studyPct}% do plano concluído — ritmo bom`,
    });
  else if (studyPct < 20 && studyDone > 0)
    ins.push({
      type: "ok",
      icon: "📖",
      msg: "Início da jornada — consistência > velocidade",
    });

  // Meds adherence
  if (medsTracked < 3 && gymDone >= 3)
    ins.push({
      type: "warn",
      icon: "💊",
      msg: "Treinando bem mas sem registrar medicações — ajuste tracking",
    });

  // Energy pattern from last checkin
  if (lastCI && lastCI.energy <= 2)
    ins.push({
      type: "warn",
      icon: "🔋",
      msg: "Último check-in com energia baixa — reduza volume esta semana",
    });
  if (lastCI && lastCI.energy >= 4 && gymDone < 3)
    ins.push({
      type: "ok",
      icon: "💪",
      msg: "Energia alta mas treinos baixos — aproveitar janela",
    });

  // Baby context
  ins.push({
    type: "info",
    icon: "👶",
    msg: "Ravi em ~6 semanas — sprint é AGORA, não depois",
  });

  return ins;
}

const TABS = [
  { id: "overview", label: "Visão geral", Icon: Target },
  { id: "study", label: "Estudos", Icon: BookOpen },
  { id: "training", label: "Treino", Icon: Dumbbell },
  { id: "diet", label: "Dieta", Icon: Heart },
  { id: "meds", label: "Medicações", Icon: Shield },
  { id: "finance", label: "Financeiro", Icon: DollarSign },
  { id: "routine", label: "Rotina", Icon: Clock },
  { id: "checkin", label: "Check-in", Icon: CheckCircle2 },
];

/* ══════════════════════════════════════════
   MAIN
   ══════════════════════════════════════════ */
export default function CC() {
  const [tab, setTab] = useState("overview");
  const [d, setD] = useState({
    checks: {},
    gym: {},
    meds: {},
    fin: null,
    checkins: [],
  });
  const [cf, setCf] = useState({
    done: "",
    blocked: "",
    energy: 3,
    priority: "",
  });
  const [rdy, setRdy] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const r = await window.storage.get("jv-v4");
        if (r?.value) setD(JSON.parse(r.value));
      } catch {}
      setRdy(true);
    })();
  }, []);
  const sv = useCallback(async (n) => {
    setD(n);
    try {
      await window.storage.set("jv-v4", JSON.stringify(n));
    } catch {}
  }, []);
  const tg = (k, id) => sv({ ...d, [k]: { ...d[k], [id]: !d[k]?.[id] } });

  const fin = d.fin || FIN_DEFAULT;
  const setFin = (f) => sv({ ...d, fin: f });

  const subCI = async () => {
    if (!cf.done.trim()) return;
    sv({
      ...d,
      checkins: [
        { ...cf, date: new Date().toLocaleDateString("pt-BR"), ts: Date.now() },
        ...(d.checkins || []),
      ].slice(0, 30),
    });
    setCf({ done: "", blocked: "", energy: 3, priority: "" });
  };
  const reset = async () => {
    if (!confirm("Resetar TODOS os dados?")) return;
    sv({ checks: {}, gym: {}, meds: {}, fin: null, checkins: [] });
  };

  const totC =
    STUDY_PLAN.flatMap((w) => w.sessions).length +
    STUDY_PLAN.filter((w) => w.bonus).length;
  const doneC = Object.values(d.checks || {}).filter(Boolean).length;
  const pct = totC ? Math.round((doneC / totC) * 100) : 0;
  const wk = (() => {
    const x = new Date(),
      j = new Date(x.getFullYear(), 0, 1);
    return `${x.getFullYear()}-w${Math.ceil(
      ((x - j) / 864e5 + j.getDay() + 1) / 7
    )}`;
  })();
  const gymD = TRAIN_FULL.filter((t) => d.gym?.[`${wk}-${t.day}`]).length;

  // AI ENGINE
  const ai = getAIAdjustments(d.meds);
  const insights = getAIInsights(d, wk);

  if (!rdy)
    return (
      <div
        style={{
          minHeight: "100vh",
          background: T.bg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: T.textMuted,
          fontFamily: mono,
        }}
      >
        Carregando...
      </div>
    );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: T.bg,
        color: T.text,
        fontFamily: sans,
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
        rel="stylesheet"
      />
      <style>{`*{box-sizing:border-box}::-webkit-scrollbar{width:6px}::-webkit-scrollbar-thumb{background:rgba(99,102,241,.2);border-radius:3px}textarea:focus,input:focus{outline:none;border-color:${T.purple}!important}@keyframes fi{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}.fi{animation:fi .3s ease-out}@keyframes pu{0%,100%{opacity:1}50%{opacity:.5}}input[type=number]::-webkit-inner-spin-button{-webkit-appearance:none}`}</style>

      <header
        style={{
          background: "linear-gradient(180deg,#0f1629,#080b14)",
          borderBottom: `1px solid ${T.border}`,
          padding: "18px 18px 0",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 8,
            marginBottom: 14,
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: T.green,
                  boxShadow: `0 0 8px ${T.green}`,
                  animation: "pu 2s infinite",
                }}
              />
              <h1
                style={{
                  margin: 0,
                  fontSize: 18,
                  fontWeight: 800,
                  letterSpacing: "-.5px",
                  background: T.grad,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                COMMAND CENTER
              </h1>
            </div>
            <p
              style={{
                margin: "3px 0 0 16px",
                fontSize: 11,
                color: T.textDim,
                fontFamily: mono,
              }}
            >
              Fase 0 · {pct}%
            </p>
          </div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            <Bdg c={T.cyan} l={`${doneC}/${totC}`} />
            <Bdg c={T.green} l={`${gymD}/5 gym`} />
            <Bdg c={T.pink} l="ABCD" />
          </div>
        </div>
        <div
          style={{
            height: 3,
            background: "rgba(255,255,255,.04)",
            borderRadius: 2,
            overflow: "hidden",
            marginBottom: 12,
          }}
        >
          <div
            style={{
              width: `${pct}%`,
              height: "100%",
              background: T.grad,
              borderRadius: 2,
              transition: "width .5s",
            }}
          />
        </div>
        <div
          style={{
            display: "flex",
            gap: 1,
            overflowX: "auto",
            marginBottom: -1,
          }}
        >
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 5,
                padding: "9px 11px",
                background: tab === t.id ? T.bgCard : "transparent",
                border: "none",
                borderBottom:
                  tab === t.id
                    ? `2px solid ${T.cyan}`
                    : "2px solid transparent",
                borderRadius: "8px 8px 0 0",
                color: tab === t.id ? T.text : T.textDim,
                fontSize: 11,
                fontWeight: tab === t.id ? 600 : 400,
                cursor: "pointer",
                whiteSpace: "nowrap",
                fontFamily: sans,
              }}
            >
              <t.Icon size={13} />
              {t.label}
            </button>
          ))}
        </div>
      </header>

      <main
        className="fi"
        key={tab}
        style={{ padding: "16px 18px 56px", maxWidth: 920, margin: "0 auto" }}
      >
        {tab === "overview" && (
          <TabOverview
            pct={pct}
            doneC={doneC}
            totC={totC}
            d={d}
            gymD={gymD}
            fin={fin}
            ai={ai}
            insights={insights}
          />
        )}
        {tab === "study" && <TabStudy d={d} tg={tg} />}
        {tab === "training" && <TabTrain d={d} tg={tg} wk={wk} ai={ai} />}
        {tab === "diet" && <TabDiet ai={ai} />}
        {tab === "meds" && <TabMeds d={d} tg={tg} wk={wk} sv={sv} ai={ai} />}
        {tab === "finance" && <TabFin fin={fin} setFin={setFin} />}
        {tab === "routine" && <TabRoutine />}
        {tab === "checkin" && (
          <TabCI f={cf} sf={setCf} sub={subCI} h={d.checkins || []} />
        )}
      </main>

      <div
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          background: T.bg,
          borderTop: `1px solid ${T.border}`,
          padding: "5px 18px",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <span style={{ fontSize: 10, color: T.textDim, fontFamily: mono }}>
          v4.0 · abr/2026
        </span>
        <button
          onClick={reset}
          style={{
            background: "none",
            border: "none",
            color: T.textDim,
            fontSize: 10,
            cursor: "pointer",
            fontFamily: mono,
            display: "flex",
            alignItems: "center",
            gap: 3,
          }}
        >
          <RotateCcw size={9} />
          reset
        </button>
      </div>
    </div>
  );
}

/* ══════════ SHARED ══════════ */
function Bdg({ c, l }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        background: `${c}12`,
        border: `1px solid ${c}30`,
        color: c,
        borderRadius: 20,
        padding: "3px 9px",
        fontSize: 11,
        fontWeight: 600,
        fontFamily: mono,
      }}
    >
      {l}
    </span>
  );
}
function Cd({ children, s = {}, a = null }) {
  return (
    <div
      style={{ ...bCard, ...(a ? { borderLeft: `3px solid ${a}` } : {}), ...s }}
    >
      {children}
    </div>
  );
}
function SH({ children, c = T.textMuted, i = null }) {
  return (
    <h3
      style={{
        display: "flex",
        alignItems: "center",
        gap: 7,
        margin: "0 0 12px",
        fontSize: 11,
        fontWeight: 700,
        color: c,
        letterSpacing: "1px",
        textTransform: "uppercase",
        fontFamily: mono,
      }}
    >
      {i}
      {children}
    </h3>
  );
}
function St({ l, v, sub, c }) {
  return (
    <div
      style={{
        background: `${c}08`,
        border: `1px solid ${c}18`,
        borderRadius: 10,
        padding: "12px 14px",
        textAlign: "center",
        minWidth: 100,
      }}
    >
      <div
        style={{
          fontSize: 10,
          color: T.textDim,
          textTransform: "uppercase",
          fontFamily: mono,
        }}
      >
        {l}
      </div>
      <div
        style={{
          fontSize: 22,
          fontWeight: 800,
          color: c,
          marginTop: 2,
          fontFamily: mono,
        }}
      >
        {v}
      </div>
      <div style={{ fontSize: 10, color: T.textMuted, marginTop: 2 }}>
        {sub}
      </div>
    </div>
  );
}

/* ══════════ OVERVIEW (no salary values) ══════════ */
function TabOverview({ pct, doneC, totC, d, gymD, fin, ai, insights }) {
  const curW =
    STUDY_PLAN.find(
      (w) => !w.sessions.every((_, i) => d.checks?.[`w${w.week}-s${i}`])
    ) || STUDY_PLAN[0];
  const today = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"][
    new Date().getDay()
  ];
  const todayT = TRAIN_FULL.find((t) => t.day === today);
  const totI = fin.income.reduce((s, i) => s + i.val, 0);
  const totE = fin.expenses.reduce((s, i) => s + i.val, 0);
  const deficit = totE - totI;
  return (
    <div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(120px,1fr))",
          gap: 8,
          marginBottom: 14,
        }}
      >
        <St l="Fase 0" v={`${pct}%`} sub={`${doneC}/${totC}`} c={T.cyan} />
        <St l="Semana" v={curW.week} sub={curW.range} c={T.purple} />
        <St l="Treinos" v={`${gymD}/5`} sub="esta semana" c={T.green} />
        <St
          l="Balanço"
          v={deficit > 0 ? "deficit" : "ok"}
          sub={deficit > 0 ? "ver aba financeiro" : "equilibrado"}
          c={deficit > 0 ? T.red : T.green}
        />
      </div>
      <Cd
        a={T.purple}
        s={{
          background:
            "linear-gradient(135deg,rgba(139,92,246,.06),rgba(6,182,212,.04))",
        }}
      >
        <SH c={T.purple} i={<Brain size={13} />}>
          AI Engine — ajustes baseados em dose
        </SH>
        <div
          style={{
            fontSize: 12,
            color: "#cbd5e1",
            marginBottom: 10,
            fontFamily: mono,
          }}
        >
          {ai.summary}
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(110px,1fr))",
            gap: 6,
            marginBottom: 10,
          }}
        >
          <div
            style={{
              padding: "8px 10px",
              background: "rgba(6,182,212,.08)",
              border: `1px solid ${T.cyan}20`,
              borderRadius: 7,
            }}
          >
            <div style={{ fontSize: 9, color: T.textDim, fontFamily: mono }}>
              PROTEÍNA
            </div>
            <div
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: T.cyan,
                fontFamily: mono,
              }}
            >
              {ai.proteinG}g
            </div>
            <div style={{ fontSize: 9, color: T.textMuted }}>
              {ai.protein}g/kg
            </div>
          </div>
          <div
            style={{
              padding: "8px 10px",
              background: "rgba(16,185,129,.08)",
              border: `1px solid ${T.green}20`,
              borderRadius: 7,
            }}
          >
            <div style={{ fontSize: 9, color: T.textDim, fontFamily: mono }}>
              VOLUME TREINO
            </div>
            <div
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: ai.vol >= 1 ? T.green : T.amber,
                fontFamily: mono,
              }}
            >
              {ai.volPct}%
            </div>
            <div style={{ fontSize: 9, color: T.textMuted }}>vs baseline</div>
          </div>
          <div
            style={{
              padding: "8px 10px",
              background: "rgba(245,158,11,.08)",
              border: `1px solid ${T.amber}20`,
              borderRadius: 7,
            }}
          >
            <div style={{ fontSize: 9, color: T.textDim, fontFamily: mono }}>
              CALORIAS
            </div>
            <div
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: T.amber,
                fontFamily: mono,
              }}
            >
              {ai.kcal}
            </div>
            <div style={{ fontSize: 9, color: T.textMuted }}>kcal/dia</div>
          </div>
          <div
            style={{
              padding: "8px 10px",
              background: "rgba(233,30,99,.08)",
              border: `1px solid ${T.pink}20`,
              borderRadius: 7,
            }}
          >
            <div style={{ fontSize: 9, color: T.textDim, fontFamily: mono }}>
              WHEY
            </div>
            <div
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: T.pink,
                fontFamily: mono,
              }}
            >
              {ai.whey}x
            </div>
            <div style={{ fontSize: 9, color: T.textMuted }}>por dia</div>
          </div>
        </div>
        {ai.warn.length > 0 && (
          <div style={{ marginTop: 6 }}>
            {ai.warn.map((w, i) => (
              <div
                key={i}
                style={{
                  fontSize: 11,
                  color: T.amber,
                  padding: "5px 8px",
                  marginBottom: 3,
                  background: `${T.amber}08`,
                  borderLeft: `2px solid ${T.amber}`,
                  borderRadius: 5,
                }}
              >
                ⚠ {w}
              </div>
            ))}
          </div>
        )}
      </Cd>

      <Cd a={T.cyan}>
        <SH c={T.cyan} i={<TrendingUp size={13} />}>
          Insights da semana
        </SH>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {insights.map((ins, i) => {
            const clr =
              ins.type === "warn"
                ? T.amber
                : ins.type === "good"
                ? T.green
                : ins.type === "ok"
                ? T.cyan
                : T.textMuted;
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 8,
                  padding: "7px 10px",
                  background: `${clr}06`,
                  border: `1px solid ${clr}15`,
                  borderRadius: 7,
                }}
              >
                <span style={{ fontSize: 14, flexShrink: 0 }}>{ins.icon}</span>
                <span
                  style={{ fontSize: 12, color: "#cbd5e1", lineHeight: 1.4 }}
                >
                  {ins.msg}
                </span>
              </div>
            );
          })}
        </div>
      </Cd>

      {todayT && (
        <Cd a={T.green}>
          <SH c={T.green} i={<Dumbbell size={13} />}>
            Treino hoje — {today} · {todayT.letter}
          </SH>
          <div style={{ fontSize: 14, fontWeight: 700, color: T.text }}>
            {todayT.emoji} {todayT.group}
          </div>
          <div style={{ fontSize: 12, color: T.textMuted, marginTop: 4 }}>
            {todayT.dur} · {todayT.int}{" "}
            {todayT.hasCardio && (
              <span style={{ color: T.red }}>· ❤️ Cardio obrigatório</span>
            )}
          </div>
        </Cd>
      )}
      <Cd a={T.cyan}>
        <SH c={T.cyan} i={<Target size={13} />}>
          Estudo — Sem {curW.week}
        </SH>
        <p
          style={{
            margin: "0 0 8px",
            fontSize: 13,
            fontWeight: 600,
            color: T.text,
          }}
        >
          {curW.theme}
        </p>
        {curW.sessions.map((s, i) => (
          <div
            key={i}
            style={{
              padding: "8px 10px",
              marginBottom: 5,
              background: s.done ? `${T.green}06` : "rgba(255,255,255,.02)",
              borderRadius: 8,
              borderLeft: `2px solid ${s.done ? T.green : T.cyan}`,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 12,
                marginBottom: 3,
              }}
            >
              <span
                style={{
                  fontWeight: 700,
                  color: s.done ? T.green : T.cyan,
                  fontFamily: mono,
                }}
              >
                {s.day}
                {s.done && " ✓"}
              </span>
              <span style={{ color: T.textDim, fontFamily: mono }}>
                {s.time}
              </span>
            </div>
            <div style={{ fontSize: 12, color: T.textMuted }}>
              <strong style={{ color: "#cbd5e1" }}>Entregável:</strong>{" "}
              {s.deliverable}
            </div>
          </div>
        ))}
      </Cd>
    </div>
  );
}

/* ══════════ STUDY ══════════ */
function TabStudy({ d, tg }) {
  const [exp, setExp] = useState(null);
  const [showSrc, setShowSrc] = useState(false);
  return (
    <div>
      <Cd>
        <SH c={T.cyan} i={<Brain size={13} />}>
          Fase 0 — corrigido e sincronizado
        </SH>
        <p style={{ margin: 0, fontSize: 12, color: T.green }}>
          ✓ Exercícios usam somente conceitos já vistos nas aulas daquela
          sessão.
        </p>
      </Cd>
      <Cd>
        <div
          onClick={() => setShowSrc(!showSrc)}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            cursor: "pointer",
          }}
        >
          <SH c={T.purple} i={<Play size={13} />}>
            Fontes complementares
          </SH>
          <ChevronRight
            size={14}
            color={T.textDim}
            style={{
              transform: showSrc ? "rotate(90deg)" : "none",
              transition: "transform .2s",
            }}
          />
        </div>
        {showSrc && (
          <div style={{ marginTop: 8 }}>
            <div style={{ marginBottom: 12 }}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: T.amber,
                  fontFamily: mono,
                  marginBottom: 6,
                }}
              >
                🎧 PODCASTS
              </div>
              {SOURCES.podcasts.map((p, i) => (
                <a
                  key={i}
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: "block",
                    padding: "6px 0",
                    fontSize: 12,
                    color: T.cyan,
                    textDecoration: "none",
                  }}
                >
                  {p.name}{" "}
                  <span style={{ color: T.textMuted }}>— {p.desc}</span>
                </a>
              ))}
            </div>
            <div style={{ marginBottom: 12 }}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: T.pink,
                  fontFamily: mono,
                  marginBottom: 6,
                }}
              >
                📸 INSTAGRAM
              </div>
              {SOURCES.instagram.map((p, i) => (
                <a
                  key={i}
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: "block",
                    padding: "6px 0",
                    fontSize: 12,
                    color: T.cyan,
                    textDecoration: "none",
                  }}
                >
                  {p.name}{" "}
                  <span style={{ color: T.textMuted }}>— {p.desc}</span>
                </a>
              ))}
            </div>
            <div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: T.red,
                  fontFamily: mono,
                  marginBottom: 6,
                }}
              >
                ▶ YOUTUBE
              </div>
              {SOURCES.youtube.map((p, i) => (
                <a
                  key={i}
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: "block",
                    padding: "6px 0",
                    fontSize: 12,
                    color: T.cyan,
                    textDecoration: "none",
                  }}
                >
                  {p.name}{" "}
                  <span style={{ color: T.textMuted }}>— {p.desc}</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </Cd>
      {STUDY_PLAN.map((w) => {
        const isE = exp === w.week;
        const ks = w.sessions.map((_, i) => `w${w.week}-s${i}`);
        if (w.bonus) ks.push(`w${w.week}-bonus`);
        const dn = ks.filter((k) => d.checks?.[k]).length;
        const wp = Math.round((dn / ks.length) * 100);
        return (
          <Cd key={w.week}>
            <div
              onClick={() => setExp(isE ? null : w.week)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 9,
                  background: dn === ks.length ? `${T.green}15` : `${T.cyan}10`,
                  border: `1px solid ${dn === ks.length ? T.green : T.cyan}30`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {dn === ks.length ? (
                  <Trophy size={16} color={T.green} />
                ) : (
                  <span
                    style={{
                      fontSize: 15,
                      fontWeight: 800,
                      color: T.cyan,
                      fontFamily: mono,
                    }}
                  >
                    {w.week}
                  </span>
                )}
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    flexWrap: "wrap",
                  }}
                >
                  <span
                    style={{ fontSize: 13, fontWeight: 700, color: T.text }}
                  >
                    {w.theme}
                  </span>
                  <span
                    style={{ fontSize: 10, color: T.textDim, fontFamily: mono }}
                  >
                    {w.range}
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    marginTop: 3,
                  }}
                >
                  <div
                    style={{
                      flex: 1,
                      height: 3,
                      background: "rgba(255,255,255,.06)",
                      borderRadius: 2,
                      maxWidth: 100,
                    }}
                  >
                    <div
                      style={{
                        width: `${wp}%`,
                        height: "100%",
                        background: dn === ks.length ? T.green : T.cyan,
                        borderRadius: 2,
                      }}
                    />
                  </div>
                  <span
                    style={{ fontSize: 10, color: T.textDim, fontFamily: mono }}
                  >
                    {dn}/{ks.length}
                  </span>
                </div>
              </div>
              <ChevronRight
                size={14}
                color={T.textDim}
                style={{
                  transform: isE ? "rotate(90deg)" : "none",
                  transition: "transform .2s",
                  flexShrink: 0,
                }}
              />
            </div>
            {isE && (
              <div
                style={{
                  marginTop: 14,
                  paddingTop: 14,
                  borderTop: `1px solid ${T.border}`,
                }}
              >
                {w.sessions.map((s, i) => {
                  const k = `w${w.week}-s${i}`;
                  const ch = !!d.checks?.[k];
                  return (
                    <div key={i} style={{ marginBottom: 16 }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 7,
                          marginBottom: 8,
                        }}
                      >
                        <div
                          onClick={(e) => {
                            e.stopPropagation();
                            tg("checks", k);
                          }}
                          style={{ cursor: "pointer", flexShrink: 0 }}
                        >
                          {ch ? (
                            <CheckCircle2 size={18} color={T.cyan} />
                          ) : (
                            <Circle size={18} color={T.textDim} />
                          )}
                        </div>
                        <span
                          style={{
                            fontSize: 13,
                            fontWeight: 700,
                            color: T.cyan,
                            fontFamily: mono,
                          }}
                        >
                          {s.day}
                        </span>
                        <span
                          style={{
                            fontSize: 10,
                            color: T.textDim,
                            fontFamily: mono,
                          }}
                        >
                          {s.time}
                        </span>
                        {s.done && <Bdg c={T.green} l="feito" />}
                      </div>
                      <div style={{ marginLeft: 26, display: "grid", gap: 6 }}>
                        {[
                          ["Curso", s.course, T.purple],
                          ["Seção", s.section, T.cyan],
                          ["Conteúdo", s.content, T.amber],
                          ["Prática", s.practice, T.green],
                          ["Entregável", s.deliverable, T.pink],
                        ].map(([lb, vl, ac], j) => (
                          <div
                            key={j}
                            style={{
                              display: "flex",
                              gap: 6,
                              alignItems: "flex-start",
                            }}
                          >
                            <div
                              style={{
                                width: 4,
                                height: 4,
                                borderRadius: 2,
                                background: ac,
                                marginTop: 7,
                                flexShrink: 0,
                              }}
                            />
                            <div>
                              <span
                                style={{
                                  fontSize: 10,
                                  fontWeight: 700,
                                  color: ac,
                                  textTransform: "uppercase",
                                  fontFamily: mono,
                                }}
                              >
                                {lb}
                              </span>
                              <div
                                style={{
                                  fontSize: 12,
                                  color: T.text,
                                  lineHeight: 1.5,
                                  marginTop: 1,
                                }}
                              >
                                {vl}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
                {w.bonus && (
                  <div
                    style={{
                      padding: "10px 12px",
                      background: `${T.amber}08`,
                      border: `1px solid ${T.amber}20`,
                      borderRadius: 10,
                    }}
                  >
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        tg("checks", `w${w.week}-bonus`);
                      }}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        cursor: "pointer",
                      }}
                    >
                      {d.checks?.[`w${w.week}-bonus`] ? (
                        <CheckCircle2 size={16} color={T.amber} />
                      ) : (
                        <Circle size={16} color={T.textDim} />
                      )}
                      <span style={{ fontSize: 12, color: T.text }}>
                        <strong style={{ color: T.amber }}>MARCO:</strong>{" "}
                        {w.bonus}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </Cd>
        );
      })}
    </div>
  );
}

/* ══════════ TRAINING (ABCD adaptive) ══════════ */
function TabTrain({ d, tg, wk, ai }) {
  const [exp, setExp] = useState(null);
  const today = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"][
    new Date().getDay()
  ];
  const missedDays = TRAIN_FULL.filter(
    (t) =>
      !d.gym?.[`${wk}-${t.day}`] &&
      ["SEG", "TER", "QUA", "QUI", "SEX"].indexOf(t.day) <
        ["SEG", "TER", "QUA", "QUI", "SEX"].indexOf(today)
  ).length;
  const adaptiveMode = missedDays >= 2;

  // Apply AI volume multiplier to series count
  const adjSets = (s) => {
    if (!s || s === "—" || !s.match(/^\d/)) return s;
    const m = s.match(/^(\d+)[x×](.+)$/);
    if (!m) return s;
    const baseSets = parseInt(m[1]);
    const newSets = Math.max(2, Math.round(baseSets * ai.vol));
    return newSets === baseSets ? s : `${newSets}×${m[2]}`;
  };

  return (
    <div>
      <Cd
        a={T.purple}
        s={{
          background:
            "linear-gradient(135deg,rgba(139,92,246,.06),rgba(6,182,212,.04))",
        }}
      >
        <SH c={T.purple} i={<Brain size={13} />}>
          Volume ajustado pela dose
        </SH>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              fontSize: 20,
              fontWeight: 800,
              color: ai.vol >= 1 ? T.green : T.amber,
              fontFamily: mono,
            }}
          >
            {ai.volPct}%
          </div>
          <div
            style={{ fontSize: 12, color: T.textMuted, flex: 1, minWidth: 200 }}
          >
            {ai.summary}
          </div>
        </div>
        {ai.vol !== 1 && (
          <div style={{ marginTop: 8, fontSize: 11, color: T.amber }}>
            {ai.vol < 1
              ? "⬇ Séries reduzidas automaticamente (apetite/recuperação)"
              : "⬆ Séries aumentadas (suporte anabólico alto)"}
          </div>
        )}
      </Cd>
      <Cd>
        <SH c={T.green} i={<Dumbbell size={13} />}>
          ABCD Split — adaptativo
        </SH>
        <p style={{ margin: "0 0 8px", fontSize: 12, color: T.textMuted }}>
          A=Peito+Tri · B=Costas+Bi · C=Pernas · D=Ombros+Trap · Sex=Core
        </p>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          <Bdg c={T.red} l="❤️ Cardio ter+qui" />
          <Bdg c={T.pink} l="Jiu seg+qua+sex" />
          <Bdg c={T.green} l="Sex=core leve" />
        </div>
        {adaptiveMode && (
          <div
            style={{
              marginTop: 10,
              padding: "10px 12px",
              background: `${T.amber}08`,
              border: `1px solid ${T.amber}20`,
              borderRadius: 8,
              fontSize: 12,
              color: T.amber,
            }}
          >
            <AlertTriangle
              size={12}
              style={{
                display: "inline",
                verticalAlign: "middle",
                marginRight: 6,
              }}
            />
            <strong>Modo adaptativo ativo:</strong> {missedDays} dias perdidos
            esta semana. Considere comprimir para ABC:{" "}
            {TRAIN_COMPACT.map((c) => `${c.letter}(${c.group})`).join(" · ")}
          </div>
        )}
      </Cd>

      {TRAIN_FULL.map((t) => {
        const gk = `${wk}-${t.day}`;
        const done = !!d.gym?.[gk];
        const isT = t.day === today;
        const isE = exp === t.day;
        return (
          <Cd
            key={t.day}
            a={isT ? T.cyan : done ? T.green : null}
            s={
              done && !isT
                ? { opacity: 0.7 }
                : isT
                ? { background: `${T.cyan}06` }
                : {}
            }
          >
            <div
              onClick={() => setExp(isE ? null : t.day)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                cursor: "pointer",
              }}
            >
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  tg("gym", gk);
                }}
                style={{ cursor: "pointer", flexShrink: 0 }}
              >
                {done ? (
                  <CheckCircle2 size={20} color={T.green} />
                ) : (
                  <Circle size={20} color={isT ? T.cyan : T.textDim} />
                )}
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    flexWrap: "wrap",
                  }}
                >
                  <span
                    style={{
                      fontSize: 14,
                      fontWeight: 800,
                      color: isT ? T.cyan : T.text,
                      fontFamily: mono,
                    }}
                  >
                    {t.day}
                  </span>
                  <span
                    style={{ fontSize: 11, color: T.textDim, fontFamily: mono }}
                  >
                    {t.letter}
                  </span>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>
                    {t.emoji} {t.group}
                  </span>
                  {isT && <Bdg c={T.cyan} l="HOJE" />}
                  {t.hasCardio && <Bdg c={T.red} l="❤️" />}
                </div>
                <div style={{ fontSize: 11, color: T.textMuted, marginTop: 3 }}>
                  {t.dur} · {t.int}
                </div>
              </div>
              <ChevronRight
                size={14}
                color={T.textDim}
                style={{
                  transform: isE ? "rotate(90deg)" : "none",
                  transition: "transform .2s",
                  flexShrink: 0,
                }}
              />
            </div>
            {isE && (
              <div
                style={{
                  marginTop: 12,
                  paddingTop: 12,
                  borderTop: `1px solid ${T.border}`,
                }}
              >
                <div
                  style={{
                    fontSize: 11,
                    color: T.amber,
                    marginBottom: 10,
                    padding: "7px 10px",
                    background: `${T.amber}08`,
                    borderRadius: 7,
                  }}
                >
                  <Activity
                    size={11}
                    style={{
                      display: "inline",
                      verticalAlign: "middle",
                      marginRight: 5,
                    }}
                  />
                  {t.note}
                </div>
                {t.ex.map((e, i) => (
                  <div
                    key={i}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr auto auto",
                      gap: 8,
                      alignItems: "center",
                      padding: "8px 10px",
                      marginBottom: 3,
                      background: e.n.startsWith("⟶")
                        ? `${T.red}08`
                        : "rgba(255,255,255,.02)",
                      border: `1px solid ${
                        e.n.startsWith("⟶")
                          ? `${T.red}20`
                          : "rgba(255,255,255,.04)"
                      }`,
                      borderRadius: 7,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 12,
                        color: e.n.startsWith("⟶") ? T.red : T.text,
                      }}
                    >
                      {e.n}{" "}
                      <span style={{ fontSize: 10, color: T.textDim }}>
                        ({e.muscle})
                      </span>
                    </span>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        color: T.cyan,
                        fontFamily: mono,
                      }}
                    >
                      {e.s}
                    </span>
                    <span
                      style={{
                        fontSize: 10,
                        color: T.textDim,
                        fontFamily: mono,
                        minWidth: 25,
                        textAlign: "right",
                      }}
                    >
                      {e.r}
                    </span>
                  </div>
                ))}
                {t.hasCardio && t.cardio && (
                  <div
                    style={{
                      marginTop: 6,
                      fontSize: 11,
                      color: T.red,
                      padding: "7px 10px",
                      background: `${T.red}06`,
                      borderRadius: 7,
                    }}
                  >
                    <Heart
                      size={11}
                      style={{
                        display: "inline",
                        verticalAlign: "middle",
                        marginRight: 5,
                      }}
                    />
                    {t.cardio}
                  </div>
                )}
              </div>
            )}
          </Cd>
        );
      })}
    </div>
  );
}

/* ══════════ DIET (NEW) ══════════ */
function TabDiet({ ai }) {
  const scale = ai.proteinG / 165; // baseline was 165g
  return (
    <div>
      <Cd
        a={T.purple}
        s={{
          background:
            "linear-gradient(135deg,rgba(139,92,246,.06),rgba(6,182,212,.04))",
        }}
      >
        <SH c={T.purple} i={<Brain size={13} />}>
          Dieta ajustada pela dose atual
        </SH>
        <div style={{ fontSize: 12, color: "#cbd5e1", fontFamily: mono }}>
          {ai.summary}
        </div>
        <div style={{ fontSize: 11, color: T.textMuted, marginTop: 4 }}>
          Valores abaixo escalados pelo motor AI baseado nas doses em
          "Medicações".
        </div>
      </Cd>
      <Cd a={T.amber}>
        <SH c={T.amber} i={<Heart size={13} />}>
          Plano alimentar — lean mass + Mounjaro
        </SH>
        <div
          style={{
            fontSize: 12,
            color: T.textMuted,
            lineHeight: 1.6,
            marginBottom: 12,
          }}
        >
          Tirzepatida reduz apetite em 30–50%. Até 25% da perda de peso pode ser
          massa magra se proteína for insuficiente. Meta atual:{" "}
          <strong style={{ color: T.cyan }}>{ai.proteinG}g proteína/dia</strong>{" "}
          ({ai.protein}g/kg).
        </div>
        <div
          style={{
            display: "flex",
            gap: 6,
            flexWrap: "wrap",
            marginBottom: 14,
          }}
        >
          {DIET.rules.map((r, i) => (
            <span
              key={i}
              style={{
                fontSize: 11,
                padding: "4px 10px",
                background: "rgba(255,255,255,.03)",
                border: "1px solid rgba(255,255,255,.06)",
                borderRadius: 8,
                color: "#cbd5e1",
              }}
            >
              ✓ {r}
            </span>
          ))}
        </div>
      </Cd>

      {DIET.meals.map((m, i) => {
        const adjProt = Math.round(m.prot * scale);
        const adjCal = Math.round(m.cal * (ai.kcal / 1950));
        return (
          <Cd key={i}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 8,
              }}
            >
              <div>
                <span style={{ fontSize: 13, fontWeight: 700, color: T.text }}>
                  {m.name}
                </span>
                <span
                  style={{
                    fontSize: 11,
                    color: T.textDim,
                    marginLeft: 8,
                    fontFamily: mono,
                  }}
                >
                  {m.time}
                </span>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <Bdg c={T.cyan} l={`${adjProt}g prot`} />
                <Bdg c={T.amber} l={`${adjCal}kcal`} />
              </div>
            </div>
            <div style={{ fontSize: 13, color: "#cbd5e1", marginBottom: 6 }}>
              {m.items}
            </div>
            <div style={{ fontSize: 11, color: T.amber, fontStyle: "italic" }}>
              💡 {m.note}
            </div>
          </Cd>
        );
      })}

      <Cd a={T.green}>
        <SH c={T.green}>Totais diários (ajustados pela dose)</SH>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: 8,
          }}
        >
          <St
            l="Proteína"
            v={`${ai.proteinG}g`}
            sub={`${ai.protein}g/kg`}
            c={T.cyan}
          />
          <St
            l="Calorias"
            v={`${ai.kcal}`}
            sub="déficit moderado"
            c={T.amber}
          />
          <St l="Whey" v={`${ai.whey}x`} sub="scoops/dia" c={T.pink} />
        </div>
        <div style={{ marginTop: 10, fontSize: 11, color: T.textMuted }}>
          {DIET.totals.note}
        </div>
      </Cd>

      <Cd>
        <SH c={T.purple} i={<Zap size={13} />}>
          Suplementos
        </SH>
        {DIET.supplements.map((s, i) => (
          <div
            key={i}
            style={{ fontSize: 12, color: "#cbd5e1", padding: "4px 0" }}
          >
            • {s}
          </div>
        ))}
      </Cd>
    </div>
  );
}

/* ══════════ MEDS (NEW) ══════════ */
function TabMeds({ d, tg, wk, sv, ai }) {
  const updDose = (field, val) =>
    sv({ ...d, meds: { ...d.meds, [field]: val } });
  return (
    <div>
      <Cd
        a={T.purple}
        s={{
          background:
            "linear-gradient(135deg,rgba(139,92,246,.06),rgba(6,182,212,.04))",
        }}
      >
        <SH c={T.purple} i={<Brain size={13} />}>
          Doses atuais — ajustam todo o sistema
        </SH>
        <p style={{ margin: "0 0 12px", fontSize: 12, color: T.textMuted }}>
          Alterar essas doses recalcula proteína, volume de treino, calorias e
          whey automaticamente em todas as abas.
        </p>
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}
        >
          <div
            style={{
              padding: "12px",
              background: "rgba(16,185,129,.06)",
              border: `1px solid ${T.green}20`,
              borderRadius: 10,
            }}
          >
            <label
              style={{
                display: "block",
                fontSize: 10,
                color: T.textDim,
                fontFamily: mono,
                marginBottom: 6,
                textTransform: "uppercase",
              }}
            >
              Mounjaro (mg/semana)
            </label>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="number"
                step="0.1"
                value={d.meds?.mounjaro_mg ?? 5}
                onChange={(e) =>
                  updDose("mounjaro_mg", Number(e.target.value) || 0)
                }
                style={{
                  flex: 1,
                  background: "rgba(255,255,255,.04)",
                  border: "1px solid rgba(255,255,255,.08)",
                  borderRadius: 7,
                  padding: "10px 12px",
                  color: T.text,
                  fontSize: 16,
                  fontFamily: mono,
                  fontWeight: 700,
                }}
              />
              <span style={{ fontSize: 12, color: T.green, fontFamily: mono }}>
                mg
              </span>
            </div>
            <div
              style={{
                fontSize: 10,
                color: T.textDim,
                marginTop: 4,
                fontFamily: mono,
              }}
            >
              typical: 2.5 / 5 / 7.5 / 10 / 15
            </div>
          </div>
          <div
            style={{
              padding: "12px",
              background: "rgba(245,158,11,.06)",
              border: `1px solid ${T.amber}20`,
              borderRadius: 10,
            }}
          >
            <label
              style={{
                display: "block",
                fontSize: 10,
                color: T.textDim,
                fontFamily: mono,
                marginBottom: 6,
                textTransform: "uppercase",
              }}
            >
              Testo enantato (ml/dose)
            </label>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="number"
                step="0.05"
                value={d.meds?.testo_ml ?? 0.25}
                onChange={(e) =>
                  updDose("testo_ml", Number(e.target.value) || 0)
                }
                style={{
                  flex: 1,
                  background: "rgba(255,255,255,.04)",
                  border: "1px solid rgba(255,255,255,.08)",
                  borderRadius: 7,
                  padding: "10px 12px",
                  color: T.text,
                  fontSize: 16,
                  fontFamily: mono,
                  fontWeight: 700,
                }}
              />
              <span style={{ fontSize: 12, color: T.amber, fontFamily: mono }}>
                ml
              </span>
            </div>
            <div
              style={{
                fontSize: 10,
                color: T.textDim,
                marginTop: 4,
                fontFamily: mono,
              }}
            >
              2x/sem = {((d.meds?.testo_ml ?? 0.25) * 2).toFixed(2)}ml/sem total
            </div>
          </div>
        </div>
        <div
          style={{
            marginTop: 12,
            padding: "10px 12px",
            background: "rgba(6,182,212,.08)",
            border: `1px solid ${T.cyan}20`,
            borderRadius: 8,
          }}
        >
          <div
            style={{
              fontSize: 11,
              color: T.cyan,
              fontFamily: mono,
              marginBottom: 4,
            }}
          >
            → OUTPUT DO MOTOR AI
          </div>
          <div
            style={{
              fontSize: 12,
              color: "#cbd5e1",
              lineHeight: 1.6,
              fontFamily: mono,
            }}
          >
            {ai.summary}
          </div>
          {ai.warn.length > 0 && (
            <div style={{ marginTop: 6 }}>
              {ai.warn.map((w, i) => (
                <div
                  key={i}
                  style={{ fontSize: 11, color: T.amber, marginTop: 3 }}
                >
                  ⚠ {w}
                </div>
              ))}
            </div>
          )}
        </div>
      </Cd>

      {MEDS.map((m) => {
        const days = m.freq.includes("2x")
          ? ["seg", "qui"]
          : [
              new Date()
                .toLocaleDateString("pt-BR", { weekday: "short" })
                .replace(".", ""),
            ];
        const currentDose =
          m.id === "mounjaro"
            ? `${d.meds?.mounjaro_mg ?? 5}mg`
            : m.id === "testo"
            ? `${d.meds?.testo_ml ?? 0.25}ml`
            : m.dose;
        return (
          <Cd key={m.id} a={m.color}>
            <SH c={m.color} i={<Shield size={13} />}>
              {m.name}
            </SH>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))",
                gap: 8,
                marginBottom: 12,
              }}
            >
              <div
                style={{
                  padding: "10px",
                  background: "rgba(255,255,255,.02)",
                  borderRadius: 8,
                }}
              >
                <div
                  style={{ fontSize: 10, color: T.textDim, fontFamily: mono }}
                >
                  DOSE ATUAL
                </div>
                <div
                  style={{
                    fontSize: 16,
                    fontWeight: 700,
                    color: m.color,
                    fontFamily: mono,
                  }}
                >
                  {currentDose}
                </div>
              </div>
              <div
                style={{
                  padding: "10px",
                  background: "rgba(255,255,255,.02)",
                  borderRadius: 8,
                }}
              >
                <div
                  style={{ fontSize: 10, color: T.textDim, fontFamily: mono }}
                >
                  FREQUÊNCIA
                </div>
                <div style={{ fontSize: 13, fontWeight: 600, color: T.text }}>
                  {m.freq}
                </div>
              </div>
              <div
                style={{
                  padding: "10px",
                  background: "rgba(255,255,255,.02)",
                  borderRadius: 8,
                }}
              >
                <div
                  style={{ fontSize: 10, color: T.textDim, fontFamily: mono }}
                >
                  VIA
                </div>
                <div style={{ fontSize: 13, color: T.text }}>{m.via}</div>
              </div>
            </div>

            <div style={{ marginBottom: 10 }}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: T.textMuted,
                  fontFamily: mono,
                  marginBottom: 6,
                }}
              >
                EFEITOS
              </div>
              <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                {m.effects.map((e, i) => (
                  <span
                    key={i}
                    style={{
                      fontSize: 11,
                      padding: "3px 8px",
                      background: `${m.color}10`,
                      border: `1px solid ${m.color}20`,
                      borderRadius: 6,
                      color: m.color,
                    }}
                  >
                    {e}
                  </span>
                ))}
              </div>
            </div>

            {[
              ["Impacto no treino", m.training_impact, T.green],
              ["Impacto na dieta", m.diet_impact, T.amber],
              ["Se ajustar dose", m.adjustNotes, T.purple],
            ].map(([lb, vl, c], j) => (
              <div
                key={j}
                style={{
                  padding: "8px 10px",
                  marginBottom: 6,
                  background: `${c}06`,
                  border: `1px solid ${c}15`,
                  borderRadius: 8,
                }}
              >
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: c,
                    fontFamily: mono,
                    marginBottom: 3,
                  }}
                >
                  {lb}
                </div>
                <div
                  style={{ fontSize: 12, color: "#cbd5e1", lineHeight: 1.5 }}
                >
                  {vl}
                </div>
              </div>
            ))}

            {/* Weekly tracking */}
            <div style={{ marginTop: 10 }}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: T.textMuted,
                  fontFamily: mono,
                  marginBottom: 6,
                }}
              >
                TRACKING SEMANAL
              </div>
              <div style={{ display: "flex", gap: 4 }}>
                {["seg", "ter", "qua", "qui", "sex", "sab", "dom"].map(
                  (day) => {
                    const k = `${wk}-${m.id}-${day}`;
                    const done = !!d.meds?.[k];
                    return (
                      <button
                        key={day}
                        onClick={() => tg("meds", k)}
                        style={{
                          flex: 1,
                          padding: "8px 0",
                          borderRadius: 7,
                          border: "none",
                          cursor: "pointer",
                          background: done
                            ? `${m.color}20`
                            : "rgba(255,255,255,.03)",
                          color: done ? m.color : T.textDim,
                          fontSize: 10,
                          fontWeight: 600,
                          fontFamily: mono,
                          transition: "all .15s",
                        }}
                      >
                        {day}
                        <br />
                        {done ? "✓" : "○"}
                      </button>
                    );
                  }
                )}
              </div>
            </div>
          </Cd>
        );
      })}
    </div>
  );
}

/* ══════════ FINANCE (dynamic inputs + charts) ══════════ */
function TabFin({ fin, setFin }) {
  const totI = fin.income.reduce((s, i) => s + i.val, 0);
  const totE = fin.expenses.reduce((s, i) => s + i.val, 0);
  const deficit = totE - totI;
  const cats = ["divida", "fixo", "essencial"];
  const pieData = cats.map((c) => ({
    name: catLabels[c],
    value: fin.expenses
      .filter((e) => e.cat === c)
      .reduce((s, e) => s + e.val, 0),
    color: catColors[c],
  }));
  const barData = fin.expenses.map((e) => ({
    name: e.name.length > 8 ? e.name.slice(0, 8) + "…" : e.name,
    val: e.val,
    fill: catColors[e.cat],
  }));

  const updInc = (idx, val) => {
    const n = {
      ...fin,
      income: fin.income.map((it, i) =>
        i === idx ? { ...it, val: Number(val) || 0 } : it
      ),
    };
    setFin(n);
  };
  const updExp = (idx, val) => {
    const n = {
      ...fin,
      expenses: fin.expenses.map((it, i) =>
        i === idx ? { ...it, val: Number(val) || 0 } : it
      ),
    };
    setFin(n);
  };

  return (
    <div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(120px,1fr))",
          gap: 8,
          marginBottom: 14,
        }}
      >
        <St
          l="Renda"
          v={`${(totI / 1000).toFixed(1)}k`}
          sub="líquida"
          c={T.green}
        />
        <St
          l="Despesas"
          v={`${(totE / 1000).toFixed(1)}k`}
          sub="total"
          c={T.red}
        />
        <St
          l="Déficit"
          v={deficit > 0 ? `-${(deficit / 1000).toFixed(1)}k` : "0"}
          sub="mensal"
          c={deficit > 0 ? T.red : T.green}
        />
        <St
          l="Dívidas"
          v={`${(pieData[0].value / 1000).toFixed(1)}k`}
          sub={`${Math.round((pieData[0].value / totE) * 100)}%`}
          c={T.amber}
        />
      </div>

      {/* Pie chart */}
      <Cd>
        <SH c={T.purple}>Composição das despesas</SH>
        <div style={{ height: 180 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={75}
                dataKey="value"
                stroke="none"
              >
                {pieData.map((e, i) => (
                  <Cell key={i} fill={e.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(v) => `R$${v.toLocaleString("pt-BR")}`}
                contentStyle={{
                  background: T.bgCard,
                  border: `1px solid ${T.border}`,
                  borderRadius: 8,
                  fontSize: 12,
                  color: T.text,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 14,
            marginTop: 8,
          }}
        >
          {pieData.map((p, i) => (
            <span key={i} style={{ fontSize: 11, color: p.color }}>
              ● {p.name}: R${(p.value / 1000).toFixed(1)}k
            </span>
          ))}
        </div>
      </Cd>

      {/* Bar chart */}
      <Cd>
        <SH c={T.red}>Despesas por item</SH>
        <div style={{ height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={barData}
              layout="vertical"
              margin={{ left: 60, right: 10 }}
            >
              <XAxis
                type="number"
                tick={{ fill: T.textDim, fontSize: 10 }}
                axisLine={false}
              />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fill: T.textMuted, fontSize: 10 }}
                axisLine={false}
                width={58}
              />
              <Tooltip
                formatter={(v) => `R$${v.toLocaleString("pt-BR")}`}
                contentStyle={{
                  background: T.bgCard,
                  border: `1px solid ${T.border}`,
                  borderRadius: 8,
                  fontSize: 12,
                  color: T.text,
                }}
              />
              <Bar dataKey="val" radius={[0, 4, 4, 0]}>
                {barData.map((e, i) => (
                  <Cell key={i} fill={e.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Cd>

      {/* Editable inputs */}
      <Cd a={T.green}>
        <SH c={T.green}>Receitas (editável)</SH>
        {fin.income.map((it, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 6,
            }}
          >
            <span style={{ fontSize: 12, color: T.textMuted, width: 100 }}>
              {it.name}
            </span>
            <span style={{ fontSize: 12, color: T.textDim }}>R$</span>
            <input
              type="number"
              value={it.val}
              onChange={(e) => updInc(i, e.target.value)}
              style={{
                flex: 1,
                background: "rgba(255,255,255,.04)",
                border: "1px solid rgba(255,255,255,.08)",
                borderRadius: 7,
                padding: "8px 10px",
                color: T.text,
                fontSize: 13,
                fontFamily: mono,
              }}
            />
          </div>
        ))}
      </Cd>

      <Cd a={T.red}>
        <SH c={T.red}>Despesas (editável)</SH>
        {fin.expenses.map((it, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 5,
            }}
          >
            <span
              style={{
                fontSize: 11,
                color: catColors[it.cat],
                width: 100,
                textAlign: "right",
              }}
            >
              {it.name}
            </span>
            <span style={{ fontSize: 11, color: T.textDim }}>R$</span>
            <input
              type="number"
              value={it.val}
              onChange={(e) => updExp(i, e.target.value)}
              style={{
                flex: 1,
                background: "rgba(255,255,255,.04)",
                border: "1px solid rgba(255,255,255,.08)",
                borderRadius: 7,
                padding: "7px 9px",
                color: T.text,
                fontSize: 12,
                fontFamily: mono,
              }}
            />
          </div>
        ))}
      </Cd>
    </div>
  );
}

/* ══════════ ROUTINE (meditation + hooponopono + pomodoro) ══════════ */
function TabRoutine() {
  const today = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"][
    new Date().getDay()
  ];
  return (
    <div>
      <Cd>
        <SH c={T.purple} i={<Calendar size={13} />}>
          Rotina diária detalhada
        </SH>
        <p style={{ margin: "0 0 8px", fontSize: 12, color: T.textMuted }}>
          Inclui meditação matinal (5min), Ho'oponopono pré-noite, e Pomodoro
          nos estudos.
        </p>
        <div
          style={{
            display: "flex",
            gap: 5,
            flexWrap: "wrap",
            marginBottom: 10,
          }}
        >
          <Bdg c={T.purple} l="🧘 Meditação 5min" />
          <Bdg c={T.amber} l="✨ Ho'oponopono 5min" />
          <Bdg c={T.cyan} l="🍅 Pomodoro 25+5 × 3" />
        </div>
      </Cd>
      {ROUTINE_DATA.map((r) => {
        const isT = r.day === today;
        return (
          <Cd
            key={r.day}
            a={isT ? T.cyan : null}
            s={isT ? { background: `${T.cyan}06` } : {}}
          >
            <div
              style={{
                fontSize: 14,
                fontWeight: 800,
                color: isT ? T.cyan : T.text,
                fontFamily: mono,
                marginBottom: 10,
              }}
            >
              {r.day}
              {isT && " — HOJE"}
            </div>
            <div style={{ display: "grid", gap: 3 }}>
              {r.blocks.map((b, i) => {
                const isStudy = b.a.includes("ESTUDO");
                const isMed = b.a.includes("meditação");
                const isHo = b.a.includes("Ho'oponopono");
                return (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "7px 10px",
                      borderRadius: 7,
                      background: isStudy
                        ? `${T.cyan}08`
                        : isMed
                        ? `${T.purple}06`
                        : isHo
                        ? `${T.amber}06`
                        : "rgba(255,255,255,.015)",
                      border: `1px solid ${
                        isStudy
                          ? `${T.cyan}15`
                          : isMed
                          ? `${T.purple}15`
                          : isHo
                          ? `${T.amber}15`
                          : "rgba(255,255,255,.03)"
                      }`,
                    }}
                  >
                    <span
                      style={{ fontSize: 12, width: 20, textAlign: "center" }}
                    >
                      {b.icon}
                    </span>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        color: T.textDim,
                        fontFamily: mono,
                        width: 40,
                      }}
                    >
                      {b.t}
                    </span>
                    <span
                      style={{
                        fontSize: 12,
                        color: isStudy
                          ? T.cyan
                          : isMed
                          ? T.purple
                          : isHo
                          ? T.amber
                          : T.text,
                      }}
                    >
                      {b.a}
                    </span>
                  </div>
                );
              })}
            </div>
          </Cd>
        );
      })}

      <Cd a={T.cyan}>
        <SH c={T.cyan} i={<Timer size={13} />}>
          Pomodoro — como usar nos estudos
        </SH>
        <div style={{ fontSize: 12, color: T.textMuted, lineHeight: 1.8 }}>
          <div>
            <strong style={{ color: T.text }}>Bloco 1 (25min):</strong> Assistir
            aulas do curso + anotar conceitos-chave
          </div>
          <div>
            <strong style={{ color: T.text }}>Pausa (5min):</strong> Levantar,
            água, banheiro. NÃO celular.
          </div>
          <div>
            <strong style={{ color: T.text }}>Bloco 2 (25min):</strong> Executar
            o exercício prático da sessão
          </div>
          <div>
            <strong style={{ color: T.text }}>Pausa (5min):</strong> Alongar.
          </div>
          <div>
            <strong style={{ color: T.text }}>Bloco 3 (25min):</strong>{" "}
            Finalizar entregável + commitar/salvar
          </div>
          <div style={{ marginTop: 6, color: T.amber }}>
            Total: 75min de foco + 15min de pausa = 90min da sessão.
          </div>
        </div>
      </Cd>

      <Cd a={T.purple}>
        <SH c={T.purple} i={<Zap size={13} />}>
          Meditação + Ho'oponopono
        </SH>
        <div style={{ fontSize: 12, color: T.textMuted, lineHeight: 1.8 }}>
          <div>
            <strong style={{ color: T.purple }}>
              Meditação matinal (04:20, 5min):
            </strong>{" "}
            Sentar, olhos fechados. Respirar 4-4-4 (4s inspira, 4s segura, 4s
            expira). Sem app necessário. Foco em intenção do dia.
          </div>
          <div style={{ marginTop: 6 }}>
            <strong style={{ color: T.amber }}>
              Ho'oponopono (pré-noite, 5min):
            </strong>{" "}
            Repetir internamente: "Sinto muito. Me perdoe. Eu te amo. Sou
            grato." — 4 frases, aplicar a si mesmo, ao dia, às relações. Antes
            do jiu ou antes de dormir.
          </div>
          <div style={{ marginTop: 6, color: T.green }}>
            Esses 10min/dia são o mínimo que mantém sanidade com 2 filhos, gym
            05h, jiu, estudo e déficit financeiro.
          </div>
        </div>
      </Cd>
    </div>
  );
}

/* ══════════ CHECK-IN ══════════ */
function TabCI({ f, sf, sub, h }) {
  const ec = ["", T.red, T.red, T.amber, T.green, T.green];
  return (
    <div>
      <Cd a={T.amber}>
        <SH c={T.amber} i={<Send size={13} />}>
          Check-in semanal
        </SH>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Fl
            l="O que eu fiz?"
            v={f.done}
            o={(v) => sf({ ...f, done: v })}
            p="Treinos, estudos, projetos..."
            r={3}
          />
          <Fl
            l="O que travou?"
            v={f.blocked}
            o={(v) => sf({ ...f, blocked: v })}
            p="Sem julgamento"
            r={2}
          />
          <div>
            <label
              style={{
                display: "block",
                fontSize: 10,
                color: T.textMuted,
                marginBottom: 6,
                textTransform: "uppercase",
                fontFamily: mono,
              }}
            >
              Energia:{" "}
              <strong style={{ color: ec[f.energy] }}>{f.energy}/5</strong>
            </label>
            <div style={{ display: "flex", gap: 5 }}>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  onClick={() => sf({ ...f, energy: n })}
                  style={{
                    width: 40,
                    height: 34,
                    borderRadius: 7,
                    border: "none",
                    cursor: "pointer",
                    background:
                      n <= f.energy ? ec[f.energy] : "rgba(255,255,255,.04)",
                    color: n <= f.energy ? "#fff" : T.textDim,
                    fontWeight: 700,
                    fontSize: 14,
                    fontFamily: mono,
                  }}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
          <Fl
            l="1 prioridade"
            v={f.priority}
            o={(v) => sf({ ...f, priority: v })}
            p="A ÚNICA coisa"
            r={1}
          />
          <button
            onClick={sub}
            disabled={!f.done.trim()}
            style={{
              padding: "12px",
              borderRadius: 10,
              border: "none",
              cursor: f.done.trim() ? "pointer" : "not-allowed",
              background: f.done.trim() ? T.grad : "rgba(255,255,255,.04)",
              color: f.done.trim() ? "#fff" : T.textDim,
              fontWeight: 700,
              fontSize: 13,
              fontFamily: sans,
            }}
          >
            Salvar check-in
          </button>
        </div>
      </Cd>
      {h.length > 0 && (
        <Cd>
          <SH c={T.textMuted} i={<Clock size={13} />}>
            Histórico
          </SH>
          {h.map((x, i) => (
            <div
              key={i}
              style={{
                padding: "10px 0",
                borderBottom: `1px solid ${T.border}`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 5,
                }}
              >
                <span style={{ fontSize: 12, fontWeight: 700, color: T.text }}>
                  {x.date}
                </span>
                <Bdg c={ec[x.energy]} l={`${x.energy}/5`} />
              </div>
              <div
                style={{ fontSize: 12, color: T.textMuted, lineHeight: 1.5 }}
              >
                <div>
                  <strong style={{ color: "#cbd5e1" }}>Feito:</strong> {x.done}
                </div>
                {x.blocked && (
                  <div style={{ marginTop: 2 }}>
                    <strong style={{ color: "#cbd5e1" }}>Travou:</strong>{" "}
                    {x.blocked}
                  </div>
                )}
                {x.priority && (
                  <div style={{ marginTop: 2 }}>
                    <strong style={{ color: "#cbd5e1" }}>Prioridade:</strong>{" "}
                    {x.priority}
                  </div>
                )}
              </div>
            </div>
          ))}
        </Cd>
      )}
    </div>
  );
}

function Fl({ l, v, o, p, r }) {
  return (
    <div>
      <label
        style={{
          display: "block",
          fontSize: 10,
          color: T.textMuted,
          marginBottom: 5,
          textTransform: "uppercase",
          fontFamily: mono,
        }}
      >
        {l}
      </label>
      <textarea
        value={v}
        onChange={(e) => o(e.target.value)}
        placeholder={p}
        rows={r}
        style={{
          width: "100%",
          background: "rgba(255,255,255,.03)",
          border: "1px solid rgba(255,255,255,.08)",
          borderRadius: 9,
          padding: "10px 12px",
          color: T.text,
          fontSize: 13,
          resize: "vertical",
          fontFamily: sans,
          lineHeight: 1.5,
          boxSizing: "border-box",
        }}
      />
    </div>
  );
}
