import type { Product } from "@/features/products/types/product.types";

export type ProblemPillarId =
  | "stomach-detox"
  | "energy-vitality"
  | "pressure-joints"
  | "womens-care";

export type ProblemPillar = {
  id: ProblemPillarId;
  title: string;
  swahiliTag: string;
  signsText: string;
  remediesPreview: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  searchKeywords: string[];
};

export const PROBLEM_PILLARS: readonly ProblemPillar[] = [
  {
    id: "stomach-detox",
    title: "Stomach, Acid, Ulcers & Detox",
    swahiliTag: "Tumbo na Gesi",
    signsText:
      "Chest burn after food, bloating, stomach ulcers, gas, or hard stool.",
    remediesPreview: "Aci-Cure · Activated Charcoal · Senna · Psyllium Husk",
    ctaLabel: "See stomach remedies",
    image: "/images/storefront/problem-tumbo-relief.jpg",
    imageAlt:
      "Kenyan adult seated at a bright kitchen table smiling with stomach comfort and warm herbal tea",
    searchKeywords: [
      "tumbo",
      "gesi",
      "acid",
      "acidity",
      "heartburn",
      "ulcer",
      "ulcers",
      "vidonda",
      "bloating",
      "stomach",
      "digestion",
      "constipation",
      "choo",
      "detox",
      "cleanse",
      "liver",
      "probiotic",
      "gut",
      "weight",
      "slim",
    ],
  },
  {
    id: "energy-vitality",
    title: "Energy, Tiredness & Men's Vitality",
    swahiliTag: "Nguvu na Uchovu",
    signsText:
      "Waking up tired, heavy work stress, poor sleep, or men's stamina & prostate care.",
    remediesPreview: "Men's Vitality · Muiri · Shilajit · Ashwagandha",
    ctaLabel: "See energy & men's care",
    image: "/images/storefront/problem-nguvu-vitality.jpg",
    imageAlt:
      "Kenyan working man outdoors in warm morning light looking rested and energized",
    searchKeywords: [
      "nguvu",
      "uchovu",
      "energy",
      "tired",
      "tiredness",
      "fatigue",
      "stamina",
      "vitality",
      "men",
      "mens",
      "prostate",
      "muiri",
      "stress",
      "sleep",
      "usingizi",
      "brain",
      "focus",
      "memory",
      "weakness",
      "maca",
      "shilajit",
    ],
  },
  {
    id: "pressure-joints",
    title: "Pressure, Sugar & Joint Pain",
    swahiliTag: "Pressure, Sukari na Mifupa",
    signsText:
      "High blood pressure, blood sugar worries, stiff knees, or morning joint aches.",
    remediesPreview: "Hypertension Care · Dia-Cure · Arthritis · Black Jack",
    ctaLabel: "See pressure & joint care",
    image: "/images/storefront/problem-pressure-mifupa.jpg",
    imageAlt:
      "Kenyan older adult walking comfortably on a sunny garden path with steady posture",
    searchKeywords: [
      "pressure",
      "bp",
      "hypertension",
      "blood pressure",
      "sukari",
      "sugar",
      "diabetes",
      "cholesterol",
      "heart",
      "moyo",
      "mifupa",
      "joints",
      "joint",
      "knee",
      "knees",
      "magoti",
      "back",
      "mgongo",
      "arthritis",
      "maumivu",
      "pain",
    ],
  },
  {
    id: "womens-care",
    title: "Women's Balance, Cycle & Body Care",
    swahiliTag: "Afya ya Wanawake",
    signsText:
      "Monthly cycle discomfort, hormonal shifts, feminine balance, or natural skin glow.",
    remediesPreview: "Chasteberry · Red Raspberry · Body Curve · Qasil Powder",
    ctaLabel: "See women's remedies",
    image: "/images/storefront/problem-wanawake-care.jpg",
    imageAlt:
      "Kenyan woman in a sunlit living room with healthy glowing skin and relaxed posture",
    searchKeywords: [
      "women",
      "woman",
      "wanawake",
      "wamama",
      "cycle",
      "period",
      "hedhi",
      "cramps",
      "hormone",
      "hormonal",
      "fertility",
      "menopause",
      "skin",
      "ngozi",
      "glow",
      "curve",
      "uti",
      "urinary",
      "qasil",
    ],
  },
] as const;

export type CustomerBeforeAfterStory = {
  id: string;
  nameLocation: string;
  concernLabel: string;
  pillarId: ProblemPillarId;
  beforeText: string;
  routineText: string;
  afterText: string;
  ctaLabel: string;
  recommendedQuery: string;
};

export const CUSTOMER_STORIES: readonly CustomerBeforeAfterStory[] = [
  {
    id: "story-wanjiku-tumbo",
    nameLocation: "Wanjiku · Nakuru",
    concernLabel: "Stomach Acid & Bloating (Tumbo na Gesi)",
    pillarId: "stomach-detox",
    beforeText:
      "Before: Chest burning after meals and heavy gas every evening.",
    routineText:
      "Routine: Warm Aci-Cure with raw Honey each morning for 3 weeks.",
    afterText:
      "After: Comfortable stomach after ugali or tea and calm nights.",
    ctaLabel: "Shop stomach relief",
    recommendedQuery: "aci-cure",
  },
  {
    id: "story-otieno-nguvu",
    nameLocation: "Otieno · Nairobi",
    concernLabel: "Afternoon Fatigue & Stress (Nguvu na Uchovu)",
    pillarId: "energy-vitality",
    beforeText:
      "Before: Exhausted by midday, heavy work stress, and broken sleep.",
    routineText:
      "Routine: Black Maca in morning uji plus Ashwagandha at night.",
    afterText:
      "After: Steady daily strength and deeper rest without morning heaviness.",
    ctaLabel: "Shop energy & vitality",
    recommendedQuery: "maca",
  },
  {
    id: "story-njeri-mifupa",
    nameLocation: "Mama Njeri · Kiambu",
    concernLabel: "Morning Joint Stiffness & Pressure (Mifupa)",
    pillarId: "pressure-joints",
    beforeText:
      "Before: Stiff knees on cold mornings and constant pressure worries.",
    routineText:
      "Routine: Turmeric Powder with Black Jack tea daily for 4 weeks.",
    afterText:
      "After: Easier morning steps around the compound and steadier days.",
    ctaLabel: "Shop joint & pressure care",
    recommendedQuery: "arthritis",
  },
] as const;

export type ProductProblemMeta = {
  pillarId: ProblemPillarId;
  bracketProblem: string;
  plainSummary: string;
  searchAliases: string[];
};

type ExactRule = {
  match: (normalizedName: string, slug: string) => boolean;
  meta: ProductProblemMeta;
};

const EXACT_RULES: ExactRule[] = [
  // Stomach, Acid, Ulcers & Detox
  {
    match: (n, s) => n.includes("aci-cure") || s.includes("aci-cure"),
    meta: {
      pillarId: "stomach-detox",
      bracketProblem: "Stomach Acid, Heartburn & Ulcers — Tumbo",
      plainSummary:
        "Helps cool burning stomach acid, ulcers, and gas after meals.",
      searchAliases: ["tumbo", "acid", "heartburn", "ulcers", "vidonda", "gesi"],
    },
  },
  {
    match: (n) => n.includes("activated charcoal"),
    meta: {
      pillarId: "stomach-detox",
      bracketProblem: "Gas, Bloating & Stomach Detox — Gesi",
      plainSummary:
        "Binds excess stomach gas, bloating, and unwanted gut toxins fast.",
      searchAliases: ["tumbo", "gesi", "bloating", "gas", "poison", "detox"],
    },
  },
  {
    match: (n) => n.includes("senna"),
    meta: {
      pillarId: "stomach-detox",
      bracketProblem: "Constipation & Easy Bowel Relief — Choo",
      plainSummary:
        "Gentle overnight herbal leaf to clear constipation and heavy tummy.",
      searchAliases: ["constipation", "choo", "tumbo", "cleanse", "detox"],
    },
  },
  {
    match: (n) => n.includes("psyllium") || n.includes("isabgol"),
    meta: {
      pillarId: "stomach-detox",
      bracketProblem: "Smooth Digestion & Constipation — Tumbo",
      plainSummary:
        "Natural plant fiber that softens stool and keeps digestion moving smoothly.",
      searchAliases: ["fiber", "constipation", "choo", "tumbo", "digestion"],
    },
  },
  {
    match: (n) => n.includes("slippery elm"),
    meta: {
      pillarId: "stomach-detox",
      bracketProblem: "Soothes Stomach Ulcers & Throat — Vidonda",
      plainSummary:
        "Forms a soft soothing coat inside the stomach wall for ulcer and acid relief.",
      searchAliases: ["ulcers", "vidonda", "acid", "tumbo", "throat", "reflux"],
    },
  },
  {
    match: (n) => n.includes("aloe vera"),
    meta: {
      pillarId: "stomach-detox",
      bracketProblem: "Stomach Soothing, Gut & Skin Care",
      plainSummary:
        "Cools stomach irritation, supports gentle digestion, and nourishes skin.",
      searchAliases: ["tumbo", "ulcers", "ngozi", "skin", "digestion", "detox"],
    },
  },
  {
    match: (n) => n.includes("probiotic"),
    meta: {
      pillarId: "stomach-detox",
      bracketProblem: "Good Gut Bacteria & Bloating — Tumbo",
      plainSummary:
        "Restores healthy stomach bacteria after antibiotics, gas, or bloating.",
      searchAliases: ["gut", "tumbo", "bloating", "digestion", "antibiotics"],
    },
  },
  {
    match: (n) => n.includes("wormwood") || n.includes("mugwort"),
    meta: {
      pillarId: "stomach-detox",
      bracketProblem: "Stomach Cleanse & Parasite Detox — Minyoo",
      plainSummary:
        "Traditional bitter herb for deep gut cleansing and appetite balance.",
      searchAliases: ["detox", "minyoo", "cleanse", "tumbo", "parasite"],
    },
  },
  {
    match: (n) => n.includes("trimming complex"),
    meta: {
      pillarId: "stomach-detox",
      bracketProblem: "Belly Fat, Weight & Metabolism Support",
      plainSummary:
        "Herbal blend to reduce heavy bloating and support healthy weight loss.",
      searchAliases: ["weight", "belly", "slim", "kitambi", "detox", "fat"],
    },
  },
  {
    match: (n) => n.includes("liver support") || n.includes("milk thistle") || n.includes("dandelion"),
    meta: {
      pillarId: "stomach-detox",
      bracketProblem: "Liver Cleanse & Body Detox — Kusafisha Mwili",
      plainSummary:
        "Helps clear sluggish digestion, cleanse the liver, and lighten daily fatigue.",
      searchAliases: ["liver", "detox", "cleanse", "tumbo", "ini"],
    },
  },
  {
    match: (n) => n.includes("safi") || n.includes("burdock") || n.includes("yellow dock") || n.includes("neem"),
    meta: {
      pillarId: "stomach-detox",
      bracketProblem: "Blood Cleanse, Skin Spots & Detox",
      plainSummary:
        "Helps purify the system to clear stubborn skin spots and sluggishness.",
      searchAliases: ["blood purifier", "detox", "pimples", "skin", "ngozi", "chunusi"],
    },
  },
  {
    match: (n) => n.includes("chia") || n.includes("flax") || n.includes("amla") || n.includes("licorice"),
    meta: {
      pillarId: "stomach-detox",
      bracketProblem: "Gentle Digestion, Fiber & Daily Immunity",
      plainSummary:
        "Everyday whole-food nutrition for comfortable digestion and steady fullness.",
      searchAliases: ["fiber", "tumbo", "digestion", "immunity", "vitamin"],
    },
  },

  // Energy, Tiredness & Men's Vitality
  {
    match: (n) => n.includes("men's vitality") || n.includes("men's remedy"),
    meta: {
      pillarId: "energy-vitality",
      bracketProblem: "Men's Stamina, Drive & Strength — Nguvu",
      plainSummary:
        "Natural herbal formula built for male energy, confidence, and stamina.",
      searchAliases: ["nguvu", "men", "stamina", "vitality", "wanaume", "energy"],
    },
  },
  {
    match: (n) => n.includes("prunus africana") || n.includes("muiri"),
    meta: {
      pillarId: "energy-vitality",
      bracketProblem: "Men's Prostate & Urine Comfort — Muiri",
      plainSummary:
        "Trusted Kenyan bark supporting men's prostate health and restful nights.",
      searchAliases: ["prostate", "muiri", "men", "urine", "nguvu", "wanaume"],
    },
  },
  {
    match: (n) => n.includes("maca"),
    meta: {
      pillarId: "energy-vitality",
      bracketProblem: "Daily Energy, Stamina & Mood — Nguvu",
      plainSummary:
        "Clean root nutrition to fight afternoon tiredness and boost physical drive.",
      searchAliases: ["energy", "nguvu", "uchovu", "stamina", "fertility", "tired"],
    },
  },
  {
    match: (n) => n.includes("shilajit"),
    meta: {
      pillarId: "energy-vitality",
      bracketProblem: "Deep Energy, Recovery & Strength — Nguvu",
      plainSummary:
        "Natural mountain mineral resin that restores body strength and beats fatigue.",
      searchAliases: ["nguvu", "energy", "tired", "uchovu", "stamina", "men"],
    },
  },
  {
    match: (n) => n.includes("ashwagandha") || n.includes("st john") || n.includes("blue vervain"),
    meta: {
      pillarId: "energy-vitality",
      bracketProblem: "Stress Relief, Calm Mind & Deep Sleep",
      plainSummary:
        "Helps calm overthinking and work stress so you wake up rested.",
      searchAliases: ["stress", "sleep", "usingizi", "anxiety", "uchovu", "calm"],
    },
  },
  {
    match: (n) => n.includes("lion's mane") || n.includes("neuro care"),
    meta: {
      pillarId: "energy-vitality",
      bracketProblem: "Memory, Brain Focus & Nerve Care",
      plainSummary:
        "Supports sharper focus, clear thinking, and healthy daily nerve function.",
      searchAliases: ["memory", "brain", "focus", "nerves", "akili", "uchovu"],
    },
  },
  {
    match: (n) => n.includes("moringa") || n.includes("sea moss") || n.includes("seamoss") || n.includes("spirulina") || n.includes("baobab") || n.includes("molasses"),
    meta: {
      pillarId: "energy-vitality",
      bracketProblem: "Daily Nutrition, Blood & Energy Boost",
      plainSummary:
        "Packed with natural iron and minerals to lift weak energy and immunity.",
      searchAliases: ["energy", "iron", "damu", "uchovu", "immunity", "vitamins"],
    },
  },
  {
    match: (n) => n.includes("honey") || n.includes("cough") || n.includes("tonsillitis") || n.includes("mullein") || n.includes("echinacea") || n.includes("black seed") || n.includes("ganoderma"),
    meta: {
      pillarId: "energy-vitality",
      bracketProblem: "Throat, Chest, Cough & Immunity — Kikohozi",
      plainSummary:
        "Soothing natural care for chest comfort, sore throat, and strong immunity.",
      searchAliases: ["cough", "kikohozi", "throat", "kifua", "flu", "homa", "immunity"],
    },
  },

  // Pressure, Sugar & Joint Pain
  {
    match: (n) => n.includes("hypertension"),
    meta: {
      pillarId: "pressure-joints",
      bracketProblem: "High Blood Pressure Support — Pressure",
      plainSummary:
        "Botanical support to help keep blood pressure steady and calm.",
      searchAliases: ["pressure", "bp", "hypertension", "heart", "moyo"],
    },
  },
  {
    match: (n) => n.includes("dia-cure") || n.includes("fenugreek") || n.includes("stevia") || n.includes("cinnamon") || n.includes("guava"),
    meta: {
      pillarId: "pressure-joints",
      bracketProblem: "Blood Sugar Balance — Sukari",
      plainSummary:
        "Natural plant support to help keep blood sugar steady after meals.",
      searchAliases: ["sugar", "sukari", "diabetes", "kisukari", "pressure"],
    },
  },
  {
    match: (n) => n.includes("black jack") || n.includes("biden pilosa"),
    meta: {
      pillarId: "pressure-joints",
      bracketProblem: "Blood Pressure, Sugar & Immunity — Pressure",
      plainSummary:
        "Beloved Kenyan herb for steady blood pressure, sugar balance, and wounds.",
      searchAliases: ["pressure", "sukari", "diabetes", "bp", "black jack", "moyo"],
    },
  },
  {
    match: (n) => n.includes("arthritis") || n.includes("turmeric") || n.includes("cayenne") || n.includes("lantana"),
    meta: {
      pillarId: "pressure-joints",
      bracketProblem: "Knee, Back & Joint Pain Relief — Mifupa",
      plainSummary:
        "Warming herbs that ease stiff knees, swollen joints, and morning aches.",
      searchAliases: ["joints", "mifupa", "knees", "magoti", "arthritis", "pain", "back", "mgongo"],
    },
  },
  {
    match: (n) => n.includes("cholesterol") || n.includes("hawthorn") || n.includes("hibiscus") || n.includes("beetroot") || n.includes("corn silk"),
    meta: {
      pillarId: "pressure-joints",
      bracketProblem: "Heart, Circulation & Cholesterol Care",
      plainSummary:
        "Helps clear heavy blood flow, reduce fat buildup, and support heart health.",
      searchAliases: ["pressure", "cholesterol", "heart", "moyo", "circulation", "blood"],
    },
  },

  // Women's Balance, Cycle & Body Care
  {
    match: (n) => n.includes("chasteberry") || n.includes("inner balance") || n.includes("black cohosh") || n.includes("red clover") || n.includes("mother wort"),
    meta: {
      pillarId: "womens-care",
      bracketProblem: "Women's Hormones & Cycle Balance — Hedhi",
      plainSummary:
        "Helps ease monthly cramps, irregular cycles, and hormonal mood shifts.",
      searchAliases: ["women", "wanawake", "hedhi", "period", "cramps", "hormones", "menopause"],
    },
  },
  {
    match: (n) => n.includes("red raspberry"),
    meta: {
      pillarId: "womens-care",
      bracketProblem: "Womb Toning & Period Comfort — Wanawake",
      plainSummary:
        "Traditional soothing leaf tea for comfortable periods and women's wellness.",
      searchAliases: ["women", "wanawake", "womb", "period", "cramps", "hedhi"],
    },
  },
  {
    match: (n) => n.includes("body curve") || n.includes("aguaje"),
    meta: {
      pillarId: "womens-care",
      bracketProblem: "Natural Feminine Curves & Confidence",
      plainSummary:
        "Plant phyto-nutrition traditionally used to support natural feminine fullness.",
      searchAliases: ["women", "curves", "body", "hips", "wanawake"],
    },
  },
  {
    match: (n) => n.includes("qasil") || n.includes("rose petals"),
    meta: {
      pillarId: "womens-care",
      bracketProblem: "Clear Glowing Skin & Face Care — Ngozi",
      plainSummary:
        "Gentle Somali botanical cleanser for clear, smooth, glowing skin.",
      searchAliases: ["skin", "ngozi", "face", "uso", "acne", "chunusi", "glow"],
    },
  },
  {
    match: (n) => n.includes("cranberry"),
    meta: {
      pillarId: "womens-care",
      bracketProblem: "Urinary & Feminine Cleanliness — UTI Care",
      plainSummary:
        "Supports comfortable urinary tract health and daily feminine freshness.",
      searchAliases: ["uti", "urine", "bladder", "women", "wanawake", "cleanse"],
    },
  },

  // Tooth / Mouth & Everyday Pantry Staples
  {
    match: (n) => n.includes("tabasamu") || n.includes("looloo") || n.includes("tooth") || n.includes("cloves"),
    meta: {
      pillarId: "stomach-detox",
      bracketProblem: "Strong Teeth, Gums & Fresh Breath — Meno",
      plainSummary:
        "Natural clove & herbal care for toothache, bleeding gums, and fresh breath.",
      searchAliases: ["teeth", "meno", "gums", "mouth", "breath", "toothache"],
    },
  },
  {
    match: (n) => n.includes("lemon grass") || n.includes("green tea") || n.includes("sage"),
    meta: {
      pillarId: "stomach-detox",
      bracketProblem: "Light Stomach, Calm Tea & Detox",
      plainSummary:
        "Refreshing daily cup to soothe a heavy stomach and calm the body.",
      searchAliases: ["tea", "chai", "tumbo", "detox", "calm"],
    },
  },
];

const DEFAULT_META_BY_PILLAR: Record<ProblemPillarId, ProductProblemMeta> = {
  "stomach-detox": {
    pillarId: "stomach-detox",
    bracketProblem: "Digestion, Stomach Comfort & Detox",
    plainSummary: "Natural plant support for gentle digestion and daily stomach comfort.",
    searchAliases: ["tumbo", "digestion", "detox"],
  },
  "energy-vitality": {
    pillarId: "energy-vitality",
    bracketProblem: "Daily Energy & Body Strength",
    plainSummary: "Natural nourishment for steady energy, immunity, and daily strength.",
    searchAliases: ["nguvu", "energy", "vitality"],
  },
  "pressure-joints": {
    pillarId: "pressure-joints",
    bracketProblem: "Heart, Pressure & Joint Support",
    plainSummary: "Plant care supporting comfortable movement and steady circulation.",
    searchAliases: ["pressure", "joints", "mifupa"],
  },
  "womens-care": {
    pillarId: "womens-care",
    bracketProblem: "Women's Balance & Skin Care",
    plainSummary: "Natural herbal support for feminine balance and everyday comfort.",
    searchAliases: ["women", "wanawake", "skin"],
  },
};

export function getProductProblemMeta(product: {
  name: string;
  slug?: string;
  description?: string | null;
  benefits?: string | null;
  category?: { name?: string | null; slug?: string | null } | null;
}): ProductProblemMeta {
  const normalizedName = product.name.toLowerCase();
  const normalizedSlug = (product.slug ?? "").toLowerCase();

  for (const rule of EXACT_RULES) {
    if (rule.match(normalizedName, normalizedSlug)) {
      return rule.meta;
    }
  }

  const combined = `${normalizedName} ${(product.benefits ?? "").toLowerCase()} ${(product.description ?? "").toLowerCase()}`;

  if (
    /ulcer|acid|stomach|digest|gut|bloat|constipat|detox|liver|bowel|colon|ginger/.test(
      combined
    )
  ) {
    return DEFAULT_META_BY_PILLAR["stomach-detox"];
  }

  if (/pressure|bp|hypertension|sugar|diabet|joint|arthritis|knee|bone|cholesterol/.test(combined)) {
    return DEFAULT_META_BY_PILLAR["pressure-joints"];
  }

  if (/women|woman|cycle|period|hormon|menopaus|skin|face|glow|curve|uti/.test(combined)) {
    return DEFAULT_META_BY_PILLAR["womens-care"];
  }

  if (product.category?.slug === "herbal-teas") {
    return {
      pillarId: "stomach-detox",
      bracketProblem: "Daily Wellness Tea & Calm Body",
      plainSummary:
        "Natural loose-leaf tea for gentle digestion, hydration, and daily relaxation.",
      searchAliases: ["tea", "chai", "tumbo", "calm"],
    };
  }

  return {
    pillarId: "energy-vitality",
    bracketProblem: "Daily Immunity, Energy & Natural Care",
    plainSummary:
      "Pure natural pantry & herbal support for everyday family health.",
    searchAliases: ["energy", "immunity", "wellness", "afya"],
  };
}

export function isGenericCatalogCopy(text?: string | null): boolean {
  if (!text) return true;
  const normalized = text.toLowerCase();
  return (
    normalized.includes("ethically sourced from pristine botanical reserves") ||
    normalized.includes("supports holistic health and natural vitality") ||
    normalized.includes("crafted for daily balance and longevity")
  );
}

export function getPlainProductDescription(product: {
  name: string;
  slug?: string;
  description?: string | null;
  benefits?: string | null;
  category?: { name?: string | null; slug?: string | null } | null;
}): string {
  const meta = getProductProblemMeta(product);
  const candidate = product.benefits?.trim() || product.description?.trim() || "";
  if (!candidate || isGenericCatalogCopy(candidate)) {
    return meta.plainSummary;
  }
  return candidate;
}

export function isStorefrontReadyProduct(product: Pick<Product, "name">): boolean {
  return !product.name.trim().toLowerCase().startsWith("draft product");
}

export function matchesSymptomOrTextQuery(
  product: Product,
  rawQuery: string
): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;

  const meta = getProductProblemMeta(product);

  const haystack = [
    product.name,
    product.description,
    product.benefits ?? "",
    product.ingredients ?? "",
    product.category?.name ?? "",
    meta.bracketProblem,
    meta.plainSummary,
    ...meta.searchAliases,
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(q);
}

export function getProblemPillarById(
  id?: string | null
): ProblemPillar | undefined {
  if (!id) return undefined;
  return PROBLEM_PILLARS.find((pillar) => pillar.id === id);
}

export function filterProductsByPillar(
  products: Product[],
  pillarId?: string | null
): Product[] {
  const cleanProducts = products.filter(isStorefrontReadyProduct);
  if (!pillarId) return cleanProducts;
  const pillar = getProblemPillarById(pillarId);
  if (!pillar) return cleanProducts;
  return cleanProducts.filter(
    (product) => getProductProblemMeta(product).pillarId === pillar.id
  );
}

const PRIORITY_SHOWCASE_SLUGS = [
  "aci-cure",
  "ashwagandha",
  "shilajit-100g",
  "prunus-africana-muiri",
  "hypertension-capsules",
  "black-jack-biden-pilosa-100g",
  "chasteberry-capsules-60-capsules",
  "qasil-powder-100g",
  "honey",
  "mens-vitality-and-stamina-powder",
  "activated-charcoal",
  "arthritis-100gm",
];

export function selectAdShowcaseProducts(
  products: Product[],
  limit = 6
): Product[] {
  const ready = products.filter(
    (p) => isStorefrontReadyProduct(p) && p.stockQuantity > 0
  );
  const bySlug = new Map(ready.map((p) => [p.slug, p]));
  const picked: Product[] = [];
  const usedIds = new Set<string>();

  for (const slug of PRIORITY_SHOWCASE_SLUGS) {
    const match = bySlug.get(slug);
    if (match && !usedIds.has(match.id)) {
      picked.push(match);
      usedIds.add(match.id);
    }
    if (picked.length >= limit) break;
  }

  if (picked.length < limit) {
    for (const p of ready) {
      if (!usedIds.has(p.id)) {
        picked.push(p);
        usedIds.add(p.id);
      }
      if (picked.length >= limit) break;
    }
  }

  return picked;
}
