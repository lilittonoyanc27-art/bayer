import React, { useState, useEffect, useMemo } from "react";
import { 
  BookOpen, 
  Search, 
  SlidersHorizontal, 
  Check, 
  RotateCcw, 
  Gamepad2, 
  Trophy, 
  ArrowRight, 
  Sparkles, 
  HelpCircle, 
  BookMarked,
  Layers,
  Award,
  Zap,
  Info,
  CheckCircle,
  XCircle,
  Clock
} from "lucide-react";
import { VERBS_DATA, Verb, VerbConjugations } from "./verbsData";
import { READING_THEMES, ReadingTheme, Sentence } from "./textsData";
import { conjugateAllTenses, TENSES_LIST, TenseKey } from "./conjugator";

export default function App() {
  // Navigation Tabs
  // 'verbs' | 'reading' | 'games' | 'progress' | 'intro'
  const [activeTab, setActiveTab] = useState<string>("intro");

  // Verb Theory State
  const [searchQuery, setSearchQuery] = useState<string>(" ");
  const [selectedVerbType, setSelectedVerbType] = useState<string>("all");
  const [selectedVerb, setSelectedVerb] = useState<Verb | null>(VERBS_DATA[0]);
  const [selectedTense, setSelectedTense] = useState<TenseKey>("presente");
  const [learnedVerbs, setLearnedVerbs] = useState<string[]>(() => {
    const saved = localStorage.getItem("learned_verbs");
    return saved ? JSON.parse(saved) : [];
  });

  // Reading Stories state
  const [selectedTheme, setSelectedTheme] = useState<ReadingTheme>(READING_THEMES[0]);
  const [expandedSentenceId, setExpandedSentenceId] = useState<string | null>(null);
  const [readThemes, setReadThemes] = useState<string[]>(() => {
    const saved = localStorage.getItem("read_themes");
    return saved ? JSON.parse(saved) : [];
  });

  // Game center overall score
  const [totalXP, setTotalXP] = useState<number>(() => {
    const saved = localStorage.getItem("total_xp");
    return saved ? parseInt(saved, 10) : 0;
  });

  // Game tracking state
  const [currentGameId, setCurrentGameId] = useState<number>(1);

  // Filtered verbs list for theory
  const filteredVerbs = useMemo(() => {
    return VERBS_DATA.filter((verb) => {
      const matchSearch = 
        verb.infinitive.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
        verb.translation.toLowerCase().includes(searchQuery.trim().toLowerCase());
      const matchType = selectedVerbType === "all" || verb.type === selectedVerbType;
      return matchSearch && matchType;
    });
  }, [searchQuery, selectedVerbType]);

  // Persist learned verbs
  useEffect(() => {
    localStorage.setItem("learned_verbs", JSON.stringify(learnedVerbs));
  }, [learnedVerbs]);

  // Persist read themes
  useEffect(() => {
    localStorage.setItem("read_themes", JSON.stringify(readThemes));
  }, [readThemes]);

  // Persist XP
  useEffect(() => {
    localStorage.setItem("total_xp", totalXP.toString());
  }, [totalXP]);

  const toggleLearnedVerb = (verbId: string, event: React.MouseEvent) => {
    event.stopPropagation();
    setLearnedVerbs((prev) => {
      const isExist = prev.includes(verbId);
      let updated;
      if (isExist) {
        updated = prev.filter((id) => id !== verbId);
      } else {
        updated = [...prev, verbId];
        // Grant some XP for marking learned
        setTotalXP(p => p + 10);
      }
      return updated;
    });
  };

  const markThemeRead = (themeId: string) => {
    if (!readThemes.includes(themeId)) {
      setReadThemes((prev) => [...prev, themeId]);
      setTotalXP((p) => p + 50); // Stories give high experience points
    }
  };

  // Irregular forms categories
  const verbTypes = [
    { value: "all", label: "Բոլորը (Все)" },
    { value: "regular", label: "Կանոնավոր (Regulares)" },
    { value: "e-ie", label: "E ➔ IE (Diptongo)" },
    { value: "o-ue", label: "O ➔ UE (Diptongo)" },
    { value: "e-i", label: "E ➔ I (Cambio vocálico)" },
    { value: "go-yo", label: "Yo ➔ -go" },
    { value: "zco-yo", label: "Yo ➔ -zco" },
    { value: "total-irregular", label: "Լրիվ Անկանոն (Muy Irregular)" },
  ];

  // Global Progress Levels
  const learnerLevels = [
    { minXp: 0, title: "Սկսնակ (Principiante)", color: "text-amber-500 bg-amber-50" },
    { minXp: 300, title: "Կանոնավոր Ճամփորդ (Viajero)", color: "text-blue-500 bg-blue-50" },
    { minXp: 800, title: "Բայերի Վարպետ (Maestro de Verbos)", color: "text-purple-500 bg-purple-50" },
    { minXp: 1500, title: "Իսպաներենի Ասպետ (Caballero de la Lengua)", color: "text-emerald-500 bg-emerald-50" },
  ];

  const currentLevel = useMemo(() => {
    const level = [...learnerLevels].reverse().find(l => totalXP >= l.minXp);
    return level || learnerLevels[0];
  }, [totalXP]);

  return (
    <div className="min-h-screen bg-vibrant-bg text-dark font-sans antialiased">
      {/* Top Professional Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md vibrant-header shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab("intro")}>
              <div className="bg-primary text-white p-2.5 rounded-xl shadow-md flex items-center justify-center transform hover:scale-105 transition-transform">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <span className="font-sans font-extrabold text-xl sm:text-2xl tracking-tight text-primary uppercase">
                  Es<span className="text-dark">Verbos</span>
                </span>
                <span className="block text-[10px] uppercase font-mono tracking-widest text-[#2D3436]/60">
                  Իսպաներենի Բայերի Օգնական
                </span>
              </div>
            </div>

            {/* Navigation Tabs (Desktop) */}
            <nav className="hidden md:flex space-x-1">
              {[
                { id: "intro", label: "Ներածություն", icon: Info },
                { id: "verbs", label: "Բայեր & Տեսություն", icon: BookMarked },
                { id: "reading", label: "Ինտերակտիվ Ընթերցանություն", icon: BookOpen },
                { id: "games", label: "Խաղային Կենտրոն", icon: Gamepad2 },
                { id: "progress", label: "Իմ Պրոգրեսը", icon: Trophy }
              ].map((tab) => {
                const IconComp = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`nav-tab-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? "bg-secondary text-white shadow-md transform -translate-y-0.5"
                        : "text-slate-600 hover:text-dark hover:bg-slate-100"
                    }`}
                  >
                    <IconComp className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* XP Status Tracker */}
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2 bg-gradient-to-r from-primary to-[#FF8585] text-white px-3.5 py-1.5 rounded-full shadow-sm">
                <Zap className="w-4 h-4 fill-current animate-pulse text-warning" />
                <span className="font-mono font-bold text-sm">{totalXP} XP</span>
              </div>
              <div className="hidden sm:block text-right">
                <div className="text-xs text-slate-400">Աստիճան</div>
                <div className="text-xs font-semibold text-slate-700">{currentLevel.title}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs (Mobile scroll rail) */}
        <div className="md:hidden flex border-t border-slate-100 overflow-x-auto bg-slate-50/50 py-1.5 px-2 space-x-1 scrollbar-none scroll-smooth">
          {[
            { id: "intro", label: "Ներածություն", icon: Info },
            { id: "verbs", label: "Բայեր", icon: BookMarked },
            { id: "reading", label: "Ընթերցում", icon: BookOpen },
            { id: "games", label: "Խաղեր", icon: Gamepad2 },
            { id: "progress", label: "Պրոգրես", icon: Trophy }
          ].map((tab) => {
            const IconComp = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`m-nav-tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? "bg-secondary text-white shadow"
                    : "text-slate-600 hover:text-slate-900 bg-white border border-slate-200"
                }`}
              >
                <IconComp className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* TAB 0: INTRO/WELCOME SCREEN */}
        {activeTab === "intro" && (
          <div className="space-y-8 animate-fade-in">
            {/* Elegant Hero Banner */}
            <div className="bg-gradient-to-br from-dark to-[#424B4D] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-xl border border-white/10">
              <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                <Sparkles className="w-64 h-64 text-warning" />
              </div>
              <div className="relative z-10 max-w-2xl space-y-4">
                <div className="inline-flex items-center space-x-2 bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-mono uppercase tracking-widest border border-primary/30 font-semibold">
                  <Award className="w-4 h-4" /> Իսպաներենի Ակադեմիա
                </div>
                <h1 className="text-3xl sm:text-5xl font-sans font-extrabold tracking-tight">
                  Տիրապետի՛ր <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-warning">Ամենակարևոր</span> Իսպաներեն Բայերին
                </h1>
                <p className="text-[#F9FAFB]/90 text-sm sm:text-base leading-relaxed">
                  Բարի գալուստ ինտերակտիվ կրթական հարթակ, որը ստեղծված է հատուկ հայախոսների համար։ Սովորի՛ր անկանոն և կանոնավոր բայերի ամբողջական խոնարհումները, կարդա՛ երկլեզվանի թեմաներ և խաղա՛ 5 մասնագիտացված խաղեր քո գիտելիքները ամրապնդելու համար։
                </p>
                <div className="pt-4 flex flex-wrap gap-4">
                  <button
                    onClick={() => setActiveTab("verbs")}
                    className="bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-2xl shadow-lg hover:shadow-primary/20 transform hover:-translate-y-0.5 transition-all text-sm flex items-center space-x-2 cursor-pointer"
                  >
                    <span>Սկսել բայերից</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setActiveTab("games")}
                    className="bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-2xl backdrop-blur-sm border border-white/15 hover:border-white/25 transform hover:-translate-y-0.5 transition-all text-sm flex items-center space-x-2 cursor-pointer"
                  >
                    <span>Խաղալ և մարզվել</span>
                    <Gamepad2 className="w-4 h-4 text-accent" />
                  </button>
                </div>
              </div>
            </div>

            {/* Features Spotlight Bento Grid */}
            <h2 className="text-xl font-bold text-dark mt-12 mb-4 flex items-center space-x-2">
              <Layers className="w-5 h-5 text-primary" />
              <span>Ի՞նչ կա այս հավելվածում</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div 
                onClick={() => setActiveTab("verbs")}
                className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-primary/50 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                  <BookMarked className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-dark text-lg mb-2">Բայեր & Տեսություն</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">
                  Յուրաքանչյուր բայի ամբողջական խոնարհում (yo, tú, él/ella, nosotros, vosotros, ellos)։ Մանրամասն բացատրություններ համակարգված անկանոն երևույթների մասին հայերենով։
                </p>
                <span className="text-xs font-bold text-primary flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
                  <span>Բացել բառարանը</span> <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>

              <div 
                onClick={() => setActiveTab("reading")}
                className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-secondary/50 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer group"
              >
                <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary mb-4 group-hover:scale-110 transition-transform">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-dark text-lg mb-2">Ինտերակտիվ Ընթերցանություն</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">
                  Բացահայտիր 5 հիմնական թեմաներ՝ Տուն, Հագուստ, Այգի, Ռեստորան և Ճանապարհորդություն։ Սեղմիր յուրաքանչյուր նախադասության վրա՝ ակնթարթային հայերեն թարգմանությունը տեսնելու համար։
                </p>
                <span className="text-xs font-bold text-secondary flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
                  <span>Կարդալ պատմությունները</span> <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>

              <div 
                onClick={() => setActiveTab("games")}
                className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-accent/50 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer group"
              >
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-4 group-hover:scale-110 transition-transform">
                  <Gamepad2 className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-dark text-lg mb-2">5 Մասնագիտացված Խաղեր</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">
                  Մարզիր քո ուղեղը և ամրապնդիր բայերի սիմետրիան՝ ճիշտ ձևերով, թարգմանական համընկնումներով, նախադասության բացերի լրացումով և արագության փորձություններով։
                </p>
                <span className="text-xs font-bold text-accent flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
                  <span>Մտնել խաղադաշտ</span> <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            {/* Quick Grammar Cheat Advice Card */}
            <div className="bg-[#fff8f8] border border-[#FF6B6B]/30 p-6 rounded-2xl text-[#2D3436] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-bold text-base flex items-center space-x-2 text-primary">
                  <Info className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>Ինչո՞ւ են իսպաներեն բայերն անկանոն։</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Իսպաներենում շատ բայեր ունեն արմատական հնչյունական փոփոխություններ (ինչպիսիք են e ➔ ie, o ➔ ue, կամ առաջին դեմքում -go, -zco վերջավորությունները)։ Այս հավելվածը հստակ դասակարգում է խմբերը, որպեսզի սովորես դրանք ավելի արագ ու հեշտ։
                </p>
              </div>
              <button 
                onClick={() => {
                  setSelectedVerbType("e-ie");
                  setActiveTab("verbs");
                }}
                className="bg-primary hover:bg-primary-dark text-white font-bold px-4 py-2 rounded-xl text-xs whitespace-nowrap shadow hover:shadow-primary/20 transition-all cursor-pointer"
              >
                Դիտել E ➔ IE բայերը
              </button>
            </div>
          </div>
        )}

        {/* TAB 1: 71 VERBS AND THEORY LEXICON */}
        {activeTab === "verbs" && (
          <div className="space-y-6 animate-fade-in">
            {/* Filter and search box */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="relative w-full md:w-96">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Փնտրել բայը (Իսպաներեն կամ հայերեն)..."
                    value={searchQuery === " " ? "" : searchQuery}
                    onChange={(e) => {
                       const v = e.target.value;
                       setSearchQuery(v === "" ? " " : v);
                    }}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-primary focus:outline-none bg-slate-50 focus:bg-white text-slate-800 text-sm transition-all"
                  />
                  {searchQuery.trim().length > 0 && searchQuery !== " " && (
                    <button 
                      onClick={() => setSearchQuery(" ")}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 bg-slate-100 hover:bg-slate-200 px-1.5 py-0.5 rounded cursor-pointer"
                    >
                      Մաքրել
                    </button>
                  )}
                </div>

                <div className="flex items-center space-x-2 w-full md:w-auto overflow-x-auto scrollbar-none py-1">
                  <SlidersHorizontal className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <div className="flex space-x-1.5">
                    {verbTypes.map((t) => (
                      <button
                        key={t.value}
                        onClick={() => setSelectedVerbType(t.value)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer ${
                          selectedVerbType === t.value
                            ? "bg-primary text-white shadow-sm"
                            : "bg-slate-100 hover:bg-slate-200 text-slate-600"
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="text-xs text-slate-400 flex items-center justify-between">
                <span>Գտնվել է {filteredVerbs.length} բայ</span>
                <span className="hidden sm:inline">💡 Սեղմիր կանաչ կոճակի վրա բայը սովորած նշելու համար</span>
              </div>
            </div>

            {/* Split layout: Selector List (Left) and Detailed Conjugation Panel (Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left column: List of Verbs */}
              <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden flex flex-col max-h-[600px]">
                <div className="bg-[#F9FAFB] border-b border-slate-200 px-4 py-3 font-semibold text-xs uppercase tracking-wider text-slate-500">
                  Բայերի Ցանկ
                </div>
                <div className="divide-y divide-slate-100 overflow-y-auto flex-1">
                  {filteredVerbs.length === 0 ? (
                    <div className="p-8 text-center text-slate-400">
                      <HelpCircle className="w-12 h-12 mx-auto text-slate-300 mb-2" />
                      <span>Ոչ մի բայ չի գտնվել</span>
                    </div>
                  ) : (
                    filteredVerbs.map((verb) => {
                      const isSelected = selectedVerb?.id === verb.id;
                      const isLearned = learnedVerbs.includes(verb.id);
                      return (
                        <div
                          key={verb.id}
                          onClick={() => setSelectedVerb(verb)}
                          className={`p-3.5 flex items-center justify-between cursor-pointer transition-all hover:bg-red-50/20 ${
                            isSelected ? "bg-red-50/50 border-l-4 border-primary pl-2.5" : ""
                          }`}
                        >
                          <div className="space-y-0.5">
                            <div className="flex items-center space-x-2">
                              <span className="font-extrabold text-slate-900 text-base">{verb.infinitive}</span>
                              <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded-md ${
                                verb.type === "regular" 
                                  ? "bg-slate-100 text-slate-600" 
                                  : "bg-[#fff1f1] text-[#FF6B6B] border border-[#FF6B6B]/15"
                              }`}>
                                {verb.type === "regular" ? "regular" : "irr"}
                              </span>
                            </div>
                            <div className="text-xs text-slate-500 max-w-[200px] truncate">{verb.translation}</div>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <span className="text-[10px] text-slate-400 font-mono hidden sm:inline">
                              {verb.conjugations.yo}
                            </span>
                            <button
                              onClick={(e) => toggleLearnedVerb(verb.id, e)}
                              className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                                isLearned
                                  ? "bg-accent/15 border-accent text-[#56B864] hover:bg-accent/25"
                                  : "border-slate-200 text-slate-300 hover:text-slate-500 hover:bg-slate-50"
                              }`}
                              title={isLearned ? "Հեռացնել սովորածներից" : "Նշել որպես սովորած (+10 XP)"}
                            >
                              <Check className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Right column: Conjugation Table Detailed View */}
              <div className="lg:col-span-7 space-y-6">
                {selectedVerb ? (
                  <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden animate-fade-in">
                    {/* Header Banner */}
                    <div className="bg-gradient-to-br from-dark to-[#424B4D] p-6 text-white relative">
                      <div className="flex justify-between items-start">
                        <div className="space-y-1">
                          <span className="text-xs uppercase tracking-widest font-mono text-warning font-bold">{selectedVerb.typeName}</span>
                          <h2 className="text-3xl font-extrabold tracking-tight">{selectedVerb.infinitive}</h2>
                          <p className="text-[#F9FAFB]/90 text-sm font-medium">{selectedVerb.translation}</p>
                        </div>
                        <button
                          onClick={(e) => toggleLearnedVerb(selectedVerb.id, e)}
                          className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                            learnedVerbs.includes(selectedVerb.id)
                              ? "bg-accent border-accent text-white shadow-md shadow-accent/10"
                              : "bg-white/10 border-white/10 hover:bg-white/20 text-white"
                          }`}
                        >
                          <Check className="w-4.5 h-4.5" />
                          <span>{learnedVerbs.includes(selectedVerb.id) ? "Սովորած է" : "Նշել սովորած"}</span>
                        </button>
                      </div>

                      {/* Pattern explanation strip */}
                      {selectedVerb.type !== "regular" && (
                        <div className="mt-4 bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-3 text-xs leading-relaxed text-[#F9FAFB]">
                          <strong>Անկանոնության կանոն (arm):</strong> {selectedVerb.explanation}
                        </div>
                      )}
                    </div>

                    {/* Conjugation Grid (All 6 requested tenses selectable) */}
                    <div className="p-6 space-y-6">
                      {/* Tense Selector Navigation Pills */}
                      <div className="space-y-3">
                        <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#2D3436]/40 block">ԺԱՄԱՆԱԿՆԵՐԻ ԸՆՏՐՈՒԹՅՈՒՆ / SELECCIÓN DE TIEMPO:</span>
                        <div className="flex flex-wrap gap-2 pb-1">
                          {TENSES_LIST.map((t) => (
                            <button
                              key={t.key}
                              onClick={() => setSelectedTense(t.key)}
                              className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex flex-col items-start ${
                                selectedTense === t.key
                                  ? "bg-primary text-white shadow-md shadow-primary/10 border border-primary scale-[1.02]"
                                  : "bg-slate-50 hover:bg-slate-100 text-[#2D3436] hover:text-dark border border-slate-200/65"
                              }`}
                            >
                              <span className="font-semibold">{t.nameSpanish}</span>
                              <span className={`text-[10px] font-normal leading-tight opacity-75 ${selectedTense === t.key ? "text-white/90" : "text-slate-400"}`}>
                                {t.nameArmenian}
                              </span>
                            </button>
                          ))}
                        </div>
                        {/* Selected Tense description panel */}
                        {(() => {
                          const activeT = TENSES_LIST.find(t => t.key === selectedTense);
                          return activeT ? (
                            <div className="bg-slate-50/70 border border-slate-200/50 p-3 rounded-2xl text-xs text-slate-600 leading-normal">
                              <strong>{activeT.nameSpanish} ({activeT.nameArmenian}):</strong> {activeT.description}
                            </div>
                          ) : null;
                        })()}
                      </div>

                      {/* Conjugation Grid (6 pronouns) */}
                      {(() => {
                        const conjugatedTenses = conjugateAllTenses(selectedVerb.infinitive, selectedVerb.conjugations);
                        const currentConjugation = conjugatedTenses[selectedTense];
                        return (
                          <div className="space-y-4">
                            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#2D3436]/50">
                              ✓ Բայի խոնարհումը ({selectedVerb.infinitive}) — {TENSES_LIST.find(t => t.key === selectedTense)?.nameSpanish}
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {[
                                { pronoun: "yo", pronounArm: "ես", key: "yo" as keyof VerbConjugations, bg: "bg-primary/5 border-primary/20", text: "text-primary" },
                                { pronoun: "tú", pronounArm: "դու", key: "tú" as keyof VerbConjugations, bg: "bg-[#F9FAFB] border-slate-200/60", text: "text-dark" },
                                { pronoun: "él / ella / usted", pronounArm: "նա / Դուք", key: "él/ella/usted" as keyof VerbConjugations, bg: "bg-[#F9FAFB] border-slate-200/60", text: "text-dark" },
                                { pronoun: "nosotros / nosotras", pronounArm: "մենք", key: "nosotros" as keyof VerbConjugations, bg: "bg-[#F9FAFB] border-slate-200/60", text: "text-dark" },
                                { pronoun: "vosotros / vosotras", pronounArm: "դուք (իսպ.)", key: "vosotros" as keyof VerbConjugations, bg: "bg-[#F9FAFB] border-slate-200/60", text: "text-dark" },
                                { pronoun: "ellos / ellas / ustedes", pronounArm: "նրանք / Դուք (հոգ.)", key: "ellos/ellas/ustedes" as keyof VerbConjugations, bg: "bg-[#F9FAFB] border-slate-200/60", text: "text-dark" },
                              ].map((pInfo) => {
                                const form = currentConjugation ? currentConjugation[pInfo.key] : "";
                                return (
                                  <div key={pInfo.pronoun} className={`p-3.5 rounded-2xl border ${pInfo.bg} flex justify-between items-center`}>
                                    <div>
                                      <span className="font-mono font-bold text-slate-400 text-xs text-[11px] block uppercase tracking-wider">
                                        {pInfo.pronoun} <span className="text-slate-400 font-normal">({pInfo.pronounArm})</span>
                                      </span>
                                      <span className={`font-mono text-lg font-bold ${pInfo.text} select-all cursor-pointer`}>
                                        {form}
                                      </span>
                                    </div>
                                    <span className={`w-1.5 h-1.5 rounded-full ${pInfo.text === "text-primary" ? "bg-primary" : "bg-secondary"}`}></span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })()}

                      {/* Custom context sentence */}
                      {selectedVerb.hintSentence && (
                        <div className="border-t border-slate-100 pt-6 mt-4">
                          <div className="flex items-center space-x-2 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                            <BookOpen className="w-4 h-4 text-[#4D96FF]" />
                            <span>Կիրառության Օրինակ նախադասությունում</span>
                          </div>
                          <div className="bg-[#F9FAFB] p-4 rounded-2xl border-l-[5px] border-[#4D96FF] space-y-1">
                            <p className="font-sans font-bold text-[#2D3436] text-sm md:text-base leading-relaxed">
                              {selectedVerb.hintSentence.spanish}
                            </p>
                            <p className="text-xs sm:text-sm text-slate-500">
                              {selectedVerb.hintSentence.armenian}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center text-slate-400 h-full flex flex-col justify-center items-center">
                    <BookMarked className="w-16 h-16 text-slate-200 mb-3" />
                    <p className="font-bold">Ընտրեք որևէ բայ ցանկից</p>
                    <p className="text-xs text-slate-400 mt-1">Այն կբացի ամբողջական խոնարհումը և բացատրությունները</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: INTERACTIVE READING/STORIES COMPONENT */}
        {activeTab === "reading" && (
          <div className="space-y-6 animate-fade-in">
            {/* Short academic intro info banner */}
            <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="space-y-1">
                <h2 className="text-lg font-bold text-dark">Ինտերակտիվ Երկլեզու Ընթերցումներ</h2>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  Ընտրիր պատմություններից մեկը: Սեղմիր յուրաքանչյուր նախադասության վրա, որպեսզի անմիջապես տեսնես դրա հայերեն թարգմանությունը համապատասխան տեղում:
                </p>
              </div>
              <div className="flex items-center space-x-2 bg-secondary/10 text-secondary px-3.5 py-1.5 rounded-xl border border-secondary/15 text-xs font-bold">
                <Award className="w-4 h-4 text-secondary" />
                <span>Ավարտել թեման = +50 XP</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Navigation Sidebar of Themes */}
              <div className="space-y-3 lg:col-span-1">
                {READING_THEMES.map((theme) => {
                  const isSelected = selectedTheme.themeId === theme.themeId;
                  const isCompleted = readThemes.includes(theme.themeId);
                  return (
                    <div
                      key={theme.themeId}
                      onClick={() => {
                        setSelectedTheme(theme);
                        setExpandedSentenceId(null);
                      }}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                        isSelected
                          ? "bg-gradient-to-r from-dark to-[#424B4D] text-white shadow-md border-dark"
                          : "bg-white hover:bg-slate-50 border-slate-200 text-slate-800 shadow-sm"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <span className="text-2xl">{theme.emoji}</span>
                        {isCompleted && (
                          <span className="bg-[#effbf2] text-accent border border-accent/20 text-[9px] uppercase font-bold px-1.5 py-0.5 rounded-md">
                            Կարդացված
                          </span>
                        )}
                      </div>
                      <div className="mt-2">
                        <h3 className={`font-mono font-extrabold text-sm ${isSelected ? "text-warning" : "text-slate-900"}`}>
                          {theme.titleSpanish}
                        </h3>
                        <p className={`text-xs ${isSelected ? "text-slate-300" : "text-slate-500"} font-semibold`}>
                          {theme.titleArmenian}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Main reading canvas */}
              <div className="lg:col-span-3 space-y-6">
                <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden p-6 sm:p-8 space-y-6 relative">
                  {/* Watermark theme emoji */}
                  <span className="absolute top-4 right-6 text-6xl opacity-10 pointer-events-none select-none">
                    {selectedTheme.emoji}
                  </span>

                  <div className="space-y-1">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">Թեմա {selectedTheme.titleSpanish}</span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center space-x-2">
                      <span>{selectedTheme.emoji}</span>
                      <span>{selectedTheme.titleSpanish} — {selectedTheme.titleArmenian}</span>
                    </h2>
                    <p className="text-xs text-slate-500 leading-relaxed font-sans">{selectedTheme.description}</p>
                  </div>

                  {/* Sentences block */}
                  <div className="space-y-4 pt-4 border-t border-slate-100">
                    {selectedTheme.sentences.map((sentence, index) => {
                      const isExpanded = expandedSentenceId === sentence.id;
                      return (
                        <div
                          key={sentence.id}
                          onClick={() => setExpandedSentenceId(isExpanded ? null : sentence.id)}
                          className={`p-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
                            isExpanded
                              ? "bg-primary/5 border-primary/20 shadow-sm"
                              : "bg-slate-50/50 hover:bg-slate-50 border-slate-200/80 hover:border-slate-300"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="space-y-1.5 flex-1">
                              <span className="inline-flex items-center justify-center w-5 h-5 bg-primary/10 text-primary text-[10px] font-bold rounded-full mr-2.5">
                                {index + 1}
                              </span>
                              <span className="font-sans font-bold text-dark text-base md:text-lg leading-relaxed select-none">
                                {sentence.spanish}
                              </span>
                              
                              {/* Slidedown translation section */}
                              {isExpanded && (
                                <div className="pt-2.5 mt-2 border-t border-primary/15 text-sm md:text-base text-slate-700 leading-relaxed animate-fade-in font-sans">
                                  {sentence.armenian}
                                </div>
                              )}
                            </div>
                            <span className="text-xs text-primary bg-white px-2 py-0.5 rounded-lg border border-slate-100 shadow-sm mt-0.5 whitespace-nowrap self-start">
                              {isExpanded ? "Փակել" : "Թարգմանել"}
                            </span>
                          </div>

                          {/* Trigger tags if they feature our core verbs */}
                          {sentence.verbsUsed.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-1.5 items-center">
                              <span className="text-[10px] font-mono uppercase text-slate-400">Գործողություն՝ </span>
                              {sentence.verbsUsed.map((vId) => {
                                const vData = VERBS_DATA.find((vb) => vb.id === vId || vb.infinitive === vId);
                                return (
                                  <span
                                    key={vId}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      if (vData) {
                                        setSelectedVerb(vData);
                                        setActiveTab("verbs");
                                      }
                                    }}
                                    className="bg-white hover:bg-red-50 text-slate-800 px-2 py-0.5 rounded-md border border-slate-200 text-[10px] font-medium transition-colors cursor-pointer"
                                    title="Տեսնել բայի խոնարհումը"
                                  >
                                    ❖ {vData ? vData.infinitive : vId}
                                  </span>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Actions Area */}
                  <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row gap-4 justify-between items-center bg-slate-50/50 p-4 rounded-2xl">
                    <div className="text-xs text-slate-500 text-center sm:text-left">
                      💡 Սեղմիր յուրաքանչյուր նախադասության վրա հայերեն տարբերակը տեսնելու համար։
                    </div>
                    <button
                      onClick={() => markThemeRead(selectedTheme.themeId)}
                      disabled={readThemes.includes(selectedTheme.themeId)}
                      className={`w-full sm:w-auto font-bold px-5 py-2.5 rounded-xl shadow text-sm transition-all flex items-center justify-center space-x-2 cursor-pointer ${
                        readThemes.includes(selectedTheme.themeId)
                          ? "bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed"
                          : "bg-[#56B864] hover:bg-[#489b53] text-white transform hover:-translate-y-0.5"
                      }`}
                    >
                      <Check className="w-4 h-4 font-bold" />
                      <span>{readThemes.includes(selectedTheme.themeId) ? "Կարդացված է" : "Նշել որպես ընթերցված"}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: GAME CENTER PORTAL (5 GAMES) */}
        {activeTab === "games" && (
          <div className="space-y-6 animate-fade-in">
            {/* Top Game selector navigation rail */}
            <div className="bg-dark text-white p-4 rounded-3xl border border-white/5 shadow-md">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="text-xl font-extrabold flex items-center space-x-2 text-white">
                    <Gamepad2 className="w-5.5 h-5.5 text-warning" />
                    <span>Իսպաներենի խաղային կենտրոն (5 Խաղ)</span>
                  </h2>
                  <p className="text-xs text-slate-400">Կատարելագործիր քո իմացությունը և վաստակիր ավելի շատ XP</p>
                </div>
                <div className="bg-slate-800 px-3 py-1.5 rounded-2xl flex items-center space-x-1 border border-slate-700">
                  <Trophy className="w-4 h-4 text-warning" />
                  <span className="text-xs font-mono font-bold text-amber-200">Մակարդակ՝ {currentLevel.title}</span>
                </div>
              </div>

              {/* Subtabs for individual games */}
              <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-800 pt-3">
                {[
                  { id: 1, name: "Խաղ 1: Խոնարհիչ", desc: "Спряжение" },
                  { id: 2, name: "Խաղ 2: Համընկնում", desc: "Пары" },
                  { id: 3, name: "Խաղ 3: Լրացնել բացը", desc: "Пропуски" },
                  { id: 4, name: "Խաղ 4: Ճիշտ-Սխալ", desc: "Быстрый тест" },
                  { id: 5, name: "Խաղ 5: Անկանոնություն", desc: "Вид отклонения" },
                ].map((gm) => (
                  <button
                    key={gm.id}
                    onClick={() => setCurrentGameId(gm.id)}
                    className={`flex-1 min-w-[130px] px-3.5 py-2.5 rounded-xl text-xs font-bold text-center transition-all cursor-pointer ${
                      currentGameId === gm.id
                        ? "bg-primary text-white shadow-md transform -translate-y-0.5"
                        : "bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-white"
                    }`}
                  >
                    <div>{gm.name}</div>
                    <div className="text-[9px] text-slate-400 font-normal leading-tight">{gm.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Play Area Container */}
            <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden p-6 sm:p-8 min-h-[420px] flex flex-col justify-between">
              
              {/* GAME 1: CONJUGATION CHOICE */}
              {currentGameId === 1 && <ConjugationBuilderGame updateXP={(xp) => setTotalXP(p => p + xp)} />}

              {/* GAME 2: VERB MATCHER PAIRS */}
              {currentGameId === 2 && <VerbMatcherGame updateXP={(xp) => setTotalXP(p => p + xp)} />}

              {/* GAME 3: SENTENCE FILL GAP */}
              {currentGameId === 3 && <SentenceFillInGame updateXP={(xp) => setTotalXP(p => p + xp)} />}

              {/* GAME 4: SPEED FAST TRUE / FALSE */}
              {currentGameId === 4 && <SpeedFlashcardGame updateXP={(xp) => setTotalXP(p => p + xp)} />}

              {/* GAME 5: IRREGULARITY CLASSIFICATION */}
              {currentGameId === 5 && <CategoryClassifierGame updateXP={(xp) => setTotalXP(p => p + xp)} />}

            </div>
          </div>
        )}

        {/* TAB 4: MY LEARNING PROGRESS OVERVIEW */}
        {activeTab === "progress" && (
          <div className="space-y-8 animate-fade-in">
            {/* Quick stats grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm space-y-4">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xs text-slate-400 uppercase tracking-widest font-mono">Ընդհանուր միավորներ</h3>
                  <p className="text-3xl font-extrabold text-slate-900">{totalXP} XP</p>
                </div>
              </div>

              <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm space-y-4">
                <div className="w-12 h-12 bg-secondary/10 text-secondary rounded-2xl flex items-center justify-center">
                  <BookMarked className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xs text-slate-400 uppercase tracking-widest font-mono">Իմացած բայեր</h3>
                  <p className="text-3xl font-extrabold text-slate-900">{learnedVerbs.length} / 71</p>
                </div>
              </div>

              <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm space-y-4">
                <div className="w-12 h-12 bg-accent/10 text-accent rounded-2xl flex items-center justify-center">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xs text-slate-400 uppercase tracking-widest font-mono">Կարդացված թեմաներ</h3>
                  <p className="text-3xl font-extrabold text-slate-900">{readThemes.length} / 5</p>
                </div>
              </div>

              <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm space-y-4">
                <div className="w-12 h-12 bg-warning/10 text-warning rounded-2xl flex items-center justify-center">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xs text-slate-400 uppercase tracking-widest font-mono">Գործող մակարդակը</h3>
                  <p className="text-sm font-bold text-warning">{currentLevel.title}</p>
                </div>
              </div>
            </div>

            {/* Accomplished and unlearned Verbs collections */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Learned verbs list */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
                <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-[#2D3436]/50">
                  ✓ Իմ Սովորած Բայերը ({learnedVerbs.length})
                </h3>
                {learnedVerbs.length === 0 ? (
                  <div className="p-8 text-center text-slate-400 border border-dashed border-slate-200 rounded-2xl">
                    <p className="font-semibold text-slate-500">Դուք դեռ չեք նշել ոչ մի բայ որպես սովորած</p>
                    <p className="text-xs mt-1">Բացեք բայերի էջը և սեղմեք սովորած նշանը</p>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2 max-h-[250px] overflow-y-auto">
                    {learnedVerbs.map((vId) => {
                      const verb = VERBS_DATA.find((v) => v.id === vId);
                      return (
                        <div
                          key={vId}
                          onClick={() => {
                            if (verb) {
                              setSelectedVerb(verb);
                              setActiveTab("verbs");
                            }
                          }}
                          className="bg-accent/10 border border-accent/20 hover:border-accent text-dark px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all flex items-center space-x-1"
                        >
                          <span>{verb ? verb.infinitive : vId}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Unlearned verbs list */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
                <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-[#2D3436]/50">
                  ⌛ Բայեր, որ պետք է սովորել ({71 - learnedVerbs.length})
                </h3>
                {71 - learnedVerbs.length === 0 ? (
                  <div className="p-8 text-center text-accent border border-dashed border-accent/20 rounded-2xl bg-accent/5">
                    <p className="font-semibold">Շնորհավորո՛ւմ ենք:</p>
                    <p className="text-xs mt-1">Դուք արդեն սովորել եք բոլոր 71 բայերը։</p>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2 max-h-[250px] overflow-y-auto">
                    {VERBS_DATA.filter((v) => !learnedVerbs.includes(v.id)).map((verb) => (
                      <div
                        key={verb.id}
                        onClick={() => {
                          setSelectedVerb(verb);
                          setActiveTab("verbs");
                        }}
                        className="bg-slate-50 hover:bg-[#fff8f8] border border-slate-200 hover:border-primary/20 text-slate-700 px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-all"
                      >
                        {verb.infinitive}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Achievement Milestones */}
            <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm space-y-4">
              <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-slate-400">Իմ Նվաճումները (Logros)</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { title: "Առաջին Քայլ", detail: "Սովորել 1 բայ", check: learnedVerbs.length >= 1 },
                  { title: "Բայերի Սիրահար", detail: "Սովորել 15 բայ", check: learnedVerbs.length >= 15 },
                  { title: "Մեծ Գիտնական", detail: "Սովորել բոլոր 71 բայերը", check: learnedVerbs.length >= 71 },
                  { title: "Գրականագետ", detail: "Ընթերցել 2 թեմա", check: readThemes.length >= 2 },
                  { title: "Անվախ Խաղացող", detail: "Հավաքել 1500 XP", check: totalXP >= 1500 },
                  { title: "Գիտելիքի Լույս", detail: "Հավաքել 300 XP", check: totalXP >= 300 }
                ].map((ach, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-2xl border flex items-center space-x-3.5 ${
                      ach.check
                        ? "bg-primary/5 border-primary/20 text-dark"
                        : "bg-slate-50 border-slate-200/60 opacity-60 text-slate-400"
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      ach.check ? "bg-primary text-white" : "bg-slate-200 text-slate-400"
                    }`}>
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-xs">{ach.title}</div>
                      <div className="text-[10px] text-slate-400 font-normal">{ach.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Decorative footer */}
      <footer className="bg-dark border-t border-white/5 py-8 text-center text-slate-400 text-xs">
        <p>© 2026 EsVerbos - Իսպաներենի 71 բայերի ակադեմիական ուղեցույց (Armenio-Español)</p>
        <p className="mt-1">Կատարելագործված է սովորելու լավագույն մեթոդոլոգիայով</p>
      </footer>
    </div>
  );
}

// ==========================================
// GAME 1: CONJUGATION CHOICE SUB COMPONENT
// ==========================================
interface GameProps {
  updateXP: (xp: number) => void;
}

function ConjugationBuilderGame({ updateXP }: GameProps) {
  const [question, setQuestion] = useState<any>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<string>("");
  const [rightCount, setRightCount] = useState<number>(0);

  const generateQuestion = () => {
    // Pick random verb and random pronoun
    const randomVerb = VERBS_DATA[Math.floor(Math.random() * VERBS_DATA.length)];
    const pronounsList = [
      { key: "yo", display: "Yo (Ես)" },
      { key: "tú", display: "Tú (Դու)" },
      { key: "él/ella/usted", display: "Él/Ella/Usted (Նա/Դուք)" },
      { key: "nosotros", display: "Nosotros (Մենք)" },
      { key: "vosotros", display: "Vosotros (Դուք)" },
      { key: "ellos/ellas/ustedes", display: "Ellos/Ellas/Ustedes (Նրանք/Դուք)" }
    ];
    const randomPronoun = pronounsList[Math.floor(Math.random() * pronounsList.length)];
    
    const correctAnswer = randomVerb.conjugations[randomPronoun.key as keyof VerbConjugations];

    // Generate 3 distractors
    const distractorsSet = new Set<string>();
    distractorsSet.add(correctAnswer);

    // Pick random other forms from same verb or other verbs to look plausible
    while (distractorsSet.size < 4) {
      const vCandidate = VERBS_DATA[Math.floor(Math.random() * VERBS_DATA.length)];
      const pCandidate = pronounsList[Math.floor(Math.random() * pronounsList.length)].key;
      const form = vCandidate.conjugations[pCandidate as keyof VerbConjugations];
      if (form) distractorsSet.add(form);
    }

    const options = Array.from(distractorsSet).sort(() => Math.random() - 0.5);

    setQuestion({
      verb: randomVerb,
      pronoun: randomPronoun,
      correct: correctAnswer,
      options
    });
    setSelectedAnswer(null);
    setIsAnswered(false);
  };

  useEffect(() => {
    generateQuestion();
  }, []);

  const handleAnswerSelect = (option: string) => {
    if (isAnswered) return;
    setSelectedAnswer(option);
    setIsAnswered(true);

    if (option === question.correct) {
      setFeedback("Ճի՛շտ է: Հիանալի պատասխան:");
      setRightCount(r => r + 1);
      updateXP(25); // +25 XP for correct
    } else {
      setFeedback(`Սխալ է: Ճիշտ ձևն էր "${question.correct}":`);
    }
  };

  if (!question) return <div className="text-center p-8">Բեռնում...</div>;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center bg-amber-50 p-3 rounded-2xl border border-amber-100">
        <span className="text-xs font-bold text-slate-600">Խաղ 1: Ճիշտ խոնարհում (Выбери спряжение)</span>
        <span className="text-xs font-bold font-mono text-amber-600">Հասցրել ես՝ {rightCount} ճիշտ</span>
      </div>

      <div className="py-6 text-center space-y-4">
        <div className="text-xs uppercase tracking-widest font-mono text-slate-400">Ընտրեք ճիշտ խոնարհված տարբերակը</div>
        <div className="space-y-1">
          <span className="text-xs bg-slate-100 text-slate-500 font-mono px-3 py-1 rounded-full uppercase tracking-wider">{question.pronoun.display}</span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
            « {question.verb.infinitive} »
          </h2>
          <p className="text-xs text-slate-400 font-semibold italic">({question.verb.translation})</p>
        </div>
      </div>

      {/* Multiple Choices Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {question.options.map((option: string) => {
          let optStyle = "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700";
          if (isAnswered) {
            if (option === question.correct) {
              optStyle = "bg-emerald-500 border-emerald-500 text-white shadow";
            } else if (option === selectedAnswer) {
              optStyle = "bg-red-500 border-red-500 text-white shadow";
            } else {
              optStyle = "bg-slate-50 opacity-50 border-slate-200 text-slate-500";
            }
          }

          return (
            <button
              key={option}
              disabled={isAnswered}
              onClick={() => handleAnswerSelect(option)}
              className={`p-4 rounded-2xl border font-mono font-bold text-base text-center transition-all duration-150 ${optStyle}`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {/* Explanations and continue button */}
      {isAnswered && (
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 animate-slide-up space-y-3">
          <div className="flex items-center space-x-2">
            {selectedAnswer === question.correct ? (
              <CheckCircle className="w-5 h-5 text-emerald-500" />
            ) : (
              <XCircle className="w-5 h-5 text-red-500" />
            )}
            <span className="font-bold text-sm text-slate-700">{feedback}</span>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            {question.verb.type !== "regular" 
             ? `Այս բայը պատկանում է «${question.verb.typeName}» խմբին։ ${question.verb.explanation}`
             : "Այս բայը կանոնավոր է, խոնարհվում է համապատասխան վերջավորություններով։"}
          </p>
          <button
            onClick={generateQuestion}
            className="w-full bg-slate-900 border border-slate-800 text-white font-bold p-3 rounded-xl hover:bg-slate-800 transition-all text-xs flex items-center justify-center space-x-1"
          >
            <span>Հաջորդ հարցը</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

// ==========================================
// GAME 2: VERB MATCHER PAIRS SUB COMPONENT
// ==========================================
function VerbMatcherGame({ updateXP }: GameProps) {
  interface MatchItem {
    id: string;
    text: string;
    type: "esp" | "arm";
    originalId: string;
  }

  const [items, setItems] = useState<MatchItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<MatchItem | null>(null);
  const [resolvedIds, setResolvedIds] = useState<string[]>([]);
  const [mismatchedPair, setMismatchedPair] = useState<string[]>([]);
  const [round, setRound] = useState<number>(0);

  const initRound = () => {
    // Pick 5 random verbs
    const shuffled = [...VERBS_DATA].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, 5);

    // Create 5 Spanish and 5 Armenian items
    const espList: MatchItem[] = selected.map((v) => ({
      id: `esp-${v.id}`,
      text: v.infinitive,
      type: "esp",
      originalId: v.id
    }));

    const armList: MatchItem[] = selected.map((v) => ({
      id: `arm-${v.id}`,
      text: v.translation,
      type: "arm",
      originalId: v.id
    }));

    // Suffle lists together and render
    setItems([...espList, ...armList].sort(() => Math.random() - 0.5));
    setResolvedIds([]);
    setMismatchedPair([]);
    setSelectedItem(null);
  };

  useEffect(() => {
    initRound();
  }, [round]);

  const handleCardClick = (item: MatchItem) => {
    if (resolvedIds.includes(item.id)) return;
    if (mismatchedPair.length > 0) return; // Wait for timer mismatch to clear

    // If click same item, clear selection
    if (selectedItem?.id === item.id) {
      setSelectedItem(null);
      return;
    }

    if (!selectedItem) {
      setSelectedItem(item);
    } else {
      // Test if different types and correspond to same originalId
      if (selectedItem.type !== item.type) {
        if (selectedItem.originalId === item.originalId) {
          // Success match
          const newResolved = [...resolvedIds, selectedItem.id, item.id];
          setResolvedIds(newResolved);
          setSelectedItem(null);
          updateXP(30); // 30 XP per matching couple

          // If all matched, spawn next
          if (newResolved.length === 10) {
            setTimeout(() => {
              setRound(r => r + 1);
            }, 600);
          }
        } else {
          // Failure match, lock briefly and clear
          setMismatchedPair([selectedItem.id, item.id]);
          setTimeout(() => {
            setMismatchedPair([]);
            setSelectedItem(null);
          }, 800);
        }
      } else {
        // Change selection to the newly clicked card of same language
        setSelectedItem(item);
      }
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center bg-slate-50 p-3 rounded-2xl border border-slate-200">
        <span className="text-xs font-bold text-slate-600">Խաղ 2: Բայերի համապատասխանություն (Соедини пары)</span>
        <button 
          onClick={initRound}
          className="text-xs font-bold text-indigo-600 hover:text-indigo-800"
        >
          Խառնել նորից
        </button>
      </div>

      <p className="text-center text-xs text-slate-400 mt-2">
        💡 Ընտրիր իսպաներեն բայը և դրա հայերեն թարգմանությունը։
      </p>

      {/* Grid items */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 md:grid-cols-5 py-4">
        {items.map((item) => {
          const isResolved = resolvedIds.includes(item.id);
          const isSelected = selectedItem?.id === item.id;
          const isMismatched = mismatchedPair.includes(item.id);

          let cardStyle = "bg-white border-slate-200 text-slate-800 hover:border-indigo-400 shadow-sm";
          
          if (isResolved) {
            cardStyle = "bg-emerald-50 border-emerald-300 text-emerald-700 opacity-60 cursor-not-allowed scale-95 pointer-events-none";
          } else if (isMismatched) {
            cardStyle = "bg-red-500 border-red-500 text-white animate-shake";
          } else if (isSelected) {
            cardStyle = "bg-indigo-600 border-indigo-600 text-white shadow-md transform -translate-y-0.5";
          }

          return (
            <div
              key={item.id}
              onClick={() => handleCardClick(item)}
              className={`p-4 rounded-xl border text-xs sm:text-sm font-bold text-center flex items-center justify-center min-h-[70px] select-none cursor-pointer transition-all duration-200 ${cardStyle}`}
            >
              <div className="truncate-2-lines">{item.text}</div>
            </div>
          );
        })}
      </div>

      {resolvedIds.length === 10 && (
        <div className="bg-emerald-50 text-emerald-800 border border-emerald-200 p-4 rounded-2xl text-center space-y-2 animate-fade-in">
          <p className="font-bold">✓ Փայլո՛ւն հաղթանակ</p>
          <p className="text-xs">Բոլոր զույգերը ճիշտ են համընկել: Վաստակեցիր +150 XP:</p>
        </div>
      )}
    </div>
  );
}

// ==========================================
// GAME 3: SENTENCE FILL GAP SUB COMPONENT
// ==========================================
function SentenceFillInGame({ updateXP }: GameProps) {
  const [currentChallenge, setCurrentChallenge] = useState<any>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [roundCounter, setRoundCounter] = useState<number>(0);

  // Pool of pre-designed fill-in sentences
  const sentencePool = [
    {
      sentence: "Yo siempre _____ flores hermosas sobre la mesa.",
      infinitive: "poner",
      correct: "pongo",
      options: ["pongo", "pones", "ponemos", "ponen"],
      translation: "Ես միշտ գեղեցիկ ծաղիկներ եմ դնում սեղանի վրա։",
      explanation: "Poner բայն առաջին դեմքում (yo) անկանոն է՝ դառնալով pongo."
    },
    {
      sentence: "El tren _____ con un poco de retraso hoy.",
      infinitive: "venir",
      correct: "viene",
      options: ["vengo", "vienes", "viene", "venimos"],
      translation: "Գնացքն այսօր մի փոքր ուշացումով է գալիս։",
      explanation: "Venir բայը 3-րդ դեմքում (él/ella-tren) ենթարկվում է E ➔ IE փոփոխության (viene)։"
    },
    {
      sentence: "Los niños _____ galletas con leche por la tarde.",
      infinitive: "merendar",
      correct: "meriendan",
      options: ["merendamos", "meriendan", "meriendáis", "merienda"],
      translation: "Երեխաները կեսօրից հետո թխվածքաբլիթ ու կաթ են ուտում/խմում։",
      explanation: "Merendar բայը նրանք (ellos-niños) դեմքում ստանում է E ➔ IE կիսահնչյունային փոփոխություն՝ meriendan։"
    },
    {
      sentence: "Yo _____ hablar un poco de español ahora.",
      infinitive: "poder",
      correct: "puedo",
      options: ["puedo", "puedes", "podemos", "pueden"],
      translation: "Ես կարողանում եմ մի փոքր իսպաներեն խոսել հիմա։",
      explanation: "Poder բայը (yo) դեմքում արմատական O-ն փոխում է UE-ի՝ puedo։"
    },
    {
      sentence: "Nosotros _____ a casa en tren el próximo domingo.",
      infinitive: "volver",
      correct: "volvemos",
      options: ["vuelvo", "vuelves", "volvemos", "vuelven"],
      translation: "Մենք հաջորդ կիրակի գնացքով տուն ենք վերադառնալու։",
      explanation: "Վերադառնալ (volver) բայը nosotros դեմքում կանոնավոր է և չի ենթարկվում O ➔ UE փոփոխության (volvemos)։"
    },
    {
      sentence: "Mi abuela _____ un jardín muy verde.",
      infinitive: "tener",
      correct: "tiene",
      options: ["tengo", "tienes", "tiene", "tenemos"],
      translation: "Իմ տատիկը շատ կանաչ այգի ունի։",
      explanation: "Tener բայը 3-րդ դեմքում (él/ella) դառնում է tiene (E ➔ IE):"
    },
    {
      sentence: "Ayer yo _____ a una tienda nueva.",
      infinitive: "ir",
      correct: "fui", // past tense example if applicable or we can adapt to present
      options: ["voy", "vas", "va", "vamos"],
      translation: "Այսօր ես գնում եմ նոր խանութ ( adapting to present )",
      isAdapt: true
    }
  ];

  // Let's filter to use present tense purely for high reliability
  const cleanPool = [
    {
      sentence: "Yo siempre _____ flores hermosas sobre la mesa.",
      infinitive: "poner",
      correct: "pongo",
      options: ["pongo", "pones", "ponemos", "ponen"],
      translation: "Ես միշտ գեղեցիկ ծաղիկներ եմ դնում սեղանի վրա։",
      explanation: "Poner բայն առաջին դեմքում (yo) անկանոն է՝ դառնալով pongo."
    },
    {
      sentence: "El tren _____ con un poco de retraso hoy.",
      infinitive: "venir",
      correct: "viene",
      options: ["vengo", "vienes", "viene", "venimos"],
      translation: "Գնացքն այսօր մի փոքր ուշացումով է գալիս։",
      explanation: "Venir բայը 3-րդ դեմքում (el tren) ենթարկվում է E ➔ IE փոփոխության (viene)։"
    },
    {
      sentence: "Los niños _____ galletas con leche por la tarde.",
      infinitive: "merendar",
      correct: "meriendan",
      options: ["merendamos", "meriendan", "meriendas", "merienda"],
      translation: "Երեխաները կեսօրից հետո թխվածքաբլիթ ու կաթ են ուտում/խմում։",
      explanation: "Merendar բայը նրանք (ellos-niños) դեմքում ստանում է E ➔ IE կիսահնչյունային փոփոխություն՝ meriendan։"
    },
    {
      sentence: "Nosotros _____ al parque esta tarde.",
      infinitive: "ir",
      correct: "vamos",
      options: ["voy", "vas", "va", "vamos"],
      translation: "Մենք այսօր կեսօրից հետո գնում ենք այգի։",
      explanation: "Ir բայը 'nosotros' դեմքում խոնարհվում է որպես 'vamos'։"
    },
    {
      sentence: "Él siempre _____ la verdad.",
      infinitive: "decir",
      correct: "dice",
      options: ["digo", "dices", "dice", "decimos"],
      translation: "Նա միշտ ասում է ճշմարտությունը։",
      explanation: "Decir-ը 3-րդ դեմքում դառնում է dice (E ➔ I)։"
    }
  ];

  const generateChallenge = () => {
    const item = cleanPool[roundCounter % cleanPool.length];
    setCurrentChallenge(item);
    setIsAnswered(false);
    setSelectedAnswer(null);
  };

  useEffect(() => {
    generateChallenge();
  }, [roundCounter]);

  const handleSelect = (option: string) => {
    if (isAnswered) return;
    setSelectedAnswer(option);
    setIsAnswered(true);

    if (option === currentChallenge.correct) {
      updateXP(35); // Correct sentence fill answers get 35 XP
    }
  };

  if (!currentChallenge) return <div>Բեռնում...</div>;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center bg-indigo-50 p-3 rounded-2xl border border-indigo-100">
        <span className="text-xs font-bold text-indigo-700">Խաղ 3: Լրացնել բացերը (Вставь пропущенное слово)</span>
        <span className="text-xs font-bold text-indigo-600">Փուլ {roundCounter + 1}</span>
      </div>

      <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 text-center space-y-3">
        <p className="text-xs text-slate-400 font-mono">ԼՐԱՑՐՈՒ ՆԱԽԱԴԱՍՈՒԹՅՈՒՆԸ</p>
        
        {/* The sentence text */}
        <h3 className="text-lg sm:text-2xl font-bold font-sans text-slate-900 leading-relaxed">
          {currentChallenge.sentence.replace("_____", "______")}
        </h3>

        <div className="text-xs text-slate-500 italic">
          <strong>Թարգմանություներ (Arm)՝ </strong> «{currentChallenge.translation}»
        </div>
        <div className="text-xs text-slate-400">
          Անհրաժեշտ բայը՝ <strong>« {currentChallenge.infinitive} »</strong>
        </div>
      </div>

      {/* Answer buttons */}
      <div className="grid grid-cols-2 gap-3 pb-2">
        {currentChallenge.options.map((option: string) => {
          let style = "bg-white border-slate-200 hover:border-slate-300 text-slate-800";
          
          if (isAnswered) {
            if (option === currentChallenge.correct) {
              style = "bg-emerald-500 border-emerald-500 text-white shadow font-bold";
            } else if (option === selectedAnswer) {
              style = "bg-red-500 border-red-500 text-white shadow font-bold";
            } else {
              style = "bg-slate-50 text-slate-400 border-slate-200 opacity-60";
            }
          }

          return (
            <button
              key={option}
              disabled={isAnswered}
              onClick={() => handleSelect(option)}
              className={`p-3 rounded-2xl border font-mono text-sm sm:text-base text-center transition-all ${style}`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {/* Explanations block */}
      {isAnswered && (
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3 animate-slide-up">
          <div className="flex items-center space-x-2">
            {selectedAnswer === currentChallenge.correct ? (
              <span className="text-emerald-500 font-bold text-sm">✓ Ճիշտ պատասխան! (+35 XP)</span>
            ) : (
              <span className="text-red-500 font-bold text-sm">✗ Սխալ պատասխան։</span>
            )}
          </div>
          <p className="text-xs text-slate-600 line-normal">{currentChallenge.explanation}</p>
          <button
            onClick={() => setRoundCounter(r => r + 1)}
            className="w-full bg-slate-900 text-white font-bold py-2.5 rounded-xl text-xs hover:bg-slate-800 transition-colors flex items-center justify-center space-x-1"
          >
            <span>Հաջորդ նախադասությունը</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

// ==========================================
// GAME 4: SPEED FLASHCARD TRUE/FALSE GAME
// ==========================================
function SpeedFlashcardGame({ updateXP }: GameProps) {
  const [currentCard, setCurrentCard] = useState<any>(null);
  const [isDone, setIsDone] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [timer, setTimer] = useState<number>(10);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [answeredRight, setAnsweredRight] = useState<boolean>(false);

  const generateCard = () => {
    // Pick random verb
    const v = VERBS_DATA[Math.floor(Math.random() * VERBS_DATA.length)];
    const pronouns = ["yo", "tú", "él/ella/usted", "nosotros", "vosotros", "ellos/ellas/ustedes"];
    const pronoun = pronouns[Math.floor(Math.random() * pronouns.length)];
    
    const correctForm = v.conjugations[pronoun as keyof VerbConjugations];

    // Determine whether to show correct conjugation or fake one
    const showTrue = Math.random() < 0.55;
    let presentedConjugation = correctForm;

    if (!showTrue) {
      // Create plausible fake form by getting other form of same/other verb
      const otherPronoun = pronouns.find(p => p !== pronoun) || "yo";
      presentedConjugation = v.conjugations[otherPronoun as keyof VerbConjugations];
      // Fallback if they are identical (like regular nosotros/vosotros or something)
      if (presentedConjugation === correctForm) {
        presentedConjugation = correctForm + "n"; // cheap fake
      }
    }

    setCurrentCard({
      verb: v,
      pronoun,
      presented: presentedConjugation,
      isCorrect: showTrue,
      correctForm
    });
    setTimer(10);
    setShowExplanation(false);
  };

  useEffect(() => {
    generateCard();
  }, []);

  // Timer tick effect
  useEffect(() => {
    if (showExplanation) return;
    if (timer <= 0) {
      // Time out behaves as wrong answer
      setStreak(0);
      setShowExplanation(true);
      setAnsweredRight(false);
      return;
    }
    const interval = setInterval(() => {
      setTimer((t) => t - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timer, showExplanation]);

  const handleDecision = (userSelectedTrue: boolean) => {
    if (showExplanation) return;
    
    const isCorrectChoice = userSelectedTrue === currentCard.isCorrect;
    setShowExplanation(true);
    setAnsweredRight(isCorrectChoice);

    if (isCorrectChoice) {
      setScore(s => s + 1);
      setStreak(st => st + 1);
      const bonus = Math.min(streak * 5, 20); // Streak multiplier!
      updateXP(20 + bonus);
    } else {
      setStreak(0);
    }
  };

  if (!currentCard) return <div>Բեռնում...</div>;

  return (
    <div className="space-y-6 animate-fade-in relative">
      <div className="flex justify-between items-center bg-red-50 p-3 rounded-2xl border border-red-100">
        <span className="text-xs font-bold text-red-700 flex items-center space-x-1">
          <Clock className="w-4 h-4 text-red-500 animate-pulse" />
          <span>Խաղ 4: Արագ կողմնորոշում (Ճի՞շտ է)</span>
        </span>
        <div className="flex items-center space-x-3 text-xs font-mono font-bold text-red-700">
          <span>Счёт՝ {score}</span>
          <span>Սերիա՝ 🔥 {streak}</span>
        </div>
      </div>

      {/* The main Flashcard board */}
      <div className="bg-slate-900 rounded-3xl p-6 text-white text-center space-y-6 shadow-md border border-slate-800 relative py-8">
        
        {/* Progress timer bar */}
        {!showExplanation && (
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-slate-800 rounded-t-full overflow-hidden">
            <div 
              style={{ width: `${(timer / 10) * 100}%` }}
              className={`h-full transition-all duration-1000 ${
                timer < 4 ? "bg-red-500" : "bg-amber-400"
              }`}
            ></div>
          </div>
        )}

        <div className="space-y-1">
          <span className="text-xs bg-amber-500/10 text-amber-400 font-mono px-3 py-1 rounded-full uppercase tracking-wider">{currentCard.pronoun}</span>
          <h2 className="text-2xl font-mono text-slate-300 font-semibold">{currentCard.verb.infinitive}</h2>
        </div>

        {/* The active proposed form */}
        <div className="py-2.5">
          <div className="text-[10px] text-slate-500 uppercase tracking-widest font-mono mb-1">Առաջարկվող խոնարհված ձևը՝</div>
          <div className="text-3xl font-mono font-extrabold text-white bg-slate-800/80 p-4 rounded-2xl border border-slate-700">
            {currentCard.presented}
          </div>
        </div>

        {/* Decision controls */}
        {!showExplanation ? (
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => handleDecision(true)}
              className="bg-emerald-500 hover:bg-emerald-600 active:scale-95 font-bold p-4 rounded-2xl shadow transition-all text-xs uppercase tracking-wider text-slate-950 flex items-center justify-center space-x-1.5"
            >
              <Check className="w-5 h-5" /> <span>Ճիշտ է</span>
            </button>
            <button
              onClick={() => handleDecision(false)}
              className="bg-red-500 hover:bg-red-600 active:scale-95 font-bold p-4 rounded-2xl shadow transition-all text-xs uppercase tracking-wider text-white flex items-center justify-center space-x-1.5"
            >
              <XCircle className="w-5 h-5" /> <span>Սխալ է</span>
            </button>
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
            <div className={`text-sm font-bold ${answeredRight ? "text-emerald-400" : "text-red-400"}`}>
              {answeredRight ? "✓ ՃԻՇՏ Է՛: +20 XP" : "✗ ՍԽԱԼ: Ժամանակն սպառվել էր կամ սխալ ընտրություն։"}
            </div>
            
            <p className="text-xs text-slate-300 italic max-w-sm mx-auto leading-relaxed">
              «<strong>{currentCard.verb.infinitive}</strong>» բայի ճիշտ ձևը «<strong>{currentCard.pronoun}</strong>» դեմքով հանդիսանում է՝ «<strong>{currentCard.correctForm}</strong>»:
            </p>

            <button
              onClick={generateCard}
              className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold p-3 rounded-2xl text-xs transition-colors"
            >
              Խաղալ հաջորդը
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// GAME 5: CATEGORY / PATTERN CLASSIFIER
// ==========================================
function CategoryClassifierGame({ updateXP }: GameProps) {
  const [currentVerb, setCurrentVerb] = useState<Verb | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [selectedClass, setSelectedClass] = useState<string | null>(null);

  const categories = [
    { key: "regular", name: "Կանոնավոր (Regulares)" },
    { key: "e-ie", name: "Diptongo E➔IE" },
    { key: "o-ue", name: "Diptongo O➔UE" },
    { key: "e-i", name: "E➔I (Cambio vocal)" },
    { key: "go-yo", name: "Yo ➔ -go վերջավորություն" },
    { key: "zco-yo", name: "Yo ➔ -zco վերջավորություն" },
    { key: "total-irregular", name: "Լիարժեք Անկանոն (Muy Irregular)" }
  ];

  const generateVerb = () => {
    // Choose only non-totally regular or typical irregular patterns to teach rules
    // Filter out obscure types if needed, but the list covers it
    const list = VERBS_DATA.filter(v => v.type !== "other-irregular"); // simple classes
    const chosen = list[Math.floor(Math.random() * list.length)];
    setCurrentVerb(chosen);
    setIsAnswered(false);
    setSelectedClass(null);
  };

  useEffect(() => {
    generateVerb();
  }, []);

  const handleClassSelection = (key: string) => {
    if (isAnswered) return;
    setSelectedClass(key);
    setIsAnswered(true);

    if (key === currentVerb?.type) {
      updateXP(40); // Classification awards 40 XP!
    }
  };

  if (!currentVerb) return <div>Բեռնում...</div>;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center bg-purple-50 p-3 rounded-2xl border border-purple-100">
        <span className="text-xs font-bold text-purple-700">Խաղ 5: Անկանոնության տիպի որոշում (Тип отклонения)</span>
        <button 
          onClick={generateVerb}
          className="text-xs font-bold text-purple-600 hover:text-purple-800"
        >
          Բաց թողնել
        </button>
      </div>

      <div className="py-4 text-center space-y-2">
        <span className="text-[10px] bg-purple-100 text-purple-600 px-3 py-1 rounded-full uppercase font-mono tracking-widest">ԴԱՍԱԿԱՐԳԻՐ ԲԱՅԸ</span>
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          « {currentVerb.infinitive} »
        </h2>
        <p className="text-xs text-slate-500 italic">Իմաստը՝ {currentVerb.translation}</p>
        <p className="text-xs text-slate-400">Yo դեմքը՝ <strong>{currentVerb.conjugations.yo}</strong> | nosotros՝ {currentVerb.conjugations.nosotros}</p>
      </div>

      {/* Categories choices options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pb-2">
        {categories.map((cat) => {
          let style = "bg-white border-slate-200 hover:border-purple-300 text-slate-700";
          if (isAnswered) {
            if (cat.key === currentVerb.type) {
              style = "bg-emerald-500 border-emerald-500 text-white shadow font-bold";
            } else if (cat.key === selectedClass) {
              style = "bg-red-500 border-red-500 text-white shadow font-bold";
            } else {
              style = "bg-slate-50 border-slate-200 text-slate-400 opacity-60";
            }
          }

          return (
            <button
              key={cat.key}
              disabled={isAnswered}
              onClick={() => handleClassSelection(cat.key)}
              className={`p-3.5 rounded-2xl border text-xs sm:text-sm font-bold text-left transition-all ${style}`}
            >
              {cat.name}
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 animate-slide-up space-y-3">
          <div className="text-sm font-bold">
            {selectedClass === currentVerb.type ? (
              <span className="text-emerald-500 flex items-center space-x-1">
                <CheckCircle className="w-5 h-5 flex-shrink-0" />
                <span>Ճի՛շտ է: Հրաշալի վերլուծություն (+40 XP)։</span>
              </span>
            ) : (
              <span className="text-red-500 flex items-center space-x-1">
                <XCircle className="w-5 h-5 flex-shrink-0" />
                <span>Սխալ է: Ճիշտ տիպն էր՝ «{currentVerb.typeName}»:</span>
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            <strong>Բացատրություն (Arm)՝ </strong> {currentVerb.explanation}
          </p>
          <button
            onClick={generateVerb}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold p-3 rounded-xl text-xs flex items-center justify-center space-x-1"
          >
            <span>Հաջորդ բայը</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
