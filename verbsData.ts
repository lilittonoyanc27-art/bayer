export interface VerbConjugations {
  yo: string;
  tú: string;
  "él/ella/usted": string;
  nosotros: string;
  vosotros: string;
  "ellos/ellas/ustedes": string;
}

export interface Verb {
  id: string;
  infinitive: string;
  translation: string; // Armenian translation
  type: 'regular' | 'e-ie' | 'o-ue' | 'e-i' | 'go-yo' | 'zco-yo' | 'total-irregular' | 'other-irregular';
  typeName: string; // Armenian name of irregularity type
  explanation: string; // Armenian explanation of irregularity type
  conjugations: VerbConjugations;
  hintSentence?: {
    spanish: string;
    armenian: string;
  };
}

export const VERBS_DATA: Verb[] = [
  {
    id: "querer",
    infinitive: "querer",
    translation: "ուզել, սիրել",
    type: "e-ie",
    typeName: "Diptongo E ➔ IE",
    explanation: "E տառը արմատում վերածվում է IE-ի բոլոր դեմքերով, բացառությամբ nosotros-ի և vosotros-ի։",
    conjugations: {
      yo: "quiero",
      tú: "quieres",
      "él/ella/usted": "quiere",
      nosotros: "queremos",
      vosotros: "queréis",
      "ellos/ellas/ustedes": "quieren"
    },
    hintSentence: {
      spanish: "Yo quiero aprender español contigo.",
      armenian: "Ես ուզում եմ քեզ հետ իսպաներեն սովորել։"
    }
  },
  {
    id: "ir",
    infinitive: "ir",
    translation: "գնալ",
    type: "total-irregular",
    typeName: "Totalmente Irregular",
    explanation: "Ամբողջությամբ անկանոն բայ է, որն ամբողջությամբ փոխում իր հիմքը ներկա ժամանակում:",
    conjugations: {
      yo: "voy",
      tú: "vas",
      "él/ella/usted": "va",
      nosotros: "vamos",
      vosotros: "vais",
      "ellos/ellas/ustedes": "van"
    },
    hintSentence: {
      spanish: "Nosotros vamos al parque esta tarde.",
      armenian: "Այսօր կեսօրից հետո մենք գնում ենք այգի։"
    }
  },
  {
    id: "salir",
    infinitive: "salir",
    translation: "դուրս գալ",
    type: "go-yo",
    typeName: "Irregularidad en 'Yo' (-go)",
    explanation: "Առաջին դեմքը (yo) ավարտվում է -go-ով, մյուս դեմքերը խոնարհվում են կանոնավոր ձևով։",
    conjugations: {
      yo: "salgo",
      tú: "sales",
      "él/ella/usted": "sale",
      nosotros: "salimos",
      vosotros: "salís",
      "ellos/ellas/ustedes": "salen"
    },
    hintSentence: {
      spanish: "¿A qué hora sales de trabajar?",
      armenian: "Ժամը քանիսի՞ն ես դուրս գալիս աշխատանքից։"
    }
  },
  {
    id: "encender",
    infinitive: "encender",
    translation: "միացնել / վառել / բոցավառել",
    type: "e-ie",
    typeName: "Diptongo E ➔ IE",
    explanation: "E տառը արմատում վերածվում է IE-ի բոլոր դեմքերով, բացառությամբ nosotros-ի և vosotros-ի։",
    conjugations: {
      yo: "enciendo",
      tú: "enciendes",
      "él/ella/usted": "enciende",
      nosotros: "encendemos",
      vosotros: "encendéis",
      "ellos/ellas/ustedes": "encienden"
    },
    hintSentence: {
      spanish: "Ella enciende la luz de la cocina.",
      armenian: "Նա միացնում է խոհանոցի լույսը։"
    }
  },
  {
    id: "traer",
    infinitive: "traer",
    translation: "բերել",
    type: "go-yo",
    typeName: "Irregularidad en 'Yo' (-go)",
    explanation: "Yo դեմքում ստանում է -go վերջավորություն (traigo) և ունի հնչյունական փոփոխություններ։",
    conjugations: {
      yo: "traigo",
      tú: "traes",
      "él/ella/usted": "trae",
      nosotros: "traemos",
      vosotros: "traéis",
      "ellos/ellas/ustedes": "traen"
    },
    hintSentence: {
      spanish: "Yo traigo unas flores para la mesa.",
      armenian: "Ես սեղանի համար ծաղիկներ եմ բերում։"
    }
  },
  {
    id: "aparecer",
    infinitive: "aparecer",
    translation: "հայտնվել",
    type: "zco-yo",
    typeName: "Irregularidad en 'Yo' (-zco)",
    explanation: "Yo դեմքում -cer-ով վերջացող բայերը ստանում են -zco վերջավորություն (aparezco)։",
    conjugations: {
      yo: "aparezco",
      tú: "apareces",
      "él/ella/usted": "aparece",
      nosotros: "aparecemos",
      vosotros: "aparecéis",
      "ellos/ellas/ustedes": "aparecen"
    },
    hintSentence: {
      spanish: "El sol aparece detrás de las montañas.",
      armenian: "Արևը հայտնվում է սարերի հետևից։"
    }
  },
  {
    id: "conseguir",
    infinitive: "conseguir",
    translation: "ձեռք բերել, հասնել ինչ-որ բանի",
    type: "e-i",
    typeName: "Cambio Vocálico E ➔ I",
    explanation: "E տառը արմատում փոխվում է I-ի (բացի nosotros և vosotros դեմքերից)։ Yo դեմքում նաև -go ազդեցություն կա (consigo)։",
    conjugations: {
      yo: "consigo",
      tú: "consigues",
      "él/ella/usted": "consigue",
      nosotros: "conseguimos",
      vosotros: "conseguís",
      "ellos/ellas/ustedes": "consiguen"
    },
    hintSentence: {
      spanish: "Él consigue buenos resultados siempre.",
      armenian: "Նա միշտ լավ արդյունքների է հասնում։"
    }
  },
  {
    id: "atraer",
    infinitive: "atraer",
    translation: "ձգել, գրավել",
    type: "go-yo",
    typeName: "Irregularidad en 'Yo' (-go)",
    explanation: "Ինչպես `traer` բայը, Yo դեմքում դառնում է atraigo, մյուս դեմքերը կանոնավոր են: ",
    conjugations: {
      yo: "atraigo",
      tú: "atraes",
      "él/ella/usted": "atrae",
      nosotros: "atraemos",
      vosotros: "atraéis",
      "ellos/ellas/ustedes": "atraen"
    },
    hintSentence: {
      spanish: "Ese jardín atrae a muchas mariposas.",
      armenian: "Այդ այգին ձգում է բազմաթիվ թիթեռների։"
    }
  },
  {
    id: "tener",
    infinitive: "tener",
    translation: "ունենալ",
    type: "other-irregular",
    typeName: "Mezcla de Irregularidades",
    explanation: "Yo դեմքում -go (tengo), իսկ մյուս դեմքերում (tú, él, ellos) ունի E ➔ IE փոփոխություն (tienes, tiene, tienen)։",
    conjugations: {
      yo: "tengo",
      tú: "tienes",
      "él/ella/usted": "tiene",
      nosotros: "tenemos",
      vosotros: "tenéis",
      "ellos/ellas/ustedes": "tienen"
    },
    hintSentence: {
      spanish: "Yo tengo una casa muy acogedora.",
      armenian: "Ես շատ հարմարավետ տուն ունեմ։"
    }
  },
  {
    id: "moverse",
    infinitive: "moverse",
    translation: "շարժվել",
    type: "o-ue",
    typeName: "Diptongo O ➔ UE (Reflexivo)",
    explanation: "O տառը դառնում է UE (բացառությամբ nosotros/vosotros), ուղեկցվում է անդրադարձ դերանուններով (me, te, se, nos, os, se):",
    conjugations: {
      yo: "me muevo",
      tú: "te mueves",
      "él/ella/usted": "se mueve",
      nosotros: "nos movemos",
      vosotros: "os movéis",
      "ellos/ellas/ustedes": "se mueven"
    },
    hintSentence: {
      spanish: "Me muevo despacio para no hacer ruido.",
      armenian: "Ես դանդաղ եմ շարժվում, որպեսզի աղմուկ չբարձրացնեմ։"
    }
  },
  {
    id: "ponerse_moreno",
    infinitive: "ponerse moreno",
    translation: "արևահարվել, մգանալ",
    type: "go-yo",
    typeName: "Ponerse + Adjetivo (-go + Reflexivo)",
    explanation: "Yo դեմքում ստանում է 'pongo' (իր անդրադարձ 'me pongo moreno' տարբերակով)։",
    conjugations: {
      yo: "me pongo moreno",
      tú: "te pones moreno",
      "él/ella/usted": "se pone moreno",
      nosotros: "nos ponemos morenos",
      vosotros: "os ponéis morenos",
      "ellos/ellas/ustedes": "se ponen morenos"
    },
    hintSentence: {
      spanish: "En verano siempre me pongo moreno en la playa.",
      armenian: "Ամռանը ես միշտ արևահարվում եմ լողափին։"
    }
  },
  {
    id: "elegir",
    infinitive: "elegir",
    translation: "ընտրել",
    type: "e-i",
    typeName: "Cambio Vocálico E ➔ I + Cambio G/J",
    explanation: "E տառը արմատում դառնում է I։ Yo դեմքում հնչյունաբանության համար G-ն փոխվում է J-ի (elijo):",
    conjugations: {
      yo: "elijo",
      tú: "eliges",
      "él/ella/usted": "elige",
      nosotros: "elegimos",
      vosotros: "elegís",
      "ellos/ellas/ustedes": "eligen"
    },
    hintSentence: {
      spanish: "Yo elijo la camisa blanca para la fiesta.",
      armenian: "Ես ընտրում եմ սպիտակ վերնաշապիկը երեկույթի համար։"
    }
  },
  {
    id: "empezar",
    infinitive: "empezar",
    translation: "սկսել",
    type: "e-ie",
    typeName: "Diptongo E ➔ IE",
    explanation: "Արմատի E-ն դառնում է IE (բացառությամբ nosotros/vosotros):",
    conjugations: {
      yo: "empiezo",
      tú: "empiezas",
      "él/ella/usted": "empieza",
      nosotros: "empezamos",
      vosotros: "empezáis",
      "ellos/ellas/ustedes": "empiezan"
    },
    hintSentence: {
      spanish: "La película empieza a las ocho.",
      armenian: "Ֆիլմը սկսվում է ժամը ութին։"
    }
  },
  {
    id: "entender",
    infinitive: "entender",
    translation: "հասկանալ",
    type: "e-ie",
    typeName: "Diptongo E ➔ IE",
    explanation: "Արմատի E-ն դառնում է IE (բացառությամբ nosotros/vosotros):",
    conjugations: {
      yo: "entiendo",
      tú: "entiendes",
      "él/ella/usted": "entiende",
      nosotros: "entendemos",
      vosotros: "entendéis",
      "ellos/ellas/ustedes": "entienden"
    },
    hintSentence: {
      spanish: "Sí, entiendo perfectamente la lección.",
      armenian: "Այո, ես հիանալի հասկանում եմ դասը։"
    }
  },
  {
    id: "contar_con",
    infinitive: "contar con",
    translation: "հույսը դնել մեկի վրա, հաշվի առնել",
    type: "o-ue",
    typeName: "Diptongo O ➔ UE",
    explanation: "O տառը դառնում է UE (բացառությամբ nosotros/vosotros):",
    conjugations: {
      yo: "cuento con",
      tú: "cuentas con",
      "él/ella/usted": "cuenta con",
      nosotros: "contamos con",
      vosotros: "contáis con",
      "ellos/ellas/ustedes": "cuentan con"
    },
    hintSentence: {
      spanish: "Tú cuentas con mi ayuda siempre.",
      armenian: "Դու միշտ կարող ես հույս դնել իմ օգնության վրա։"
    }
  },
  {
    id: "conducir",
    infinitive: "conducir",
    translation: "վարել (մեքենա)",
    type: "zco-yo",
    typeName: "Irregularidad en 'Yo' (-zco)",
    explanation: "Yo դեմքում ստանում է -zco (conduzco), մյուս դեմքերով խոնարհվում է որպես կանոնավոր -ir բայ։",
    conjugations: {
      yo: "conduzco",
      tú: "conduces",
      "él/ella/usted": "conduce",
      nosotros: "conducimos",
      vosotros: "conducís",
      "ellos/ellas/ustedes": "conducen"
    },
    hintSentence: {
      spanish: "Ella conduce muy bien de noche.",
      armenian: "Նա գիշերը շատ լավ է վարում։"
    }
  },
  {
    id: "conocer",
    infinitive: "conocer",
    translation: "ճանաչել, ծանոթ լինել",
    type: "zco-yo",
    typeName: "Irregularidad en 'Yo' (-zco)",
    explanation: "Yo դեմքում ստանում է -zco (conozco), իսկ մյուս դեմքերը կանոնավոր են:",
    conjugations: {
      yo: "conozco",
      tú: "conoces",
      "él/ella/usted": "conoce",
      nosotros: "conocemos",
      vosotros: "conocéis",
      "ellos/ellas/ustedes": "conocen"
    },
    hintSentence: {
      spanish: "Yo conozco una cafetería muy bonita cerca.",
      armenian: "Ես մոտակայքում մի շատ սիրուն սրճարան եմ ճանաչում։"
    }
  },
  {
    id: "seguir",
    infinitive: "seguir",
    translation: "շարունակել, հետևել",
    type: "e-i",
    typeName: "Cambio Vocálico E ➔ I + U muda en Yo",
    explanation: "E տառը դառնում է I։ Yo դեմքում u տառը դուրս է ընկնում հնչյունի պահպանման համար (sigo):",
    conjugations: {
      yo: "sigo",
      tú: "sigues",
      "él/ella/usted": "sigue",
      nosotros: "seguimos",
      vosotros: "seguís",
      "ellos/ellas/ustedes": "siguen"
    },
    hintSentence: {
      spanish: "Yo sigo practicando mi pronunciación.",
      armenian: "Ես շարունակում եմ մարզել իմ արտասանությունը։"
    }
  },
  {
    id: "corregir",
    infinitive: "corregir",
    translation: "ուղղել, սրբագրել",
    type: "e-i",
    typeName: "Cambio Vocálico E ➔ I + G/J en Yo",
    explanation: "E տառը փոխվում է I-ի (corrijo, corriges)։ Yo դեմքում g-ն դառնում է j (corrijo)։",
    conjugations: {
      yo: "corrijo",
      tú: "corriges",
      "él/ella/usted": "corrige",
      nosotros: "corregimos",
      vosotros: "corregís",
      "ellos/ellas/ustedes": "corrigen"
    },
    hintSentence: {
      spanish: "El profesor corrige los exámenes de español.",
      armenian: "Ուսուցիչը սրբագրում է իսպաներենի քննությունները։"
    }
  },
  {
    id: "costar",
    infinitive: "costar",
    translation: "արժենալ",
    type: "o-ue",
    typeName: "Diptongo O ➔ UE",
    explanation: "O տառը դառնում է UE (բացառությամբ nosotros/vosotros): Սովորաբար օգտագործվում է 3-րդ դեմքով։",
    conjugations: {
      yo: "cuesto",
      tú: "cuestas",
      "él/ella/usted": "cuesta",
      nosotros: "costamos",
      vosotros: "costáis",
      "ellos/ellas/ustedes": "cuestan"
    },
    hintSentence: {
      spanish: "Estos zapatos cuestan mucho.",
      armenian: "Այս կոշիկները շատ թանկ արժեն։"
    }
  },
  {
    id: "pedir",
    infinitive: "pedir",
    translation: "խնդրել, պատվիրել",
    type: "e-i",
    typeName: "Cambio Vocálico E ➔ I",
    explanation: "E տառը արմատում փոխվում է I-ի, բացի nosotros և vosotros դեմքերից։",
    conjugations: {
      yo: "pido",
      tú: "pides",
      "él/ella/usted": "pide",
      nosotros: "pedimos",
      vosotros: "pedís",
      "ellos/ellas/ustedes": "piden"
    },
    hintSentence: {
      spanish: "Yo pido una ensalada y ella un helado.",
      armenian: "Ես աղցան եմ պատվիրում, իսկ նա՝ պաղպաղակ։"
    }
  },
  {
    id: "volverse",
    infinitive: "volverse",
    translation: "դառնալ (մեկ այլ բան / բնավորության փոփոխություն)",
    type: "o-ue",
    typeName: "Diptongo O ➔ UE (Reflexivo)",
    explanation: "O տառը դառնում է UE։ Բայը անդրադարձ է (me vuelvo, te vuelves, se vuelve...):",
    conjugations: {
      yo: "me vuelvo",
      tú: "te vuelves",
      "él/ella/usted": "se vuelve",
      nosotros: "nos volvemos",
      vosotros: "os volvéis",
      "ellos/ellas/ustedes": "se vuelven"
    },
    hintSentence: {
      spanish: "Te vuelves loco con tantas reglas.",
      armenian: "Այսքան կանոններից դու խենթանում ես (գժվում ես):"
    }
  },
  {
    id: "decir",
    infinitive: "decir",
    translation: "ասել",
    type: "total-irregular",
    typeName: "Totalmente Irregular",
    explanation: "Անկանոն բայ է։ Yo դեմքը (digo), իսկ tú, él, ellos դեմքերում E-ն դառնում է I (dices, dice, dicen)։",
    conjugations: {
      yo: "digo",
      tú: "dices",
      "él/ella/usted": "dice",
      nosotros: "decimos",
      vosotros: "decís",
      "ellos/ellas/ustedes": "dicen"
    },
    hintSentence: {
      spanish: "Él siempre dice la verdad.",
      armenian: "Նա միշտ ճշմարտությունն է ասում։"
    }
  },
  {
    id: "dar",
    infinitive: "dar",
    translation: "տալ",
    type: "other-irregular",
    typeName: "Irregularidad en 'Yo' (-oy)",
    explanation: "Yo դեմքում տալիս է 'doy' ձևը, իսկ մյուս դեմքերը խոնարհվում են կանոնավոր (բացի Vosotros դեմքից՝ dais, առանց շեշտի)։",
    conjugations: {
      yo: "doy",
      tú: "das",
      "él/ella/usted": "da",
      nosotros: "damos",
      vosotros: "dais",
      "ellos/ellas/ustedes": "dan"
    },
    hintSentence: {
      spanish: "Yo siempre doy lo mejor de mí.",
      armenian: "Ես միշտ տալիս եմ իմ լավագույնը։"
    }
  },
  {
    id: "dormir",
    infinitive: "dormir",
    translation: "քնել",
    type: "o-ue",
    typeName: "Diptongo O ➔ UE",
    explanation: "O տառը արմատում փոխվում է UE-ի բոլոր դեմքերով, բացառությամբ nosotros-ի և vosotros-ի։",
    conjugations: {
      yo: "duermo",
      tú: "duermes",
      "él/ella/usted": "duerme",
      nosotros: "dormimos",
      vosotros: "dormís",
      "ellos/ellas/ustedes": "duermen"
    },
    hintSentence: {
      spanish: "Los domingos duermo hasta tarde.",
      armenian: "Կիրակի օրերը ես մինչև ուշ եմ քնում։"
    }
  },
  {
    id: "oir",
    infinitive: "oír",
    translation: "լսել (ֆիզիկապես ձայնը զգալ)",
    type: "other-irregular",
    typeName: "Irregular con Y / G en Yo",
    explanation: "Yo դեմքում դառնում է oigo, իսկ մյուս դեմքերում i տառը դառնում է y (oyes, oye, oyen)։ Oímos-ում ունի շեշտ։",
    conjugations: {
      yo: "oigo",
      tú: "oyes",
      "él/ella/usted": "oye",
      nosotros: "oímos",
      vosotros: "oís",
      "ellos/ellas/ustedes": "oyen"
    },
    hintSentence: {
      spanish: "¿Oyes ese ruido extraño afuera?",
      armenian: "Լսո՞ւմ ես դրսի այդ տարօրինակ ձայնը։"
    }
  },
  {
    id: "probar",
    infinitive: "probar",
    translation: "փորձել (ուտելիք, հագուստ)",
    type: "o-ue",
    typeName: "Diptongo O ➔ UE",
    explanation: "O տառը դառնում է UE (բացառությամբ nosotros/vosotros):",
    conjugations: {
      yo: "pruebo",
      tú: "pruebas",
      "él/ella/usted": "prueba",
      nosotros: "probamos",
      vosotros: "probáis",
      "ellos/ellas/ustedes": "prueban"
    },
    hintSentence: {
      spanish: "Yo pruebo la comida antes de servirla.",
      armenian: "Ես փորձում եմ ուտելիքը նախքան մատուցելը։"
    }
  },
  {
    id: "establecer",
    infinitive: "establecer",
    translation: "հաստատել, սահմանել",
    type: "zco-yo",
    typeName: "Irregularidad en 'Yo' (-zco)",
    explanation: "Yo դեմքը դառնում է 'establezco', մյուս դեմքերը կանոնավոր են (-cer բայերի պես)։",
    conjugations: {
      yo: "establezco",
      tú: "estableces",
      "él/ella/usted": "establece",
      nosotros: "establecemos",
      vosotros: "establecéis",
      "ellos/ellas/ustedes": "establecen"
    },
    hintSentence: {
      spanish: "Ellos establecen nuevas reglas en el trabajo.",
      armenian: "Նրանք աշխատավայրում նոր կանոններ են սահմանում։"
    }
  },
  {
    id: "estar",
    infinitive: "estar",
    translation: "լինել, գտնվել",
    type: "total-irregular",
    typeName: "Totalmente Irregular",
    explanation: "Շատ կարևոր անկանոն բայ։ Yo դեմքում 'estoy', իսկ tú, él, ellos դեմքերում ստանում են գրավոր շեշտ (á)՝ estás, está, están։",
    conjugations: {
      yo: "estoy",
      tú: "estás",
      "él/ella/usted": "está",
      nosotros: "estamos",
      vosotros: "estáis",
      "ellos/ellas/ustedes": "están"
    },
    hintSentence: {
      spanish: "El jardín de mi abuela está muy verde.",
      armenian: "Իմ տատիկի այգին շատ կանաչ է։"
    }
  },
  {
    id: "ser",
    infinitive: "ser",
    translation: "լինել (էություն, ինքնություն)",
    type: "total-irregular",
    typeName: "Totalmente Irregular",
    explanation: "Բնութագրող 'ser' բայը ամբողջովին անկանոն է բոլոր դեմքերում:",
    conjugations: {
      yo: "soy",
      tú: "eres",
      "él/ella/usted": "es",
      nosotros: "somos",
      vosotros: "sois",
      "ellos/ellas/ustedes": "son"
    },
    hintSentence: {
      spanish: "Yo soy profesor y ellos son estudiantes.",
      armenian: "Ես ուսուցիչ եմ, իսկ նրանք՝ ուսանողներ։"
    }
  },
  {
    id: "hacer",
    infinitive: "hacer",
    translation: "անել, պատրաստել",
    type: "go-yo",
    typeName: "Irregularidad en 'Yo' (-go)",
    explanation: "Yo դեմքում դառնում է 'hago', իսկ մնացած դեմքերը կանոնավոր են:",
    conjugations: {
      yo: "hago",
      tú: "haces",
      "él/ella/usted": "hace",
      nosotros: "hacemos",
      vosotros: "hacéis",
      "ellos/ellas/ustedes": "hacen"
    },
    hintSentence: {
      spanish: "Cuando hace frío me pongo una bufanda.",
      armenian: "Երբ ցուրտ է, ես շարֆ եմ կրում։"
    }
  },
  {
    id: "fregar",
    infinitive: "fregar",
    translation: "լվանալ, տրորել (հատակ, ամաններ)",
    type: "e-ie",
    typeName: "Diptongo E ➔ IE",
    explanation: "Արմատի E-ն դառնում է IE (բացառությամբ nosotros/vosotros):",
    conjugations: {
      yo: "friego",
      tú: "friegas",
      "él/ella/usted": "friega",
      nosotros: "fregamos",
      vosotros: "fregáis",
      "ellos/ellas/ustedes": "friegan"
    },
    hintSentence: {
      spanish: "Yo friego los platos después de cenar.",
      armenian: "Ես լվանում եմ ամանները ընթրիքից հետո։"
    }
  },
  {
    id: "cerrar",
    infinitive: "cerrar",
    translation: "փակել",
    type: "e-ie",
    typeName: "Diptongo E ➔ IE",
    explanation: "Արմատի E-ն դառնում է IE (բացառությամբ nosotros/vosotros):",
    conjugations: {
      yo: "cierro",
      tú: "cierras",
      "él/ella/usted": "cierra",
      nosotros: "cerramos",
      vosotros: "cerráis",
      "ellos/ellas/ustedes": "cierran"
    },
    hintSentence: {
      spanish: "Por favor, cierra la puerta al salir.",
      armenian: "Խնդրում եմ, դուրս գալիս փակիր դուռը։"
    }
  },
  {
    id: "merendar",
    infinitive: "merendar",
    translation: "հետկեսօրին թեթև սնվել",
    type: "e-ie",
    typeName: "Diptongo E ➔ IE",
    explanation: "Արմատի E-ն դառնում է IE (բացառությամբ nosotros/vosotros):",
    conjugations: {
      yo: "meriendo",
      tú: "meriendas",
      "él/ella/usted": "merienda",
      nosotros: "merendamos",
      vosotros: "merendáis",
      "ellos/ellas/ustedes": "meriendan"
    },
    hintSentence: {
      spanish: "Los niños meriendan galletas con leche.",
      armenian: "Երեխաները կեսօրից հետո թխվածքաբլիթ ու կաթ են ուտում/խմում։"
    }
  },
  {
    id: "invertir",
    infinitive: "invertir",
    translation: "ներդնել (գումար, ժամանակ)",
    type: "e-ie",
    typeName: "Diptongo E ➔ IE (Verbo -ir)",
    explanation: "Արմատի E-ն դառնում է IE (բացառությամբ nosotros/vosotros, որտեղ մնում է նույնը):",
    conjugations: {
      yo: "invierto",
      tú: "inviertes",
      "él/ella/usted": "invierte",
      nosotros: "invertimos",
      vosotros: "invertís",
      "ellos/ellas/ustedes": "invierten"
    },
    hintSentence: {
      spanish: "Él invierte tiempo en aprender idiomas.",
      armenian: "Նա ժամանակ է ներդնում լեզուներ սովորելու մեջ։"
    }
  },
  {
    id: "jugar",
    infinitive: "jugar",
    translation: "խաղալ",
    type: "o-ue",
    typeName: "Diptongo U ➔ UE",
    explanation: "Միակ իսպաներեն բայն է, որտեղ U տառը վերածվում է UE-ի (բացի nosotros/vosotros-ից)։",
    conjugations: {
      yo: "juego",
      tú: "juegas",
      "él/ella/usted": "juega",
      nosotros: "jugamos",
      vosotros: "jugáis",
      "ellos/ellas/ustedes": "juegan"
    },
    hintSentence: {
      spanish: "Yo juego al fútbol con mis amigos los sábados.",
      armenian: "Շաբաթ օրերը ես ընկերներիս հետ ֆուտբոլ եմ խաղում։"
    }
  },
  {
    id: "merecer",
    infinitive: "merecer",
    translation: "արժանի լինել, վաստակել",
    type: "zco-yo",
    typeName: "Irregularidad en 'Yo' (-zco)",
    explanation: "Yo դեմքում դառնում է 'merezco'։ Մնացած դեմքերը կանոնավոր են: ",
    conjugations: {
      yo: "merezco",
      tú: "mereces",
      "él/ella/usted": "merece",
      nosotros: "merecemos",
      vosotros: "merecéis",
      "ellos/ellas/ustedes": "merecen"
    },
    hintSentence: {
      spanish: "Tú mereces unas buenas vacaciones.",
      armenian: "Դու արժանի ես լավ հանգստի։"
    }
  },
  {
    id: "medir",
    infinitive: "medir",
    translation: "չափել, երկարություն ունենալ",
    type: "e-i",
    typeName: "Cambio Vocálico E ➔ I",
    explanation: "E տառը արմատում փոխվում է I-ի (yo mido, tú mides...), բացի nosotros և vosotros դեմքերից։",
    conjugations: {
      yo: "mido",
      tú: "mides",
      "él/ella/usted": "mide",
      nosotros: "medimos",
      vosotros: "medís",
      "ellos/ellas/ustedes": "miden"
    },
    hintSentence: {
      spanish: "¿Cuánto mide la mesa del comedor?",
      armenian: "Ինչքա՞ն է ճաշասեղանի չափսը/երկարությունը։"
    }
  },
  {
    id: "poner",
    infinitive: "poner",
    translation: "դնել, տեղադրել",
    type: "go-yo",
    typeName: "Irregularidad en 'Yo' (-go)",
    explanation: "Yo դեմքում ստանում է -go վերջավորություն (pongo), իսկ մնացած դեմքերը կանոնավոր են։",
    conjugations: {
      yo: "pongo",
      tú: "pones",
      "él/ella/usted": "pone",
      nosotros: "ponemos",
      vosotros: "ponéis",
      "ellos/ellas/ustedes": "ponen"
    },
    hintSentence: {
      spanish: "Yo pongo flores hermosas sobre la mesa.",
      armenian: "Ես սեղանի վրա գեղեցիկ ծաղիկներ եմ դնում։"
    }
  },
  {
    id: "morir",
    infinitive: "morir",
    translation: "մահանալ",
    type: "o-ue",
    typeName: "Diptongo O ➔ UE",
    explanation: "O տառը արմատում վերածվում է UE-ի (բացառությամբ nosotros/vosotros):",
    conjugations: {
      yo: "muero",
      tú: "mueres",
      "él/ella/usted": "muere",
      nosotros: "morimos",
      vosotros: "morís",
      "ellos/ellas/ustedes": "mueren"
    },
    hintSentence: {
      spanish: "Las plantas mueren si no les das agua.",
      armenian: "Բույսերը մահանում են, եթե նրանց ջուր չտաս։"
    }
  },
  {
    id: "nevar",
    infinitive: "nevar",
    translation: "ձյուն գալ (անձնական/անձեմ)",
    type: "o-ue",
    typeName: "Diptongo E ➔ IE (Impersonal)",
    explanation: "Արմատի E-ն դառնում է IE (nieva)։ Քանի որ բնական երևույթ է, հիմնականում օգտագործվում է միայն 3-րդ դեմքի եզակի թվով (nieva):",
    conjugations: {
      yo: "nievo",
      tú: "nievas",
      "él/ella/usted": "nieva",
      nosotros: "nevamos",
      vosotros: "neváis",
      "ellos/ellas/ustedes": "nievan"
    },
    hintSentence: {
      spanish: "En invierno siempre nieva mucho aquí.",
      armenian: "Ձմռանը այստեղ միշտ շատ ձյուն է գալիս։"
    }
  },
  {
    id: "obtener",
    infinitive: "obtener",
    translation: "ստանալ, ձեռք բերել",
    type: "other-irregular",
    typeName: "Mezcla (-go / e-ie)",
    explanation: "Ինչպես `tener` բայը՝ Yo դեմքում obtengo է, իսկ tú, él, ellos դեմքերում` obtienes, obtiene, obtienen։",
    conjugations: {
      yo: "obtengo",
      tú: "obtienes",
      "él/ella/usted": "obtiene",
      nosotros: "obtenemos",
      vosotros: "obtenéis",
      "ellos/ellas/ustedes": "obtienen"
    },
    hintSentence: {
      spanish: "Él obtiene un premio por su trabajo.",
      armenian: "Նա իր աշխատանքի համար մրցանակ է ստանում։"
    }
  },
  {
    id: "parecer",
    infinitive: "parecer",
    translation: "թվալ, նմանվել",
    type: "zco-yo",
    typeName: "Irregularidad en 'Yo' (-zco)",
    explanation: "Yo դեմքում դառնում է 'parezco', մյուս դեմքերը կանոնավոր են: ",
    conjugations: {
      yo: "parezco",
      tú: "pareces",
      "él/ella/usted": "parece",
      nosotros: "parecemos",
      vosotros: "parecéis",
      "ellos/ellas/ustedes": "parecen"
    },
    hintSentence: {
      spanish: "Me parece que mañana va a llover.",
      armenian: "Ինձ թվում է, որ վաղը անձրև է գալու։"
    }
  },
  {
    id: "pensar",
    infinitive: "pensar",
    translation: "մտածել",
    type: "e-ie",
    typeName: "Diptongo E ➔ IE",
    explanation: "Արմատի E-ն դառնում է IE (բացառությամբ nosotros/vosotros-ի)։",
    conjugations: {
      yo: "pienso",
      tú: "piensas",
      "él/ella/usted": "piensa",
      nosotros: "pensamos",
      vosotros: "pensáis",
      "ellos/ellas/ustedes": "piensan"
    },
    hintSentence: {
      spanish: "Yo pienso viajar a Italia este año.",
      armenian: "Ես մտածում եմ այս տարի Իտալիա ճանապարհորդելու մասին։"
    }
  },
  {
    id: "perder",
    infinitive: "perder",
    translation: "կորցնել, պարտվել",
    type: "e-ie",
    typeName: "Diptongo E ➔ IE",
    explanation: "Արմատի E-ն դառնում է IE (բացառությամբ nosotros/vosotros-ի)։",
    conjugations: {
      yo: "pierdo",
      tú: "pierdes",
      "él/ella/usted": "pierde",
      nosotros: "perdemos",
      vosotros: "perdéis",
      "ellos/ellas/ustedes": "pierden"
    },
    hintSentence: {
      spanish: "A veces yo pierdo mis llaves en casa.",
      armenian: "Երբեմն ես իմ բանալիները կորցնում եմ տանը։"
    }
  },
  {
    id: "llover",
    infinitive: "llover",
    translation: "անձրև գալ (անձնական/անձեմ)",
    type: "o-ue",
    typeName: "Diptongo O ➔ UE (Impersonal)",
    explanation: "O տառը դառնում է UE (llueve)։ Քանի որ բնական երևույթ է, Սովորաբար օգտագործվում է միայն 3-րդ դեմքով (llueve - անձրևում է)։",
    conjugations: {
      yo: "lluevo",
      tú: "llueves",
      "él/ella/usted": "llueve",
      nosotros: "llovemos",
      vosotros: "llovéis",
      "ellos/ellas/ustedes": "llueven"
    },
    hintSentence: {
      spanish: "Hoy llueve fuerte toda la tarde.",
      armenian: "Այսօր ամբողջ կեսօր ուժեղ անձրև է գալիս։"
    }
  },
  {
    id: "poder",
    infinitive: "poder",
    translation: "կարողանալ (ֆիզիկապես / թույլտվությամբ)",
    type: "o-ue",
    typeName: "Diptongo O ➔ UE",
    explanation: "O տառը արմատում վերածվում է UE-ի (բացառությամբ nosotros/vosotros):",
    conjugations: {
      yo: "puedo",
      tú: "puedes",
      "él/ella/usted": "puede",
      nosotros: "podemos",
      vosotros: "podéis",
      "ellos/ellas/ustedes": "pueden"
    },
    hintSentence: {
      spanish: "Yo puedo hablar un poco de español.",
      armenian: "Ես կարողանում եմ մի փոքր իսպաներեն խոսել։"
    }
  },
  {
    id: "despedirse",
    infinitive: "despedirse",
    translation: "հրաժեշտ տալ",
    type: "e-i",
    typeName: "Cambio Vocálico E ➔ I + Reflexivo",
    explanation: "E տառը դառնում է I։ Խոնարհվում է անդրադարձ դերանուններով (me despido, te despides...)։",
    conjugations: {
      yo: "me despido",
      tú: "te despides",
      "él/ella/usted": "se despide",
      nosotros: "nos despedimos",
      vosotros: "os despedís",
      "ellos/ellas/ustedes": "se despiden"
    },
    hintSentence: {
      spanish: "Yo me despido de mis amigos en el aeropuerto.",
      armenian: "Ես օդանավակայանում հրաժեշտ եմ տալիս իմ ընկերներին։"
    }
  },
  {
    id: "proponer",
    infinitive: "proponer",
    translation: "առաջարկել",
    type: "go-yo",
    typeName: "Irregularidad en 'Yo' (-go)",
    explanation: "Խոնարհվում է ինչպես `poner` բայը՝ Yo դեմքում propongo, իսկ մյուս դեմքերում կանոնավոր է (-poner)։",
    conjugations: {
      yo: "propongo",
      tú: "propones",
      "él/ella/usted": "propone",
      nosotros: "proponemos",
      vosotros: "proponéis",
      "ellos/ellas/ustedes": "proponen"
    },
    hintSentence: {
      spanish: "Yo propongo ir al cine esta noche.",
      armenian: "Ես առաջարկում եմ այսօր երեկոյան կինո գնալ։"
    }
  },
  {
    id: "contar",
    infinitive: "contar",
    translation: "պատմել, հաշվել",
    type: "o-ue",
    typeName: "Diptongo O ➔ UE",
    explanation: "O տառը դառնում է UE (բացառությամբ nosotros/vosotros-ի)։",
    conjugations: {
      yo: "cuento",
      tú: "cuentas",
      "él/ella/usted": "cuenta",
      nosotros: "contamos",
      vosotros: "contáis",
      "ellos/ellas/ustedes": "cuentan"
    },
    hintSentence: {
      spanish: "Mi abuela nos cuenta cuentos hermosos.",
      armenian: "Իմ տատիկը մեզ գեղեցիկ հեքիաթներ է պատմում։"
    }
  },
  {
    id: "pensarselo",
    infinitive: "pensárselo",
    translation: "մտորել, կշռադատել, մտածել դրա մասին",
    type: "e-ie",
    typeName: "Diptongo E ➔ IE (Reflexivo + Objeto)",
    explanation: "Pensar բայն է՝ անդրադարձ 'se' և ուղիղ խնդիր 'lo' դերանուններով (me lo pienso, te lo piensas...)։",
    conjugations: {
      yo: "me lo pienso",
      tú: "te lo piensas",
      "él/ella/usted": "se lo piensa",
      nosotros: "nos lo pensamos",
      vosotros: "os lo pensáis",
      "ellos/ellas/ustedes": "se lo piensan"
    },
    hintSentence: {
      spanish: "Antes de comprar esa casa, yo me lo pienso.",
      armenian: "Այդ տունը գնելուց առաջ ես լավ կշռադատում եմ։"
    }
  },
  {
    id: "ver",
    infinitive: "ver",
    translation: "տեսնել",
    type: "other-irregular",
    typeName: "Yo Irregular (veo)",
    explanation: "Yo դեմքում պահպանում է E տառը՝ 'veo' (առանց r-ի), մյուս դեմքերը խոնարհվում են որպես կանոնավոր -er բայ։",
    conjugations: {
      yo: "veo",
      tú: "ves",
      "él/ella/usted": "ve",
      nosotros: "vemos",
      vosotros: "veis",
      "ellos/ellas/ustedes": "ven"
    },
    hintSentence: {
      spanish: "Yo veo la televisión por la noche.",
      armenian: "Ես երեկոյան հեռուստացույց եմ դիտում։"
    }
  },
  {
    id: "volver",
    infinitive: "volver",
    translation: "վերադառնալ",
    type: "o-ue",
    typeName: "Diptongo O ➔ UE",
    explanation: "O տառը դառնում է UE (բացառությամբ nosotros/vosotros-ի)։",
    conjugations: {
      yo: "vuelvo",
      tú: "vuelves",
      "él/ella/usted": "vuelve",
      nosotros: "volvemos",
      vosotros: "volvéis",
      "ellos/ellas/ustedes": "vuelven"
    },
    hintSentence: {
      spanish: "Nosotros volvemos a casa en tren.",
      armenian: "Մենք գնացքով տուն ենք վերադառնում։"
    }
  },
  {
    id: "sentir",
    infinitive: "sentir",
    translation: "զգալ, ցավալ (ափսոսալ)",
    type: "e-ie",
    typeName: "Diptongo E ➔ IE (Verbo -ir)",
    explanation: "Արմատի E-ն ստանում է IE (բացի nosotros/vosotros)։",
    conjugations: {
      yo: "siento",
      tú: "sientes",
      "él/ella/usted": "siente",
      nosotros: "sentimos",
      vosotros: "sentís",
      "ellos/ellas/ustedes": "sienten"
    },
    hintSentence: {
      spanish: "Lo siento mucho por las malas noticias.",
      armenian: "Ես շատ եմ ցավում (ափսոսում եմ) վատ լուրերի համար։"
    }
  },
  {
    id: "repetir",
    infinitive: "repetir",
    translation: "կրկնել",
    type: "e-i",
    typeName: "Cambio Vocálico E ➔ I",
    explanation: "E տառը արմատում դառնում է I (repito, repites...), բացառությամբ nosotros-ի և vosotros-ի։",
    conjugations: {
      yo: "repito",
      tú: "repites",
      "él/ella/usted": "repite",
      nosotros: "repetimos",
      vosotros: "repetís",
      "ellos/ellas/ustedes": "repiten"
    },
    hintSentence: {
      spanish: "¿Puedes repetir la frase, por favor?",
      armenian: "Կարո՞ղ ես կրկնել նախադասությունը, խնդրում եմ։"
    }
  },
  {
    id: "aprobar",
    infinitive: "aprobar",
    translation: "անցնել քննությունը, հաստատել",
    type: "o-ue",
    typeName: "Diptongo O ➔ UE",
    explanation: "O տառը դառնում է UE (բացառությամբ nosotros/vosotros-ի)։",
    conjugations: {
      yo: "apruebo",
      tú: "apruebas",
      "él/ella/usted": "aprueba",
      nosotros: "aprobamos",
      vosotros: "aprobáis",
      "ellos/ellas/ustedes": "aprueban"
    },
    hintSentence: {
      spanish: "Yo siempre apruebo mis exámenes de español.",
      armenian: "Ես միշտ հանձնում եմ (անցնում եմ) իմ իսպաներենի քննությունները։"
    }
  },
  {
    id: "sonar",
    infinitive: "sonar",
    translation: "հնչել, ծանոթ լինել (ձայն տալ)",
    type: "o-ue",
    typeName: "Diptongo O ➔ UE",
    explanation: "O տառը դառնում է UE (բացառությամբ nosotros/vosotros-ի)։",
    conjugations: {
      yo: "sueno",
      tú: "suenas",
      "él/ella/usted": "suena",
      nosotros: "sonamos",
      vosotros: "sonáis",
      "ellos/ellas/ustedes": "suenan"
    },
    hintSentence: {
      spanish: "El teléfono suena en la sala.",
      armenian: "Հեռախոսը հնչում է հյուրասենյակում։"
    }
  },
  {
    id: "reir",
    infinitive: "reír",
    translation: "ծիծաղել",
    type: "e-i",
    typeName: "Cambio Vocálico E ➔ I (Con acento)",
    explanation: "E-ն դառնում է I, և տառերի վրա կան գրավոր շեշտեր (río, ríes, ríe, reímos, reís, ríen)։",
    conjugations: {
      yo: "río",
      tú: "ríes",
      "él/ella/usted": "ríe",
      nosotros: "reímos",
      vosotros: "reís",
      "ellos/ellas/ustedes": "ríen"
    },
    hintSentence: {
      spanish: "Nosotros nos reímos mucho con tus chistes.",
      armenian: "Մենք շատ ենք ծիծաղում քո կատակների վրա։"
    }
  },
  {
    id: "divertirse",
    infinitive: "divertirse",
    translation: "զվարճանալ, լավ ժամանակ անցկացնել",
    type: "e-ie",
    typeName: "Diptongo E ➔ IE + Reflexivo",
    explanation: "E տառը դառնում է IE, նաև անդրադարձ է (me divierto, te diviertes...)։",
    conjugations: {
      yo: "me divierto",
      tú: "te diviertes",
      "él/ella/usted": "se divierte",
      nosotros: "nos divertimos",
      vosotros: "os divertís",
      "ellos/ellas/ustedes": "se divierten"
    },
    hintSentence: {
      spanish: "En la fiesta siempre me divierto mucho.",
      armenian: "Երեկույթին ես միշտ շատ եմ զվարճանում։"
    }
  },
  {
    id: "vestirse",
    infinitive: "vestirse",
    translation: "հագնվել",
    type: "e-i",
    typeName: "Cambio Vocálico E ➔ I + Reflexivo",
    explanation: "E-ն դառնում է I (me visto, te vistes...), բացի nosotros/vosotros-ից։",
    conjugations: {
      yo: "me visto",
      tú: "te vistes",
      "él/ella/usted": "se viste",
      nosotros: "nos vestimos",
      vosotros: "os vestís",
      "ellos/ellas/ustedes": "se visten"
    },
    hintSentence: {
      spanish: "Yo me visto elegante para la cena.",
      armenian: "Ես նրբագեղ (էլեգանտ) եմ հագնվում ընթրիքի համար։"
    }
  },
  {
    id: "atender",
    infinitive: "atender",
    translation: "սպասարկել, ուշադրություն դարձնել",
    type: "e-ie",
    typeName: "Diptongo E ➔ IE",
    explanation: "E տառը դառնում է IE (բացառությամբ nosotros/vosotros-ի)։",
    conjugations: {
      yo: "atiendo",
      tú: "atiendes",
      "él/ella/usted": "atiende",
      nosotros: "atendemos",
      vosotros: "atendéis",
      "ellos/ellas/ustedes": "atienden"
    },
    hintSentence: {
      spanish: "El camarero nos atiende muy rápido.",
      armenian: "Մատուցողը մեզ շատ արագ է սպասարկում։"
    }
  },
  {
    id: "darse_prisa",
    infinitive: "darse prisa",
    translation: "շտապել",
    type: "other-irregular",
    typeName: "Darse (yo doy) + Sustantivo",
    explanation: "Dar բայով անդրադարձ կառուցվածքն է (me doy prisa, te das prisa, se da prisa...)։",
    conjugations: {
      yo: "me doy prisa",
      tú: "te das prisa",
      "él/ella/usted": "se da prisa",
      nosotros: "nos damos prisa",
      vosotros: "os dais prisa",
      "ellos/ellas/ustedes": "se dan prisa"
    },
    hintSentence: {
      spanish: "¡Nosotros nos damos prisa para llegar a tiempo!",
      armenian: "Մենք շտապում ենք, որպեսզի ժամանակին տեղ հասնենք։"
    }
  },
  {
    id: "acordarse_de",
    infinitive: "acordarse de",
    translation: "հիշել ինչ-որ բան/մեկին",
    type: "o-ue",
    typeName: "Diptongo O ➔ UE + Reflexivo",
    explanation: "O տառը դառնում է UE, խոնարհվում է դերանուններով և պահանջում `de` նախդիրը։",
    conjugations: {
      yo: "me acuerdo de",
      tú: "te acuerdas de",
      "él/ella/usted": "se acuerda de",
      nosotros: "nos acordamos de",
      vosotros: "os acordáis de",
      "ellos/ellas/ustedes": "se acuerdan de"
    },
    hintSentence: {
      spanish: "Yo siempre me acuerdo de tu cumpleaños.",
      armenian: "Ես միշտ հիշում եմ քո ծննդյան օրը։"
    }
  },
  {
    id: "servir",
    infinitive: "servir",
    translation: "ծառայել, օգտակար լինել",
    type: "e-i",
    typeName: "Cambio Vocálico E ➔ I",
    explanation: "E տառը արմատում դառնում է I (sirvo, sirves...), բացառությամբ nosotros/vosotros-ի։",
    conjugations: {
      yo: "sirvo",
      tú: "sirves",
      "él/ella/usted": "sirve",
      nosotros: "servimos",
      vosotros: "servís",
      "ellos/ellas/ustedes": "sirven"
    },
    hintSentence: {
      spanish: "Esta herramienta sirve para arreglar el jardín.",
      armenian: "Այս գործիքը ծառայում է այգին կարգի բերելու համար։"
    }
  },
  {
    id: "escoger",
    infinitive: "escoger",
    translation: "ընտրել",
    type: "regular",
    typeName: "Cambio G/J en 'Yo' únicamente",
    explanation: "Կանոնավոր բայ է, բայց Yo դեմքում դառնում է `escojo` (G-ն վերածվում է J-ի, որ ձայնը պահպանվի)։",
    conjugations: {
      yo: "escojo",
      tú: "escoges",
      "él/ella/usted": "escoge",
      nosotros: "escogemos",
      vosotros: "escogéis",
      "ellos/ellas/ustedes": "escogen"
    },
    hintSentence: {
      spanish: "Yo escogí unas flores hermosas de la tienda.",
      armenian: "Ես խանութից գեղեցիկ ծաղիկներ ընտրեցի։"
    }
  },
  {
    id: "caer",
    infinitive: "caer",
    translation: "ընկնել",
    type: "go-yo",
    typeName: "Irregularidad en 'Yo' (-go)",
    explanation: "Yo դեմքում դառնում է 'caigo', իսկ մնացած դեմքերում i տառը դառնում է y կամ կանոնավոր է (caes, cae...)։",
    conjugations: {
      yo: "caigo",
      tú: "caes",
      "él/ella/usted": "cae",
      nosotros: "caemos",
      vosotros: "caéis",
      "ellos/ellas/ustedes": "caen"
    },
    hintSentence: {
      spanish: "¡Cuidado! Las hojas caen del árbol.",
      armenian: "Զգո՛ւյշ, տերևները ծառից ցած են ընկնում։"
    }
  },
  {
    id: "traducir",
    infinitive: "traducir",
    translation: "թարգմանել",
    type: "zco-yo",
    typeName: "Irregularidad en 'Yo' (-zco)",
    explanation: "Yo դեմքում ստանում է -zco (traduzco), իսկ մյուս դեմքերով կանոնավոր է -ir-ի համար։",
    conjugations: {
      yo: "traduzco",
      tú: "traduces",
      "él/ella/usted": "traduce",
      nosotros: "traducimos",
      vosotros: "traducís",
      "ellos/ellas/ustedes": "traducen"
    },
    hintSentence: {
      spanish: "Yo traduzco las frases de español al armenio.",
      armenian: "Ես թարգմանում եմ նախադասությունները իսպաներենից հայերեն։"
    }
  },
  {
    id: "encontrar",
    infinitive: "encontrar",
    translation: "գտնել",
    type: "o-ue",
    typeName: "Diptongo O ➔ UE",
    explanation: "O տառը դառնում է UE (բացառությամբ nosotros/vosotros-ի)։",
    conjugations: {
      yo: "encuentro",
      tú: "encuentras",
      "él/ella/usted": "encuentra",
      nosotros: "encontramos",
      vosotros: "encontráis",
      "ellos/ellas/ustedes": "encuentran"
    },
    hintSentence: {
      spanish: "Yo siempre encuentro cosas interesantes aquí.",
      armenian: "Ես միշտ հետաքրքիր իրեր եմ գտնում այստեղ։"
    }
  },
  {
    id: "venir",
    infinitive: "venir",
    translation: "գալ",
    type: "total-irregular",
    typeName: "Totalmente Irregular",
    explanation: "Yo դեմքում 'vengo' է, իսկ tú, él, ellos դեմքերում ստանում է E ➔ IE փոփոխություն (vienes, viene, vienen)։",
    conjugations: {
      yo: "vengo",
      tú: "vienes",
      "él/ella/usted": "viene",
      nosotros: "venimos",
      vosotros: "venís",
      "ellos/ellas/ustedes": "vienen"
    },
    hintSentence: {
      spanish: "El tren viene con un poco de retraso hoy.",
      armenian: "Գնացքն այսօր մի փոքր ուշացումով է գալիս։"
    }
  },
  {
    id: "valer",
    infinitive: "valer",
    translation: "արժենալ, պիտանի լինել",
    type: "go-yo",
    typeName: "Irregularidad en 'Yo' (-go)",
    explanation: "Yo դեմքում ստանում է -go (valgo), այլ դեմքերում կանոնավոր է։",
    conjugations: {
      yo: "valgo",
      tú: "vales",
      "él/ella/usted": "vale",
      nosotros: "valemos",
      vosotros: "valéis",
      "ellos/ellas/ustedes": "valen"
    },
    hintSentence: {
      spanish: "Esta experiencia vale mucho para mí.",
      armenian: "Այս փորձառությունը շատ մեծ արժեք ունի ինձ համար։"
    }
  },
  {
    id: "comprobar",
    infinitive: "comprobar",
    translation: "ստուգել, հաստատել (ճշգրտությունը)",
    type: "o-ue",
    typeName: "Diptongo O ➔ UE",
    explanation: "O տառը դառնում է UE (compruebo, compruebas...), բացի nosotros/vosotros դեմքերից։",
    conjugations: {
      yo: "compruebo",
      tú: "compruebas",
      "él/ella/usted": "comprueba",
      nosotros: "comprobamos",
      vosotros: "comprobáis",
      "ellos/ellas/ustedes": "comprueban"
    },
    hintSentence: {
      spanish: "Yo compruebo las respuestas al final del juego.",
      armenian: "Ես ստուգում եմ պատասխանները խաղի վերջում։"
    }
  }
];
