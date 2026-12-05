import type { LangCode } from './types';

export type FishMatrixItemId =
  | 'a-tope'
  | 'sesgos'
  | 'verificar'
  | 'ni-puto-caso'
  | 'umbral-fanatico'
  | 'umbral-cunado'
  | 'snowden'
  | 'taleb'
  | 'netapadeh';

export interface FishMatrixItemCopy {
  kind: 'quadrant' | 'threshold' | 'zone';
  kindLabel: string;
  title: string;
  coords: string;
  summary: string;
  conceptSlug?: string;
}

export interface FishMatrixCopy {
  eyebrow: string;
  title: string;
  tapHint: string;
  axisYTitle: string;
  axisYSub: string;
  axisXTitle: string;
  axisXSub: string;
  low: string;
  high: string;
  qTopLeft: string;
  qTopRight: string;
  qBottomLeftLine1: string;
  qBottomLeftLine2: string;
  qBottomRightLine1: string;
  qBottomRightLine2: string;
  thresholdFanatic: string;
  thresholdCunado: string;
  zonePrefix: string;
  zoneSnowden: string;
  zoneTaleb: string;
  zoneNetapadeh: string;
  openConceptCta: string;
  items: Record<FishMatrixItemId, FishMatrixItemCopy>;
}

export const FISH_MATRIX_COPY: Record<LangCode, FishMatrixCopy> = {
  es: {
    eyebrow: 'Infografía interactiva · 2×2',
    title: 'Matriz Recuenco de Compra de Pescado',
    tapHint: 'Toca cualquier zona',
    axisYTitle: 'Conocimiento de lo que habla',
    axisYSub: '(Contextual y no trasladable)',
    axisXTitle: 'Inversión emocional en el área de conocimiento',
    axisXSub: '(Contextual y no trasladable)',
    low: 'Bajo',
    high: 'Alto',
    qTopLeft: 'A TOPE CON ÉL',
    qTopRight: 'OJITO · SESGOS',
    qBottomLeftLine1: 'OJITO',
    qBottomLeftLine2: 'VERIFICAR INFO',
    qBottomRightLine1: 'NI PUTO',
    qBottomRightLine2: 'CASO',
    thresholdFanatic: 'UMBRAL FANÁTICO',
    thresholdCunado: 'UMBRAL CUÑADO',
    zonePrefix: 'Zona',
    zoneSnowden: 'DAVE SNOWDEN',
    zoneTaleb: 'TALEB',
    zoneNetapadeh: 'NETAPADEH',
    openConceptCta: 'Abrir ficha',
    items: {
      'a-tope': {
        kind: 'quadrant',
        kindLabel: 'Cuadrante',
        title: 'A tope con él',
        coords: 'Alto conocimiento · Baja inversión emocional',
        summary:
          'Domina el dominio del que habla y mantiene distancia emocional suficiente para revisar sus tesis. Aquí es donde conviene comprar pescado, siempre recordando que la competencia es contextual y no trasladable.',
        conceptSlug: 'matriz-de-compra-de-pescado',
      },
      sesgos: {
        kind: 'quadrant',
        kindLabel: 'Cuadrante',
        title: 'Ojito · Sesgos',
        coords: 'Alto conocimiento · Alta inversión emocional',
        summary:
          'Sabe muchísimo de su materia, pero su ego, identidad o trinchera ideológica distorsionan partes del discurso. Compra las piezas técnicas sólidas y deja en el mostrador sus derrapes emocionales.',
        conceptSlug: 'sesgo',
      },
      verificar: {
        kind: 'quadrant',
        kindLabel: 'Cuadrante',
        title: 'Ojito · Verificar información',
        coords: 'Bajo conocimiento · Baja inversión emocional',
        summary:
          'No hay fanatismo ni mala fe, pero tampoco dominio real del tema. Puede repetir tópicos o medias verdades con aspecto razonable: antes de usar nada, toca contrastar con fuentes primarias.',
      },
      'ni-puto-caso': {
        kind: 'quadrant',
        kindLabel: 'Cuadrante',
        title: 'Ni puto caso',
        coords: 'Bajo conocimiento · Alta inversión emocional',
        summary:
          'La peor combinación posible: ignorancia contextual más carga emocional desbordada. Discutir aquí quema energía sin producir aprendizaje; el único filtro higiénico es pasar de largo.',
        conceptSlug: 'ni-puto-caso',
      },
      'umbral-fanatico': {
        kind: 'threshold',
        kindLabel: 'Umbral vertical',
        title: 'Umbral Fanático',
        coords: 'Frontera de inversión emocional',
        summary:
          'Línea a partir de la cual la identidad y la amígdala secuestran el criterio. Incluso mentes brillantes que cruzan este umbral defienden sus dogmas como zelotes en cuanto se cuestionan.',
        conceptSlug: 'umbral-cunado-y-fanatico',
      },
      'umbral-cunado': {
        kind: 'threshold',
        kindLabel: 'Umbral horizontal',
        title: 'Umbral Cuñado',
        coords: 'Frontera mínima de conocimiento contextual',
        summary:
          'Suelo mínimo de conocimiento real sobre el tema concreto. Por debajo de esta línea, las afirmaciones rotundas son puro cuñadismo aunque vengan de alguien brillante en otra disciplina.',
        conceptSlug: 'umbral-cunado-y-fanatico',
      },
      snowden: {
        kind: 'zone',
        kindLabel: 'Zona referente',
        title: 'Zona Dave Snowden',
        coords: 'Alto conocimiento · Inversión emocional contenida',
        summary:
          'Arquetipo de referente en complejidad y sensemaking dentro del cuadrante «A tope con él»: máximo rigor en su dominio sin que el dogma bloquee el análisis, aunque sin convertirse nunca en zelote.',
        conceptSlug: 'sensemaking',
      },
      taleb: {
        kind: 'zone',
        kindLabel: 'Zona referente',
        title: 'Zona Taleb',
        coords: 'Alto conocimiento · Cabalgando el Umbral Fanático',
        summary:
          'Genialidad analítica enorme (skin in the game, asimetrías, antifragilidad) situada justo sobre el Umbral Fanático: oro puro en su campo, pero obliga a filtrar sus arrebatos y sesgos fuera de pista.',
        conceptSlug: 'skin-in-the-game',
      },
      netapadeh: {
        kind: 'zone',
        kindLabel: 'Zona de riesgo',
        title: 'Zona NETAPADEH',
        coords: 'Franja centro-inferior · Cruza ambos umbrales',
        summary:
          'La gran zona gris donde vive casi todo el ruido opinador: conocimiento a medias (rozando o cayendo bajo el Umbral Cuñado) mezclado con carga emocional que cruza el Umbral Fanático. Suena plausible, pero es pescado en mal estado.',
        conceptSlug: 'zona-netapadeh',
      },
    },
  },

  en: {
    eyebrow: 'Interactive Infographic · 2×2',
    title: 'Recuenco Fish-Buying Matrix',
    tapHint: 'Tap any zone',
    axisYTitle: 'Knowledge of the subject',
    axisYSub: '(Contextual & non-transferable)',
    axisXTitle: 'Emotional investment in the domain',
    axisXSub: '(Contextual & non-transferable)',
    low: 'Low',
    high: 'High',
    qTopLeft: 'ALL IN WITH THEM',
    qTopRight: 'WATCH OUT · BIASES',
    qBottomLeftLine1: 'WATCH OUT',
    qBottomLeftLine2: 'VERIFY INFO',
    qBottomRightLine1: 'IGNORE',
    qBottomRightLine2: 'COMPLETELY',
    thresholdFanatic: 'FANATIC THRESHOLD',
    thresholdCunado: 'ARMCHAIR THRESHOLD',
    zonePrefix: 'Zone',
    zoneSnowden: 'DAVE SNOWDEN',
    zoneTaleb: 'TALEB',
    zoneNetapadeh: 'NETAPADEH',
    openConceptCta: 'Open entry',
    items: {
      'a-tope': {
        kind: 'quadrant',
        kindLabel: 'Quadrant',
        title: 'All in with them (A tope con él)',
        coords: 'High knowledge · Low emotional investment',
        summary:
          'Deep mastery of the specific topic with enough emotional detachment to revise views. This is where you buy the fresh fish—remembering that mastery never transfers automatically to other domains.',
        conceptSlug: 'matriz-de-compra-de-pescado',
      },
      sesgos: {
        kind: 'quadrant',
        kindLabel: 'Quadrant',
        title: 'Watch out · Biases (Ojito - Sesgos)',
        coords: 'High knowledge · High emotional investment',
        summary:
          'Genuine domain depth paired with ego, identity, or tribal stakes that skew judgment. Keep the sharp technical insights and leave the ideological overdrive on the counter.',
        conceptSlug: 'sesgo',
      },
      verificar: {
        kind: 'quadrant',
        kindLabel: 'Quadrant',
        title: 'Watch out · Verify info',
        coords: 'Low knowledge · Low emotional investment',
        summary:
          'No fanaticism or bad faith, but not enough domain mastery either. They may repeat plausible clichés or half-truths—always verify against primary evidence before acting.',
      },
      'ni-puto-caso': {
        kind: 'quadrant',
        kindLabel: 'Quadrant',
        title: 'Ignore completely (Ni puto caso)',
        coords: 'Low knowledge · High emotional investment',
        summary:
          'The lethal combination: shallow contextual knowledge plus high emotional heat. Debating here burns energy without yielding insight—the only sane hygiene move is to walk away.',
        conceptSlug: 'ni-puto-caso',
      },
      'umbral-fanatico': {
        kind: 'threshold',
        kindLabel: 'Vertical threshold',
        title: 'Fanatic Threshold (Umbral Fanático)',
        coords: 'Emotional investment boundary',
        summary:
          'The line past which identity and the amygdala hijack reasoning. Even brilliant experts who cross it react like zealots whenever their sacred theses are questioned.',
        conceptSlug: 'umbral-cunado-y-fanatico',
      },
      'umbral-cunado': {
        kind: 'threshold',
        kindLabel: 'Horizontal threshold',
        title: 'Armchair Expert Threshold (Umbral Cuñado)',
        coords: 'Minimum contextual knowledge floor',
        summary:
          'The baseline of real craft knowledge on the topic at hand. Below this line, sweeping certainty is pure armchair punditry—even when spoken by someone brilliant in another field.',
        conceptSlug: 'umbral-cunado-y-fanatico',
      },
      snowden: {
        kind: 'zone',
        kindLabel: 'Reference zone',
        title: 'Dave Snowden Zone',
        coords: 'High knowledge · Contained emotional stake',
        summary:
          'Archetype of complexity and sensemaking mastery inside the upper-left quadrant: deep craft rigor without ideological capture, while still avoiding uncritical zealotry.',
        conceptSlug: 'sensemaking',
      },
      taleb: {
        kind: 'zone',
        kindLabel: 'Reference zone',
        title: 'Taleb Zone',
        coords: 'High knowledge · Riding the Fanatic Threshold',
        summary:
          'Enormous analytical brilliance (skin in the game, asymmetry, antifragility) perched directly on the Fanatic Threshold: pure gold in-domain, requiring active bias filtering whenever emotion takes over.',
        conceptSlug: 'skin-in-the-game',
      },
      netapadeh: {
        kind: 'zone',
        kindLabel: 'Danger zone',
        title: 'NETAPADEH Zone',
        coords: 'Lower-center span · Crosses both thresholds',
        summary:
          'The sprawling gray zone where most public punditry lives: half-baked knowledge hovering around or below the Armchair Threshold mixed with emotional heat crossing the Fanatic Threshold. Plausible-sounding spoiled fish.',
        conceptSlug: 'zona-netapadeh',
      },
    },
  },

  fr: {
    eyebrow: 'Infographie interactive · 2×2',
    title: 'Matrice Recuenco d’achat de poisson',
    tapHint: 'Touchez une zone',
    axisYTitle: 'Maîtrise du sujet évoqué',
    axisYSub: '(Contextuelle et non transférable)',
    axisXTitle: 'Investissement émotionnel dans le domaine',
    axisXSub: '(Contextuel et non transférable)',
    low: 'Faible',
    high: 'Élevé',
    qTopLeft: 'À FOND AVEC LUI',
    qTopRight: 'GARE AUX BIAIS',
    qBottomLeftLine1: 'ATTENTION',
    qBottomLeftLine2: 'VÉRIFIER L’INFO',
    qBottomRightLine1: 'ZÉRO',
    qBottomRightLine2: 'ATTENTION',
    thresholdFanatic: 'SEUIL FANATIQUE',
    thresholdCunado: 'SEUIL BEAUF',
    zonePrefix: 'Zone',
    zoneSnowden: 'DAVE SNOWDEN',
    zoneTaleb: 'TALEB',
    zoneNetapadeh: 'NETAPADEH',
    openConceptCta: 'Ouvrir la fiche',
    items: {
      'a-tope': {
        kind: 'quadrant',
        kindLabel: 'Quadrant',
        title: 'À fond avec lui (A tope con él)',
        coords: 'Forte maîtrise · Faible charge émotionnelle',
        summary:
          'Maîtrise réelle du sujet avec assez de recul émotionnel pour réviser ses thèses. C’est ici que l’on achète le poisson frais, sans jamais oublier que la compétence reste contextuelle.',
        conceptSlug: 'matriz-de-compra-de-pescado',
      },
      sesgos: {
        kind: 'quadrant',
        kindLabel: 'Quadrant',
        title: 'Gare aux biais (Ojito - Sesgos)',
        coords: 'Forte maîtrise · Forte charge émotionnelle',
        summary:
          'Expertise indiscutable, mais déformée par l’ego, l’identité ou le camp idéologique. Gardez les pièces techniques solides et laissez les dérapages émotionnels sur l’étal.',
        conceptSlug: 'sesgo',
      },
      verificar: {
        kind: 'quadrant',
        kindLabel: 'Quadrant',
        title: 'Attention · Vérifier l’info',
        coords: 'Faible maîtrise · Faible charge émotionnelle',
        summary:
          'Pas de fanatisme ni de mauvaise foi, mais pas non plus de vraie maîtrise. Peut relayer des lieux communs d’apparence raisonnable : toujours recouper avant d’agir.',
      },
      'ni-puto-caso': {
        kind: 'quadrant',
        kindLabel: 'Quadrant',
        title: 'Ni puto caso (Ignorer totalement)',
        coords: 'Faible maîtrise · Forte charge émotionnelle',
        summary:
          'La combinaison fatale : méconnaissance du terrain et passion débordante. Débattre ici consomme de l’énergie sans rien produire ; le seul réflexe sain est de passer son chemin.',
        conceptSlug: 'ni-puto-caso',
      },
      'umbral-fanatico': {
        kind: 'threshold',
        kindLabel: 'Seuil vertical',
        title: 'Seuil Fanatique (Umbral Fanático)',
        coords: 'Frontière d’investissement émotionnel',
        summary:
          'Ligne au-delà de laquelle l’identité et l’amygdale prennent le contrôle du jugement. Même des esprits brillants réagissent alors en zélotes dès qu’on touche à leurs dogmes.',
        conceptSlug: 'umbral-cunado-y-fanatico',
      },
      'umbral-cunado': {
        kind: 'threshold',
        kindLabel: 'Seuil horizontal',
        title: 'Seuil Beauf (Umbral Cuñado)',
        coords: 'Plancher minimal de connaissance contextuelle',
        summary:
          'Niveau minimal de connaissance réelle sur le sujet précis. En dessous, les certitudes tranchées relèvent du café du commerce, même chez un expert d’une autre discipline.',
        conceptSlug: 'umbral-cunado-y-fanatico',
      },
      snowden: {
        kind: 'zone',
        kindLabel: 'Zone de référence',
        title: 'Zone Dave Snowden',
        coords: 'Forte maîtrise · Charge émotionnelle contenue',
        summary:
          'Archétype du maître en complexité et sensemaking dans le quadrant supérieur gauche : rigueur maximale sur son terrain sans basculer dans le fanatisme.',
        conceptSlug: 'sensemaking',
      },
      taleb: {
        kind: 'zone',
        kindLabel: 'Zone de référence',
        title: 'Zone Taleb',
        coords: 'Forte maîtrise · À cheval sur le Seuil Fanatique',
        summary:
          'Brillance analytique majeure (skin in the game, asymétries, antifragilité) posée pile sur le Seuil Fanatique : précieux dans son domaine, mais à filtrer dès que l’émotion déborde.',
        conceptSlug: 'skin-in-the-game',
      },
      netapadeh: {
        kind: 'zone',
        kindLabel: 'Zone à risque',
        title: 'Zone NETAPADEH',
        coords: 'Bande centre-basse · Traverse les deux seuils',
        summary:
          'La vaste zone grise du bruit médiatique : savoir superficiel frôlant ou chutant sous le Seuil Beauf, mêlé à un ego qui franchit le Seuil Fanatique. Plausible en surface, avarié au fond.',
        conceptSlug: 'zona-netapadeh',
      },
    },
  },

  pt: {
    eyebrow: 'Infografia interativa · 2×2',
    title: 'Matriz Recuenco de Compra de Peixe',
    tapHint: 'Toca numa zona',
    axisYTitle: 'Conhecimento do que fala',
    axisYSub: '(Contextual e não transferível)',
    axisXTitle: 'Investimento emocional na área',
    axisXSub: '(Contextual e não transferível)',
    low: 'Baixo',
    high: 'Alto',
    qTopLeft: 'A TOPO COM ELE',
    qTopRight: 'CUIDADO · VIESES',
    qBottomLeftLine1: 'CUIDADO',
    qBottomLeftLine2: 'VERIFICAR INFO',
    qBottomRightLine1: 'NEM LIGAR',
    qBottomRightLine2: 'NENHUM',
    thresholdFanatic: 'LIMIAR FANÁTICO',
    thresholdCunado: 'LIMIAR PALPITEIRO',
    zonePrefix: 'Zona',
    zoneSnowden: 'DAVE SNOWDEN',
    zoneTaleb: 'TALEB',
    zoneNetapadeh: 'NETAPADEH',
    openConceptCta: 'Abrir ficha',
    items: {
      'a-tope': {
        kind: 'quadrant',
        kindLabel: 'Quadrante',
        title: 'A topo com ele (A tope con él)',
        coords: 'Alto conhecimento · Baixo investimento emocional',
        summary:
          'Domina o tema e mantém distância emocional suficiente para rever teses. É aqui que convém comprar peixe fresco, lembrando sempre que a competência é contextual e não transferível.',
        conceptSlug: 'matriz-de-compra-de-pescado',
      },
      sesgos: {
        kind: 'quadrant',
        kindLabel: 'Quadrante',
        title: 'Cuidado · Vieses (Ojito - Sesgos)',
        coords: 'Alto conhecimento · Alto investimento emocional',
        summary:
          'Sabe imenso da sua área, mas o ego, a identidade ou a trincheira distorcem o discurso. Aproveita as peças técnicas sólidas e deixa os derrapes emocionais na banca.',
        conceptSlug: 'sesgo',
      },
      verificar: {
        kind: 'quadrant',
        kindLabel: 'Quadrante',
        title: 'Cuidado · Verificar informação',
        coords: 'Baixo conhecimento · Baixo investimento emocional',
        summary:
          'Não há fanatismo nem má-fé, mas falta domínio real do assunto. Pode repetir chavões razoáveis na aparência: antes de usar qualquer ideia, confirma nas fontes.',
      },
      'ni-puto-caso': {
        kind: 'quadrant',
        kindLabel: 'Quadrante',
        title: 'Ni puto caso (Nem ligar nenhum)',
        coords: 'Baixo conhecimento · Alto investimento emocional',
        summary:
          'A combinação letal: ignorância contextual somada a carga emocional transbordante. Discutir aqui só queima energia; o único gesto higiénico é passar ao lado.',
        conceptSlug: 'ni-puto-caso',
      },
      'umbral-fanatico': {
        kind: 'threshold',
        kindLabel: 'Limiar vertical',
        title: 'Limiar Fanático (Umbral Fanático)',
        coords: 'Fronteira de investimento emocional',
        summary:
          'Linha a partir da qual a identidade e a amígdala sequestram o critério. Mesmo mentes brilhantes que a cruzam reagem como zelotes quando os seus dogmas são tocados.',
        conceptSlug: 'umbral-cunado-y-fanatico',
      },
      'umbral-cunado': {
        kind: 'threshold',
        kindLabel: 'Limiar horizontal',
        title: 'Limiar Palpiteiro (Umbral Cuñado)',
        coords: 'Patamar mínimo de conhecimento contextual',
        summary:
          'Base mínima de conhecimento real sobre o tema em causa. Abaixo desta linha, certezas absolutas são puro palpitismo de balcão — mesmo vindas de alguém brilhante noutra área.',
        conceptSlug: 'umbral-cunado-y-fanatico',
      },
      snowden: {
        kind: 'zone',
        kindLabel: 'Zona de referência',
        title: 'Zona Dave Snowden',
        coords: 'Alto conhecimento · Carga emocional contida',
        summary:
          'Arquétipo de referência em complexidade e sensemaking no quadrante superior esquerdo: rigor máximo no seu domínio sem captura dogmática.',
        conceptSlug: 'sensemaking',
      },
      taleb: {
        kind: 'zone',
        kindLabel: 'Zona de referência',
        title: 'Zona Taleb',
        coords: 'Alto conhecimento · Em cima do Limiar Fanático',
        summary:
          'Brilhantismo analítico enorme (skin in the game, assimetrias, antifragilidade) posicionado sobre o Limiar Fanático: ouro puro na sua área, mas exige filtro constante aos excessos.',
        conceptSlug: 'skin-in-the-game',
      },
      netapadeh: {
        kind: 'zone',
        kindLabel: 'Zona de risco',
        title: 'Zona NETAPADEH',
        coords: 'Faixa centro-inferior · Cruza ambos os limiares',
        summary:
          'A grande zona cinzenta do ruído opinativo: conhecimento a meias (abaixo ou junto ao Limiar Palpiteiro) misturado com paixão que cruza o Limiar Fanático. Parece plausível, mas é peixe estragado.',
        conceptSlug: 'zona-netapadeh',
      },
    },
  },

  de: {
    eyebrow: 'Interaktive Infografik · 2×2',
    title: 'Recuenco-Fischkauf-Matrix',
    tapHint: 'Bereich antippen',
    axisYTitle: 'Sachkenntnis im Thema',
    axisYSub: '(Kontextabhängig & nicht übertragbar)',
    axisXTitle: 'Emotionale Bindung ans Wissensgebiet',
    axisXSub: '(Kontextabhängig & nicht übertragbar)',
    low: 'Niedrig',
    high: 'Hoch',
    qTopLeft: 'VOLL DABEI',
    qTopRight: 'VORSICHT · BIASES',
    qBottomLeftLine1: 'VORSICHT',
    qBottomLeftLine2: 'INFOS PRÜFEN',
    qBottomRightLine1: 'KOMPLETT',
    qBottomRightLine2: 'IGNORIEREN',
    thresholdFanatic: 'FANATIKER-SCHWELLE',
    thresholdCunado: 'STAMMTISCH-SCHWELLE',
    zonePrefix: 'Zone',
    zoneSnowden: 'DAVE SNOWDEN',
    zoneTaleb: 'TALEB',
    zoneNetapadeh: 'NETAPADEH',
    openConceptCta: 'Eintrag öffnen',
    items: {
      'a-tope': {
        kind: 'quadrant',
        kindLabel: 'Quadrant',
        title: 'Voll dabei (A tope con él)',
        coords: 'Hohes Fachwissen · Geringe emotionale Bindung',
        summary:
          'Beherrscht das Thema tiefgehend und bleibt emotional distanziert genug für Korrekturen. Hier kauft man frischen Fisch — stets bewusst, dass Kompetenz nicht auf andere Felder übertragbar ist.',
        conceptSlug: 'matriz-de-compra-de-pescado',
      },
      sesgos: {
        kind: 'quadrant',
        kindLabel: 'Quadrant',
        title: 'Vorsicht · Biases (Ojito - Sesgos)',
        coords: 'Hohes Fachwissen · Hohe emotionale Bindung',
        summary:
          'Enormes Fachwissen, doch Ego, Identität oder Lagerdenken verzerren Teile des Urteils. Die starken Fachstücke mitnehmen, die emotionalen Entgleisungen liegen lassen.',
        conceptSlug: 'sesgo',
      },
      verificar: {
        kind: 'quadrant',
        kindLabel: 'Quadrant',
        title: 'Vorsicht · Infos prüfen',
        coords: 'Geringes Fachwissen · Geringe emotionale Bindung',
        summary:
          'Kein Fanatismus und keine böse Absicht, aber auch keine echte Tiefe. Klingt oft vernünftig, reproduziert jedoch leicht Klischees: erst gegen Primärquellen prüfen.',
      },
      'ni-puto-caso': {
        kind: 'quadrant',
        kindLabel: 'Quadrant',
        title: 'Ni puto caso (Komplett ignorieren)',
        coords: 'Geringes Fachwissen · Hohe emotionale Bindung',
        summary:
          'Die fatale Mischung: fehlende Sachkenntnis plus überhitzte Emotion. Debatten verbrennen hier nur Energie ohne Erkenntnisgewinn — die einzig gesunde Hygiene ist Ignorieren.',
        conceptSlug: 'ni-puto-caso',
      },
      'umbral-fanatico': {
        kind: 'threshold',
        kindLabel: 'Vertikale Schwelle',
        title: 'Fanatiker-Schwelle (Umbral Fanático)',
        coords: 'Grenze der emotionalen Bindung',
        summary:
          'Ab dieser Linie übernehmen Identität und Amygdala das Ruder. Selbst brillante Köpfe reagieren jenseits dieser Schwelle wie Zeloten, sobald ihre Dogmen berührt werden.',
        conceptSlug: 'umbral-cunado-y-fanatico',
      },
      'umbral-cunado': {
        kind: 'threshold',
        kindLabel: 'Horizontale Schwelle',
        title: 'Stammtisch-Schwelle (Umbral Cuñado)',
        coords: 'Mindestniveau kontextueller Sachkenntnis',
        summary:
          'Die Untergrenze echter Fachkompetenz im konkreten Thema. Darunter sind apodiktische Urteile reines Stammtischgerede — selbst von Koryphäen anderer Disziplinen.',
        conceptSlug: 'umbral-cunado-y-fanatico',
      },
      snowden: {
        kind: 'zone',
        kindLabel: 'Referenzzone',
        title: 'Zone Dave Snowden',
        coords: 'Hohes Wissen · Kontrollierte emotionale Bindung',
        summary:
          'Archetyp für Komplexität und Sensemaking im linken oberen Quadranten: höchste fachliche Schärfe ohne dogmatische Verengung — ohne je zum blinden Gefolgsmann zu werden.',
        conceptSlug: 'sensemaking',
      },
      taleb: {
        kind: 'zone',
        kindLabel: 'Referenzzone',
        title: 'Zone Taleb',
        coords: 'Hohes Wissen · Direkt auf der Fanatiker-Schwelle',
        summary:
          'Überragende analytische Brillanz (Skin in the Game, Asymmetrie, Antifragilität) direkt auf der Fanatiker-Schwelle: pures Gold im Kernthema, erfordert aber aktiven Bias-Filter.',
        conceptSlug: 'skin-in-the-game',
      },
      netapadeh: {
        kind: 'zone',
        kindLabel: 'Gefahrenzone',
        title: 'Zone NETAPADEH',
        coords: 'Zentral-untere Zone · Kreuzt beide Schwellen',
        summary:
          'Die breite Grauzone des öffentlichen Meinungsrauschens: Halbwissen rund um oder unter der Stammtisch-Schwelle, gekoppelt mit emotionaler Aufladung über die Fanatiker-Schwelle hinaus.',
        conceptSlug: 'zona-netapadeh',
      },
    },
  },

  ja: {
    eyebrow: 'インタラクティブ図解 · 2×2',
    title: 'レクエンコの魚買いマトリクス',
    tapHint: '各エリアをタップ',
    axisYTitle: '語っている領域への知識',
    axisYSub: '（文脈依存・他領域へ転用不可）',
    axisXTitle: 'その知識領域への感情的投資',
    axisXSub: '（文脈依存・他領域へ転用不可）',
    low: '低い',
    high: '高い',
    qTopLeft: '全力で乗る',
    qTopRight: '要注意・バイアス',
    qBottomLeftLine1: '要注意',
    qBottomLeftLine2: '情報検証',
    qBottomRightLine1: '完全スルー',
    qBottomRightLine2: '(Ni puto caso)',
    thresholdFanatic: '狂信しきい値',
    thresholdCunado: '知ったかしきい値',
    zonePrefix: 'ゾーン',
    zoneSnowden: 'DAVE SNOWDEN',
    zoneTaleb: 'TALEB',
    zoneNetapadeh: 'NETAPADEH',
    openConceptCta: '解説を開く',
    items: {
      'a-tope': {
        kind: 'quadrant',
        kindLabel: '象限',
        title: '全力で乗る（A tope con él）',
        coords: '高い専門知識 · 低い感情的投資',
        summary:
          'テーマを深く理解しつつ、仮説を修正できるだけの感情的距離を保っている領域。新鮮な魚を買うべき場所だが、知識は常に文脈依存で他分野へ自動移転しない。',
        conceptSlug: 'matriz-de-compra-de-pescado',
      },
      sesgos: {
        kind: 'quadrant',
        kindLabel: '象限',
        title: '要注意・バイアス（Ojito - Sesgos）',
        coords: '高い専門知識 · 高い感情的投資',
        summary:
          '専門的な洞察は極めて高いが、自我や陣営意識が判断を歪める領域。技術的に優れた部分だけを買い、感情的な暴走は店頭に残す必要がある。',
        conceptSlug: 'sesgo',
      },
      verificar: {
        kind: 'quadrant',
        kindLabel: '象限',
        title: '要注意・情報検証',
        coords: '低い専門知識 · 低い感情的投資',
        summary:
          '狂信や悪意はないが、領域への実地知識も足りない。もっともらしい通説や半端な情報を繰り返しがちなので、採用前に一次情報での検証が不可欠。',
      },
      'ni-puto-caso': {
        kind: 'quadrant',
        kindLabel: '象限',
        title: '完全スルー（Ni puto caso）',
        coords: '低い専門知識 · 高い感情的投資',
        summary:
          '文脈知識の欠如と過剰な感情的執着が重なる最悪の象限。議論しても消耗するだけで学びはないため、知的衛生として完全に相手にしないのが正解。',
        conceptSlug: 'ni-puto-caso',
      },
      'umbral-fanatico': {
        kind: 'threshold',
        kindLabel: '垂直しきい値',
        title: '狂信しきい値（Umbral Fanático）',
        coords: '感情的投資の臨界線',
        summary:
          'ここを越えるとアイデンティティと扁桃体が判断を乗っ取る境界線。どれほど優秀な頭脳でも、この線を越えた主題では狂信者（ゼロット）のように反応する。',
        conceptSlug: 'umbral-cunado-y-fanatico',
      },
      'umbral-cunado': {
        kind: 'threshold',
        kindLabel: '水平しきい値',
        title: '知ったかしきい値（Umbral Cuñado）',
        coords: '文脈知識の最低ライン',
        summary:
          'その主題を語るための実地知識の最低ライン。ここを下回る断定は、別分野の権威であっても単なる「知ったかぶり（クニャード）」に過ぎない。',
        conceptSlug: 'umbral-cunado-y-fanatico',
      },
      snowden: {
        kind: 'zone',
        kindLabel: '参照ゾーン',
        title: 'Dave Snowdenゾーン',
        coords: '高知識 · 抑制された感情投資',
        summary:
          '複雑系とセンスメイキングにおける専門家の典型。左上象限に位置し、領域内での圧倒的な厳密さと感情的節度を兼ね備える（ただし盲信は禁物）。',
        conceptSlug: 'sensemaking',
      },
      taleb: {
        kind: 'zone',
        kindLabel: '参照ゾーン',
        title: 'Talebゾーン',
        coords: '高知識 · 狂信しきい値上',
        summary:
          'スキン・イン・ザ・ゲームや非対称性に関する卓越した洞察を持ちつつ、ちょうど狂信しきい値をまたぐ領域。宝の山だがバイアスの選別が必須。',
        conceptSlug: 'skin-in-the-game',
      },
      netapadeh: {
        kind: 'zone',
        kindLabel: '警戒ゾーン',
        title: 'NETAPADEHゾーン',
        coords: '中央下部 · 両しきい値を横断',
        summary:
          '世間の評論やSNSノイズの大半が密集するグレーゾーン。知ったかしきい値付近の半端な知識と狂信しきい値を越える感情が交差し、一見もっともらしくても中身が腐っている。',
        conceptSlug: 'zona-netapadeh',
      },
    },
  },

  zh: {
    eyebrow: '交互图解 · 2×2',
    title: 'Recuenco 买鱼矩阵',
    tapHint: '点击任意区域',
    axisYTitle: '对所谈领域的真实认知',
    axisYSub: '（语境相关且不可迁移）',
    axisXTitle: '对该知识领域的情感投入',
    axisXSub: '（语境相关且不可迁移）',
    low: '低',
    high: '高',
    qTopLeft: '全力采信',
    qTopRight: '小心偏见',
    qBottomLeftLine1: '小心',
    qBottomLeftLine2: '核实信息',
    qBottomRightLine1: '直接无视',
    qBottomRightLine2: '(Ni puto caso)',
    thresholdFanatic: '狂热阈值',
    thresholdCunado: '懂王阈值',
    zonePrefix: '区域',
    zoneSnowden: 'DAVE SNOWDEN',
    zoneTaleb: 'TALEB',
    zoneNetapadeh: 'NETAPADEH',
    openConceptCta: '打开词条',
    items: {
      'a-tope': {
        kind: 'quadrant',
        kindLabel: '象限',
        title: '全力采信（A tope con él）',
        coords: '高认知 · 低情感投入',
        summary:
          '精通所谈领域，且保持足够的情感距离以随时修正观点。这是最值得买鱼的区域，但仍须牢记专业能力受限于语境、无法自动跨界迁移。',
        conceptSlug: 'matriz-de-compra-de-pescado',
      },
      sesgos: {
        kind: 'quadrant',
        kindLabel: '象限',
        title: '小心偏见（Ojito - Sesgos）',
        coords: '高认知 · 高情感投入',
        summary:
          '在本领域功底极深，但自我、身份认同或阵营立场会扭曲部分判断。买走硬核专业洞见，把情绪化失控的部分留在摊位上。',
        conceptSlug: 'sesgo',
      },
      verificar: {
        kind: 'quadrant',
        kindLabel: '象限',
        title: '小心核实信息',
        coords: '低认知 · 低情感投入',
        summary:
          '没有狂热立场或恶意，但也缺乏真正的一线认知。往往会善意复述听起来合理的陈词滥调或半真半假的信息，采纳前务必查证一手来源。',
      },
      'ni-puto-caso': {
        kind: 'quadrant',
        kindLabel: '象限',
        title: '直接无视（Ni puto caso）',
        coords: '低认知 · 高情感投入',
        summary:
          '最致命的组合：缺乏语境知识却情绪拉满。在这里争论只会白白耗损精力，唯一符合认知卫生的做法就是直接忽略。',
        conceptSlug: 'ni-puto-caso',
      },
      'umbral-fanatico': {
        kind: 'threshold',
        kindLabel: '纵向阈值',
        title: '狂热阈值（Umbral Fanático）',
        coords: '情感投入警戒线',
        summary:
          '一旦越过此线，身份认同与杏仁核就会接管判断。哪怕极其聪明的专家，只要跨过狂热阈值，在教条受挑战时也会像狂热信徒一样应激。',
        conceptSlug: 'umbral-cunado-y-fanatico',
      },
      'umbral-cunado': {
        kind: 'threshold',
        kindLabel: '横向阈值',
        title: '懂王阈值（Umbral Cuñado）',
        coords: '语境知识最低门槛',
        summary:
          '讨论某一具体议题所需的最低真实知识底线。低于此线却斩钉截铁下判断，即便发言者在别的领域很牛，本质也只是“饭桌懂王”。',
        conceptSlug: 'umbral-cunado-y-fanatico',
      },
      snowden: {
        kind: 'zone',
        kindLabel: '标杆区域',
        title: 'Dave Snowden 区域',
        coords: '高认知 · 情感投入克制',
        summary:
          '复杂性科学与意义建构（Sensemaking）专家的典型位置：身处左上象限，专业严谨且不被教条绑架，但仍需避免盲目崇拜。',
        conceptSlug: 'sensemaking',
      },
      taleb: {
        kind: 'zone',
        kindLabel: '标杆区域',
        title: 'Taleb 区域',
        coords: '高认知 · 横跨狂热阈值',
        summary:
          '在风险共担、不对称与反脆弱方面洞见非凡，却正好骑在狂热阈值上：专业含金量极高，但越界或情绪上头时必须主动过滤偏见。',
        conceptSlug: 'skin-in-the-game',
      },
      netapadeh: {
        kind: 'zone',
        kindLabel: '高危灰区',
        title: 'NETAPADEH 区域',
        coords: '中下核心带 · 横跨双阈值',
        summary:
          '绝大多数舆论噪音与半吊子点评聚集的巨大灰区：认知游走在懂王阈值上下，同时情绪越过狂热阈值；听起来似是而非，实则是变质的鱼。',
        conceptSlug: 'zona-netapadeh',
      },
    },
  },
};
