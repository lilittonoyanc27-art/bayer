export interface VerbConjugations {
  yo: string;
  tú: string;
  "él/ella/usted": string;
  nosotros: string;
  vosotros: string;
  "ellos/ellas/ustedes": string;
}

export type TenseKey = "presente" | "perfecto" | "imperfecto" | "indefinido" | "pluscuamperfecto" | "futuro";

export interface TenseInfo {
  key: TenseKey;
  nameSpanish: string;
  nameArmenian: string;
  description: string;
}

export const TENSES_LIST: TenseInfo[] = [
  {
    key: "presente",
    nameSpanish: "Presente de Indicativo",
    nameArmenian: "Ներկա ժամանակ",
    description: "Օգտագործվում է ներկա պահին կատարվող գործողությունները կամ սովորույթները նկարագրելու համար։"
  },
  {
    key: "perfecto",
    nameSpanish: "Pretérito Perfecto Compuesto",
    nameArmenian: "Անցյալ կատարյալ (Բաղադրյալ)",
    description: "Օգտագործվում է վերջերս կատարված գործողությունների համար, որոնք կապ ունեն ներկայի հետ (he cantado)։"
  },
  {
    key: "imperfecto",
    nameSpanish: "Pretérito Imperfecto",
    nameArmenian: "Անցյալ անկատար",
    description: "Նկարագրում է անցյալում երկարատև կամ կրկնվող գործողությունները, սովորությունները (cantaba)։"
  },
  {
    key: "indefinido",
    nameSpanish: "Pretérito Indefinido",
    nameArmenian: "Անցյալ կատարյալ (Պարզ)",
    description: "Օգտագործվում է անցյալում ավարտված և կոնկրետ ժամանակում կատարված գործողությունների համար (canté)։"
  },
  {
    key: "pluscuamperfecto",
    nameSpanish: "Pretérito Pluscuamperfecto",
    nameArmenian: "Վաղակատար անցյալ",
    description: "Ցույց է տալիս գործողություն, որը կատարվել է անցյալի մեկ այլ գործողությունից առաջ (había cantado)։"
  },
  {
    key: "futuro",
    nameSpanish: "Futuro Simple",
    nameArmenian: "Ապառնի ժամանակ",
    description: "Օգտագործվում է ապագայում կատարվելիք գործողությունների կամ կանխատեսումների համար (cantaré)։"
  }
];

// Helper to extract base verb and optional suffix
export function getBaseVerb(infinitive: string): { base: string; suffix: string } {
  const norm = infinitive.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  if (norm.startsWith("ponerse moreno")) {
    return { base: "poner", suffix: " moreno" };
  }
  if (norm.startsWith("darse prisa")) {
    return { base: "dar", suffix: " prisa" };
  }
  if (norm.startsWith("acordarse de")) {
    return { base: "acordar", suffix: " de" };
  }
  if (norm.endsWith("selo")) {
    return { 
      base: infinitive.slice(0, -4).replace("á", "a").replace("é", "e").replace("í", "i").replace("ó", "o"), 
      suffix: "" 
    };
  }
  if (norm.endsWith("se")) {
    return { base: infinitive.slice(0, -2), suffix: "" };
  }
  return { base: infinitive, suffix: "" };
}

// Get reflexive pronouns mapping if reflexive based on present conjugations
export function getReflexiveType(presentYoConjugation: string): "se-lo" | "se" | "none" {
  const lowered = presentYoConjugation.toLowerCase().trim();
  if (lowered.startsWith("me lo ")) return "se-lo";
  if (lowered.startsWith("me ")) return "se";
  return "none";
}

export function getReflexivePronouns(type: "se-lo" | "se" | "none"): {
  yo: string;
  tú: string;
  "él/ella/usted": string;
  nosotros: string;
  vosotros: string;
  "ellos/ellas/ustedes": string;
} | null {
  if (type === "se-lo") {
    return {
      yo: "me lo",
      tú: "te lo",
      "él/ella/usted": "se lo",
      nosotros: "nos lo",
      vosotros: "os lo",
      "ellos/ellas/ustedes": "se lo"
    };
  }
  if (type === "se") {
    return {
      yo: "me",
      tú: "te",
      "él/ella/usted": "se",
      nosotros: "nos",
      vosotros: "os",
      "ellos/ellas/ustedes": "se"
    };
  }
  return null;
}

export function getParticipio(base: string): string {
  const lowered = base.toLowerCase().trim();
  
  // Irregulars
  if (lowered === "abrir") return "abierto";
  if (lowered === "escribir") return "escrito";
  if (lowered === "morir") return "muerto";
  if (lowered === "hacer") return "hecho";
  if (lowered === "decir") return "dicho";
  if (lowered === "ver") return "visto";
  if (lowered === "romper") return "roto";
  if (lowered === "resolver") return "resuelto";
  if (lowered === "volver") return "vuelto";
  if (lowered === "desolver" || lowered.endsWith("volver")) return lowered.slice(0, -6) + "vuelto";
  if (lowered === "poner") return "puesto";
  if (lowered.endsWith("poner")) return lowered.slice(0, -5) + "puesto";
  
  // Accented root + ido
  if (lowered === "traer") return "traído";
  if (lowered === "caer") return "caído";
  if (lowered === "oír") return "oído";
  if (lowered === "reír") return "reído";

  // Regulars
  if (lowered.endsWith("ar")) {
    return lowered.slice(0, -2) + "ado";
  }
  if (lowered.endsWith("er") || lowered.endsWith("ir")) {
    return lowered.slice(0, -2) + "ido";
  }
  return base;
}

export function getFutureStem(base: string): string {
  const lowered = base.toLowerCase().trim();
  if (lowered === "tener") return "tendr";
  if (lowered.endsWith("tener")) return lowered.slice(0, -5) + "tendr";
  if (lowered === "poner") return "pondr";
  if (lowered.endsWith("poner")) return lowered.slice(0, -5) + "pondr";
  if (lowered === "venir") return "vendr";
  if (lowered === "salir") return "saldr";
  if (lowered === "valer") return "valdr";
  if (lowered === "poder") return "podr";
  if (lowered === "querer") return "querr";
  if (lowered === "hacer") return "har";
  if (lowered === "decir") return "dir";
  return base; // Regular stems use full infinitive
}

export function getImperfectoConjugation(base: string): VerbConjugations {
  const lowered = base.toLowerCase().trim();
  if (lowered === "ser") {
    return {
      yo: "era",
      tú: "eras",
      "él/ella/usted": "era",
      nosotros: "éramos",
      vosotros: "erais",
      "ellos/ellas/ustedes": "eran"
    };
  }
  if (lowered === "ir") {
    return {
      yo: "iba",
      tú: "ibas",
      "él/ella/usted": "iba",
      nosotros: "íbamos",
      vosotros: "ibais",
      "ellos/ellas/ustedes": "iban"
    };
  }
  if (lowered === "ver") {
    return {
      yo: "veía",
      tú: "veías",
      "él/ella/usted": "veía",
      nosotros: "veíamos",
      vosotros: "veíais",
      "ellos/ellas/ustedes": "veían"
    };
  }

  const stem = base.slice(0, -2);
  if (lowered.endsWith("ar")) {
    return {
      yo: stem + "aba",
      tú: stem + "abas",
      "él/ella/usted": stem + "aba",
      nosotros: stem + "ábamos",
      vosotros: stem + "abais",
      "ellos/ellas/ustedes": stem + "aban"
    };
  } else {
    return {
      yo: stem + "ía",
      tú: stem + "ias".replace("ia", "ías"), // ensuring accent
      "él/ella/usted": stem + "ía",
      nosotros: stem + "íamos",
      vosotros: stem + "íais",
      "ellos/ellas/ustedes": stem + "ían"
    };
  }
}

export function getIndefinidoConjugation(base: string): VerbConjugations {
  const lowered = base.toLowerCase().trim();

  // Total Irregulars
  if (lowered === "ser" || lowered === "ir") {
    return {
      yo: "fui",
      tú: "fuiste",
      "él/ella/usted": "fue",
      nosotros: "fuimos",
      vosotros: "fuisteis",
      "ellos/ellas/ustedes": "fueron"
    };
  }
  if (lowered === "dar") {
    return {
      yo: "di",
      tú: "diste",
      "él/ella/usted": "dio",
      nosotros: "dimos",
      vosotros: "disteis",
      "ellos/ellas/ustedes": "dieron"
    };
  }
  if (lowered === "ver") {
    return {
      yo: "vi",
      tú: "viste",
      "él/ella/usted": "vio",
      nosotros: "vimos",
      vosotros: "visteis",
      "ellos/ellas/ustedes": "vieron"
    };
  }

  // J-stem
  const checkJStem = (b: string) => {
    if (b === "decir") return "dij";
    if (b === "traer") return "traj";
    if (b === "atraer") return "atraj";
    if (b.endsWith("ducir")) return b.slice(0, -5) + "duj";
    return null;
  };
  const jStem = checkJStem(lowered);
  if (jStem) {
    return {
      yo: jStem + "e",
      tú: jStem + "iste",
      "él/ella/usted": jStem + "o",
      nosotros: jStem + "imos",
      vosotros: jStem + "isteis",
      "ellos/ellas/ustedes": jStem + "eron"
    };
  }

  // U-stem and I-stem
  const stems: { [key: string]: string } = {
    tener: "tuv",
    estar: "estuv",
    poder: "pud",
    poner: "pus",
    saber: "sup",
    querer: "quis",
    venir: "vin"
  };
  
  let specialStem = stems[lowered];
  let prefix = "";
  if (!specialStem) {
    for (const key of Object.keys(stems)) {
      if (lowered.endsWith(key)) {
        specialStem = stems[key];
        prefix = lowered.slice(0, -key.length);
        break;
      }
    }
  }

  if (specialStem) {
    const s = prefix + specialStem;
    if (lowered === "hacer") {
      return {
        yo: "hice",
        tú: "hiciste",
        "él/ella/usted": "hizo",
        nosotros: "hicimos",
        vosotros: "hicisteis",
        "ellos/ellas/ustedes": "hieron".replace("hieron", "hicieron")
      };
    }
    return {
      yo: s + "e",
      tú: s + "iste",
      "él/ella/usted": s + "o",
      nosotros: s + "imos",
      vosotros: s + "isteis",
      "ellos/ellas/ustedes": s + "ieron"
    };
  }

  // caer, oir (i -> y in 3rd persons)
  if (lowered === "caer") {
    return {
      yo: "caí",
      tú: "caíste",
      "él/ella/usted": "cayó",
      nosotros: "caímos",
      vosotros: "caísteis",
      "ellos/ellas/ustedes": "cayeron"
    };
  }
  if (lowered === "oír") {
    return {
      yo: "oí",
      tú: "oíste",
      "él/ella/usted": "oyó",
      nosotros: "oímos",
      vosotros: "oísteis",
      "ellos/ellas/ustedes": "oyeron"
    };
  }

  // -ir stem changers (e->i, o->u in 3rd person)
  const e_i_ir_verbs = ["pedir", "repetir", "elegir", "seguir", "conseguir", "corregir", "sentir", "divertirse", "vestirse", "despedirse"];
  const o_u_ir_verbs = ["dormir", "morir"];

  if (lowered.endsWith("ir")) {
    const stem = base.slice(0, -2);
    const isEI = e_i_ir_verbs.some(v => v.includes(lowered) || lowered.includes(v));
    const isOU = o_u_ir_verbs.some(v => v.includes(lowered) || lowered.includes(v));

    if (isEI) {
      const lastEIdx = stem.lastIndexOf("e");
      const stem3rd = lastEIdx !== -1 
        ? stem.substring(0, lastEIdx) + "i" + stem.substring(lastEIdx + 1)
        : stem;
      return {
        yo: stem + "í",
        tú: stem + "iste",
        "él/ella/usted": stem3rd + "ió",
        nosotros: stem + "imos",
        vosotros: stem + "isteis",
        "ellos/ellas/ustedes": stem3rd + "ieron"
      };
    }

    if (isOU) {
      const lastOIdx = stem.lastIndexOf("o");
      const stem3rd = lastOIdx !== -1 
        ? stem.substring(0, lastOIdx) + "u" + stem.substring(lastOIdx + 1)
        : stem;
      return {
        yo: stem + "í",
        tú: stem + "iste",
        "él/ella/usted": stem3rd + "ió",
        nosotros: stem + "imos",
        vosotros: stem + "isteis",
        "ellos/ellas/ustedes": stem3rd + "ieron"
      };
    }
  }

  const stem = base.slice(0, -2);
  if (lowered.endsWith("ar")) {
    let yoForm = stem + "é";
    if (lowered.endsWith("gar")) {
      yoForm = stem.slice(0, -1) + "gué";
    } else if (lowered.endsWith("zar")) {
      yoForm = stem.slice(0, -1) + "cé";
    } else if (lowered.endsWith("car")) {
      yoForm = stem.slice(0, -1) + "qué";
    }
    return {
      yo: yoForm,
      tú: stem + "aste",
      "él/ella/usted": stem + "ó",
      nosotros: stem + "amos",
      vosotros: stem + "asteis",
      "ellos/ellas/ustedes": stem + "aron"
    };
  }

  return {
    yo: stem + "í",
    tú: stem + "iste",
    "él/ella/usted": stem + "ió",
    nosotros: stem + "imos",
    vosotros: stem + "isteis",
    "ellos/ellas/ustedes": stem + "ieron"
  };
}

// Global Main Conjugate API for Presente, Perfecto, Imperfecto, Indefinido, Pluscuamperfecto, Futuro
export function conjugateAllTenses(verbInfinitive: string, presentConjugations: VerbConjugations): Record<TenseKey, VerbConjugations> {
  const { base, suffix } = getBaseVerb(verbInfinitive);
  const presentYo = presentConjugations.yo;
  const reflType = getReflexiveType(presentYo);
  const pronouns = getReflexivePronouns(reflType);

  // Presente: from db
  const presente = { ...presentConjugations };

  // Perfecto: he, has, ha, hemos, habéis, han + participio
  const part = getParticipio(base);
  const perfecto: VerbConjugations = {
    yo: pronouns ? `${pronouns.yo} he ${part}${suffix}` : `he ${part}${suffix}`,
    tú: pronouns ? `${pronouns.tú} has ${part}${suffix}` : `has ${part}${suffix}`,
    "él/ella/usted": pronouns ? `${pronouns["él/ella/usted"]} ha ${part}${suffix}` : `ha ${part}${suffix}`,
    nosotros: pronouns ? `${pronouns.nosotros} hemos ${part}${suffix}` : `hemos ${part}${suffix}`,
    vosotros: pronouns ? `${pronouns.vosotros} habéis ${part}${suffix}` : `habéis ${part}${suffix}`,
    "ellos/ellas/ustedes": pronouns ? `${pronouns["ellos/ellas/ustedes"]} han ${part}${suffix}` : `han ${part}${suffix}`,
  };

  // Pluscuamperfecto: había, habías, había, habíamos, habíais, habían + participio
  const pluscuamperfecto: VerbConjugations = {
    yo: pronouns ? `${pronouns.yo} había ${part}${suffix}` : `había ${part}${suffix}`,
    tú: pronouns ? `${pronouns.tú} habías ${part}${suffix}` : `habías ${part}${suffix}`,
    "él/ella/usted": pronouns ? `${pronouns["él/ella/usted"]} había ${part}${suffix}` : `había ${part}${suffix}`,
    nosotros: pronouns ? `${pronouns.nosotros} habíamos ${part}${suffix}` : `habíamos ${part}${suffix}`,
    vosotros: pronouns ? `${pronouns.vosotros} habíais ${part}${suffix}` : `habíais ${part}${suffix}`,
    "ellos/ellas/ustedes": pronouns ? `${pronouns["ellos/ellas/ustedes"]} habían ${part}${suffix}` : `habían ${part}${suffix}`,
  };

  // Futuro Simple: futureStem + é, ás, á, emos, éis, án
  const futStem = getFutureStem(base);
  const futRaw: VerbConjugations = {
    yo: `${futStem}é${suffix}`,
    tú: `${futStem}ás${suffix}`,
    "él/ella/usted": `${futStem}á${suffix}`,
    nosotros: `${futStem}emos${suffix}`,
    vosotros: `${futStem}éis${suffix}`,
    "ellos/ellas/ustedes": `${futStem}án${suffix}`,
  };
  const futuro: VerbConjugations = pronouns ? {
    yo: `${pronouns.yo} ${futRaw.yo}`,
    tú: `${pronouns.tú} ${futRaw.tú}`,
    "él/ella/usted": `${pronouns["él/ella/usted"]} ${futRaw["él/ella/usted"]}`,
    nosotros: `${pronouns.nosotros} ${futRaw.nosotros}`,
    vosotros: `${pronouns.vosotros} ${futRaw.vosotros}`,
    "ellos/ellas/ustedes": `${pronouns["ellos/ellas/ustedes"]} ${futRaw["ellos/ellas/ustedes"]}`,
  } : futRaw;

  // Imperfecto
  const impRaw = getImperfectoConjugation(base);
  const imperfecto: VerbConjugations = pronouns ? {
    yo: `${pronouns.yo} ${impRaw.yo}${suffix}`,
    tú: `${pronouns.tú} ${impRaw.tú}${suffix}`,
    "él/ella/usted": `${pronouns["él/ella/usted"]} ${impRaw["él/ella/usted"]}${suffix}`,
    nosotros: `${pronouns.nosotros} ${impRaw.nosotros}${suffix}`,
    vosotros: `${pronouns.vosotros} ${impRaw.vosotros}${suffix}`,
    "ellos/ellas/ustedes": `${pronouns["ellos/ellas/ustedes"]} ${impRaw["ellos/ellas/ustedes"]}${suffix}`,
  } : {
    yo: `${impRaw.yo}${suffix}`,
    tú: `${impRaw.tú}${suffix}`,
    "él/ella/usted": `${impRaw["él/ella/usted"]}${suffix}`,
    nosotros: `${impRaw.nosotros}${suffix}`,
    vosotros: `${impRaw.vosotros}${suffix}`,
    "ellos/ellas/ustedes": `${impRaw["ellos/ellas/ustedes"]}${suffix}`,
  };

  // Indefinido
  const indRaw = getIndefinidoConjugation(base);
  const indefinido: VerbConjugations = pronouns ? {
    yo: `${pronouns.yo} ${indRaw.yo}${suffix}`,
    tú: `${pronouns.tú} ${indRaw.tú}${suffix}`,
    "él/ella/usted": `${pronouns["él/ella/usted"]} ${indRaw["él/ella/usted"]}${suffix}`,
    nosotros: `${pronouns.nosotros} ${indRaw.nosotros}${suffix}`,
    vosotros: `${pronouns.vosotros} ${indRaw.vosotros}${suffix}`,
    "ellos/ellas/ustedes": `${pronouns["ellos/ellas/ustedes"]} ${indRaw["ellos/ellas/ustedes"]}${suffix}`,
  } : {
    yo: `${indRaw.yo}${suffix}`,
    tú: `${indRaw.tú}${suffix}`,
    "él/ella/usted": `${indRaw["él/ella/usted"]}${suffix}`,
    nosotros: `${indRaw.nosotros}${suffix}`,
    vosotros: `${indRaw.vosotros}${suffix}`,
    "ellos/ellas/ustedes": `${indRaw["ellos/ellas/ustedes"]}${suffix}`,
  };

  return {
    presente,
    perfecto,
    imperfecto,
    indefinido,
    pluscuamperfecto,
    futuro
  };
}
