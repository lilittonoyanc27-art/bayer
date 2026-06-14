export interface Sentence {
  id: string;
  spanish: string;
  armenian: string;
  verbsUsed: string[]; // Reference ids of verbs used if applicable
}

export interface ReadingTheme {
  themeId: string;
  titleSpanish: string;
  titleArmenian: string;
  emoji: string;
  sentences: Sentence[];
  description: string;
}

export const READING_THEMES: ReadingTheme[] = [
  {
    themeId: "casa",
    titleSpanish: "LA CASA",
    titleArmenian: "ՏՈՒՆ",
    emoji: "🏠",
    description: "Տան հարմարավետության, լույսը վառելու, կահույք դասավորելու և նոր գորգ դնելու մասին։",
    sentences: [
      {
        id: "casa-1",
        spanish: "Ahora vivo en un piso pequeño, pero muy cómodo.",
        armenian: "Հիմա ես ապրում եմ փոքր, բայց շատ հարմար բնակարանում։",
        verbsUsed: []
      },
      {
        id: "casa-2",
        spanish: "Cada mañana abro la ventana, enciendo la luz y preparo café en la cocina.",
        armenian: "Ամեն առավոտ ես բացում եմ պատուհանը, վառում եմ լույսը և խոհանոցում սուրճ եմ պատրաստում։",
        verbsUsed: ["encender"]
      },
      {
        id: "casa-3",
        spanish: "Ayer limpié el salón, puse flores sobre la mesa y ordené mi armario.",
        armenian: "Երեկ ես մաքրեցի հյուրասենյակը, ծաղիկներ դրեցի սեղանի վրա և դասավորեցի պահարանս։",
        verbsUsed: ["poner"]
      },
      {
        id: "casa-4",
        spanish: "Antes no tenía muchas cosas, pero poco a poco compré muebles nuevos.",
        armenian: "Առաջ ես շատ իրեր չունեի, բայց քիչ-քիչ գնեցի նոր կահույք։",
        verbsUsed: ["tener"]
      },
      {
        id: "casa-5",
        spanish: "Mañana cambiaré las cortinas y pondré una alfombra nueva en el dormitorio.",
        armenian: "Վաղը ես կփոխեմ վարագույրները և նոր գորգ կդնեմ ննջասենյակում։",
        verbsUsed: ["poner"]
      },
      {
        id: "casa-6",
        spanish: "Creo que mi casa será más bonita y acogedora.",
        armenian: "Կարծում եմ՝ իմ տունն ավելի գեղեցիկ և հարմարավետ կլինի։",
        verbsUsed: ["ser"]
      }
    ]
  },
  {
    themeId: "ropa",
    titleSpanish: "LA ROPA",
    titleArmenian: "ՀԱԳՈՒՍՏ",
    emoji: "👕",
    description: "Հարմարավետ հագուստ ընտրելու, տաք բաճկոն հագնելու և նոր կոշիկներ գնելու մասին։",
    sentences: [
      {
        id: "ropa-1",
        spanish: "Normalmente llevo ropa cómoda: vaqueros, camiseta y zapatillas.",
        armenian: "Սովորաբար ես հագնում եմ հարմար հագուստ՝ ջինս, շապիկ և սպորտային կոշիկներ։",
        verbsUsed: []
      },
      {
        id: "ropa-2",
        spanish: "Cuando hace frío, me pongo una chaqueta y una bufanda.",
        armenian: "Երբ ցուրտ է, ես հագնում եմ բաճկոն և շարֆ։",
        verbsUsed: ["poner", "hacer"]
      },
      {
        id: "ropa-3",
        spanish: "Ayer fui a una tienda y escogí una camisa blanca.",
        armenian: "Երեկ ես գնացի խանութ և ընտրեցի սպիտակ վերնաշապիկ։",
        verbsUsed: ["ir", "escoger"]
      },
      {
        id: "ropa-4",
        spanish: "También me probé un vestido, pero me quedó grande.",
        armenian: "Ես նաև փորձեցի մի զգեստ, բայց այն ինձ մեծ էր։",
        verbsUsed: ["probar"]
      },
      {
        id: "ropa-5",
        spanish: "La semana que viene compraré zapatos nuevos para una fiesta.",
        armenian: "Հաջորդ շաբաթ ես նոր կոշիկներ կգնեմ երեկույթի համար։",
        verbsUsed: []
      },
      {
        id: "ropa-6",
        spanish: "Me vestiré elegante y llevaré una chaqueta bonita.",
        armenian: "Ես էլեգանտ կհագնվեմ և գեղեցիկ բաճկոն կհագնեմ։",
        verbsUsed: ["vestirse"]
      }
    ]
  },
  {
    themeId: "jardin",
    titleSpanish: "EL JARDÍN",
    titleArmenian: "ԱՅԳԻ",
    emoji: "🌻",
    description: "Տատիկի գեղեցիկ այգու, բույսերի աճի, ծաղիկների և բանջարեղենի տնկման մասին։",
    sentences: [
      {
        id: "jardin-1",
        spanish: "Mi abuela tiene un jardín grande con flores y árboles.",
        armenian: "Իմ տատիկը մեծ այգի ունի՝ ծաղիկներով և ծառերով։",
        verbsUsed: ["tener"]
      },
      {
        id: "jardin-2",
        spanish: "En primavera las plantas crecen y las flores florecen.",
        armenian: "Գարնանը բույսերը աճում են, իսկ ծաղիկները ծաղկում են։",
        verbsUsed: []
      },
      {
        id: "jardin-3",
        spanish: "Ayer regamos las flores, cortamos la hierba y recogimos verduras del huerto.",
        armenian: "Երեկ մենք ջրեցինք ծաղիկները, կտրեցինք խոտը և բանջարանոցից բանջարեղեն հավաքեցինք։",
        verbsUsed: []
      },
      {
        id: "jardin-4",
        spanish: "Antes había pocas plantas, pero ahora el jardín está muy verde.",
        armenian: "Առաջ քիչ բույսեր կային, բայց հիմա այգին շատ կանաչ է։",
        verbsUsed: ["estar"]
      },
      {
        id: "jardin-5",
        spanish: "Mañana plantaremos tomates, pepinos y zanahorias.",
        armenian: "Վաղը մենք լոլիկ, վարունգ և գազար կտնկենք։",
        verbsUsed: []
      },
      {
        id: "jardin-6",
        spanish: "Si hace buen tiempo, trabajaremos todo el día en el jardín.",
        armenian: "Ենթադրենք լավ եղանակ լինի, ամբողջ օրը կաշխատենք այգում։",
        verbsUsed: ["hacer"]
      }
    ]
  },
  {
    themeId: "restaurante",
    titleSpanish: "EL RESTAURANTE",
    titleArmenian: "ՌԵՍՏՈՐԱՆ",
    emoji: "🥘",
    description: "Պաեյա պատվիրելու, նոր ուտեստներ փորձելու և լավ սպասարկման մասին։",
    sentences: [
      {
        id: "restaurante-1",
        spanish: "Hoy como en un restaurante típico con mis amigos.",
        armenian: "Այսօր ես ընկերներիս հետ ուտում եմ ավանդական ռեստորանում։",
        verbsUsed: []
      },
      {
        id: "restaurante-2",
        spanish: "Pedimos paella, ensalada y jugo natural.",
        armenian: "Մենք պատվիրում ենք պաեյա, աղցան և բնական հյութ։",
        verbsUsed: ["pedir"]
      },
      {
        id: "restaurante-3",
        spanish: "Ayer fuimos a otro restaurante y probamos platos nuevos.",
        armenian: "Երեկ մենք գնացինք ուրիշ ռեստորան և փորձեցինք նոր ուտեստներ։",
        verbsUsed: ["ir", "probar"]
      },
      {
        id: "restaurante-4",
        spanish: "El camarero nos atendió muy bien y nos recomendó un postre delicioso.",
        armenian: "Մատուցողը մեզ շատ լավ սպասարկեց և խորհուրդ տվեց համեղ աղանդեր։",
        verbsUsed: ["atender"]
      },
      {
        id: "restaurante-5",
        spanish: "La próxima vez iremos a un restaurante cerca del mar.",
        armenian: "Հաջորդ անգամ մենք կգնանք ծովի մոտ գտնվող ռեստորան։",
        verbsUsed: ["ir"]
      },
      {
        id: "restaurante-6",
        spanish: "Comeremos pescado, hablaremos mucho y lo pasaremos bien.",
        armenian: "Մենք ձուկ կուտենք, շատ կխոսենք և լավ ժամանակ կանցկացնենք։",
        verbsUsed: []
      }
    ]
  },
  {
    themeId: "viaje",
    titleSpanish: "EL VIAJE",
    titleArmenian: "ՃԱՆԱՊԱՐՀՈՐԴՈՒԹՅՈՒՆ",
    emoji: "✈️",
    description: "Ճամպրուկը հավաքելու, Իսպանիա կատարած ուղևորության և տեսարժան վայրերի հետ ծանոթանալու մասին։",
    sentences: [
      {
        id: "viaje-1",
        spanish: "Me gusta viajar y conocer lugares nuevos.",
        armenian: "Ես սիրում եմ ճանապարհորդել և ծանոթանալ նոր վայրերի։",
        verbsUsed: ["conocer"]
      },
      {
        id: "viaje-2",
        spanish: "Ahora preparo mi maleta y elijo la ropa para el viaje.",
        armenian: "Հիմա ես հավաքում եմ ճամպրուկս և ընտրում եմ հագուստը ճանապարհորդության համար։",
        verbsUsed: ["elegir"]
      },
      {
        id: "viaje-3",
        spanish: "El año pasado viajé a España y visité Barcelona.",
        armenian: "Անցյալ տարի ես ճանապարհորդեցի Իսպանիա և այցելեցի Բարսելոնա։",
        verbsUsed: []
      },
      {
        id: "viaje-4",
        spanish: "Caminé por el centro, tomé fotos y compré recuerdos.",
        armenian: "Ես զբոսնեցի կենտրոնում, լուսանկարեցի և հուշանվերներ գնեցի։",
        verbsUsed: []
      },
      {
        id: "viaje-5",
        spanish: "El próximo verano viajaré a Italia con mi familia.",
        armenian: "Հաջորդ ամառ ես ընտանիքիս հետ կճանապարհորդեմ Իտալիա։",
        verbsUsed: []
      },
      {
        id: "viaje-6",
        spanish: "Visitaremos museos, comeremos platos típicos y descansaremos en la playa.",
        armenian: "Մենք կայցելենք թանգարաններ, կուտենք ավանդական ուտեստներ և կհանգստանանք լողափում։",
        verbsUsed: []
      }
    ]
  }
];
