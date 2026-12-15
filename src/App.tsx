import { useEffect, useRef, useState } from "react";

const Icon = ({ children, size = 20 }: { children: React.ReactNode; size?: number }) => (
  <svg
    aria-hidden="true"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

const features = [
  {
    number: "01",
    title: "Р РёСЃРє вЂ” СЌС‚Рѕ РІС‹Р±РѕСЂ",
    text: "РљР°Р¶РґР°СЏ РІС‹Р»Р°Р·РєР° РЅР°С‡РёРЅР°РµС‚СЃСЏ СЃ СЂРµС€РµРЅРёСЏ: С‡С‚Рѕ РІР·СЏС‚СЊ СЃ СЃРѕР±РѕР№ Рё С‡РµРј С‚С‹ РіРѕС‚РѕРІ СЂРёСЃРєРЅСѓС‚СЊ СЂР°РґРё РґРѕР±С‹С‡Рё.",
    icon: (
      <Icon size={28}>
        <path d="M12 3 3.5 7.5v9L12 21l8.5-4.5v-9L12 3Z" />
        <path d="m3.8 7.7 8.2 4.4 8.2-4.4M12 12v9" />
      </Icon>
    ),
  },
  {
    number: "02",
    title: "РЎР»С‹С€Р°С‚СЊ СЂР°РЅСЊС€Рµ",
    text: "РЁР°РіРё Р·Р° СЃС‚РµРЅРѕР№, С‰РµР»С‡РѕРє Р·Р°С‚РІРѕСЂР°, РґР°Р»С‘РєР°СЏ РѕС‡РµСЂРµРґСЊ вЂ” РёРЅС„РѕСЂРјР°С†РёСЏ Р·РґРµСЃСЊ С†РµРЅРЅРµРµ РїР°С‚СЂРѕРЅРѕРІ.",
    icon: (
      <Icon size={28}>
        <path d="M4 14c2.5-4 5-6 8-6 4 0 7 3 8 7" />
        <path d="M8 16c1.4-2.7 3-4 5-4 2.2 0 3.7 1.5 4 4" />
        <circle cx="13" cy="17" r="1" fill="currentColor" stroke="none" />
      </Icon>
    ),
  },
  {
    number: "03",
    title: "Р’С‹Р№С‚Рё Р¶РёРІС‹Рј",
    text: "РџРѕР±РµРґР° вЂ” РЅРµ С‡РёСЃР»Рѕ СѓР±РёР№СЃС‚РІ. РќР°Р№РґРё С‚РѕС‡РєСѓ СЌРІР°РєСѓР°С†РёРё Рё РІС‹РЅРµСЃРё С‚Рѕ, Р·Р° С‡РµРј РїСЂРёС€С‘Р».",
    icon: (
      <Icon size={28}>
        <path d="M14 4h6v6M20 4l-8 8" />
        <path d="M11 6H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-6" />
      </Icon>
    ),
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [trailerOpen, setTrailerOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!trailerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setTrailerOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [trailerOpen]);

  const closeMenu = () => setMenuOpen(false);
  const openFullscreen = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.requestFullscreen) {
      void video.requestFullscreen();
      return;
    }

    (
      video as HTMLVideoElement & {
        webkitEnterFullscreen?: () => void;
      }
    ).webkitEnterFullscreen?.();
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#0b0d0c] text-[#e7e4d8]">
      <section
        id="top"
        className="hero relative min-h-[780px] border-b border-white/10"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(8, 10, 9, .95) 0%, rgba(8, 10, 9, .72) 42%, rgba(8, 10, 9, .18) 78%), linear-gradient(0deg, #0b0d0c 0%, transparent 32%), url(${import.meta.env.BASE_URL}assets/tarkov-city-v2.png)`,
        }}
      >
        <nav className="relative z-30 mx-auto flex h-24 max-w-[1440px] items-center justify-between px-5 md:px-10 lg:px-14">
          <a
            href="#top"
            className="brand-mark flex items-center gap-3"
            aria-label="Escape from Tarkov"
          >
            <span className="brand-symbol">E/T</span>
            <span className="hidden text-[11px] font-bold uppercase leading-[1.15] tracking-[0.18em] text-[#d4d0c2] sm:block">
              Escape from
              <br />
              Tarkov
            </span>
          </a>

          <div className="hidden items-center gap-9 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#b4b2a9] lg:flex">
            <a className="nav-link" href="#world">
              Рћ РјРёСЂРµ
            </a>
            <a className="nav-link" href="#principles">
              РџСЂР°РІРёР»Р° РІС‹Р¶РёРІР°РЅРёСЏ
            </a>
            <a className="nav-link" href="#factions">
              Р¤СЂР°РєС†РёРё
            </a>
          </div>

          <div className="hidden items-center gap-5 lg:flex">
            <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-[#8c8e85]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#9da66c] shadow-[0_0_8px_#9da66c]" />
              РЎРµСЂРІРµСЂР° Р°РєС‚РёРІРЅС‹
            </span>
            <a href="#raid" className="cut-button">
              Р’РѕР№С‚Рё РІ СЂРµР№Рґ
            </a>
          </div>

          <button
            className="grid h-11 w-11 place-items-center border border-white/15 text-[#ddd9cc] lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Р—Р°РєСЂС‹С‚СЊ РјРµРЅСЋ" : "РћС‚РєСЂС‹С‚СЊ РјРµРЅСЋ"}
            aria-expanded={menuOpen}
          >
            <Icon>
              {menuOpen ? (
                <>
                  <path d="m6 6 12 12M18 6 6 18" />
                </>
              ) : (
                <>
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </>
              )}
            </Icon>
          </button>
        </nav>

        {menuOpen && (
          <div className="absolute inset-x-0 top-24 z-40 border-y border-white/10 bg-[#0b0d0c]/95 p-6 backdrop-blur-xl lg:hidden">
            <div className="flex flex-col gap-5 text-sm font-semibold uppercase tracking-[0.16em]">
              <a href="#world" onClick={closeMenu}>
                Рћ РјРёСЂРµ
              </a>
              <a href="#principles" onClick={closeMenu}>
                РџСЂР°РІРёР»Р° РІС‹Р¶РёРІР°РЅРёСЏ
              </a>
              <a href="#factions" onClick={closeMenu}>
                Р¤СЂР°РєС†РёРё
              </a>
              <a href="#raid" onClick={closeMenu} className="text-[#c4a96a]">
                Р’РѕР№С‚Рё РІ СЂРµР№Рґ
              </a>
            </div>
          </div>
        )}

        <div className="relative z-20 mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 pb-24 pt-14 md:px-10 lg:grid-cols-[0.83fr_1.17fr] lg:items-end lg:gap-16 lg:px-14 lg:pb-28 lg:pt-24">
          <div className="max-w-[620px]">
            <p className="eyebrow mb-5">РќРѕСЂРІРёРЅСЃРєР°СЏ РѕР±Р»Р°СЃС‚СЊ В· 2028</p>
            <h1 className="tarkov-title">
              <span>Escape from</span>
              Tarkov
            </h1>
            <div className="mt-6 flex max-w-[500px] items-start gap-4 border-l border-[#a8a170]/50 pl-5">
              <p className="text-[15px] leading-7 text-[#bab9b1] md:text-base">
                Р“РѕСЂРѕРґ Р·Р°РїРµСЂС‚. РЎРІСЏР·Рё РЅРµС‚. Р—Р°РєРѕРЅ Р±РѕР»СЊС€Рµ РЅРµ РґРµР№СЃС‚РІСѓРµС‚. РўРІРѕР№ РµРґРёРЅСЃС‚РІРµРЅРЅС‹Р№ РїСЂРёРєР°Р· вЂ”
                РІС‹Р±СЂР°С‚СЊСЃСЏ.
              </p>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <button className="primary-button" onClick={() => setTrailerOpen(true)}>
                <span className="grid h-8 w-8 place-items-center rounded-full border border-current">
                  <svg
                    aria-hidden="true"
                    width="10"
                    height="12"
                    viewBox="0 0 10 12"
                    fill="currentColor"
                  >
                    <path d="M10 6 0 12V0l10 6Z" />
                  </svg>
                </span>
                РЈР·РЅР°С‚СЊ РѕР± РёРіСЂРµ
              </button>
              <span className="text-[10px] uppercase tracking-[0.17em] text-[#85877f]">
                РЎСЋР¶РµС‚РЅС‹Р№ С‚СЂРµР№Р»РµСЂ В· RU
              </span>
            </div>
          </div>

          <button
            className="trailer-shell trailer-preview group relative block w-full self-end text-left"
            onClick={() => setTrailerOpen(true)}
            aria-label="РЈР·РЅР°С‚СЊ РѕР± РёРіСЂРµ вЂ” РїРѕСЃРјРѕС‚СЂРµС‚СЊ СЃСЋР¶РµС‚РЅС‹Р№ С‚СЂРµР№Р»РµСЂ"
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#c7c3b5]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#a81f18]" />
                РЎСЋР¶РµС‚РЅР°СЏ Р»РёРЅРёСЏ
              </p>
              <p className="text-[9px] uppercase tracking-[0.15em] text-[#777a73]">03:40 / RU</p>
            </div>
            <div className="preview-art">
              <div className="preview-play">
                <svg
                  aria-hidden="true"
                  width="18"
                  height="22"
                  viewBox="0 0 10 12"
                  fill="currentColor"
                >
                  <path d="M10 6 0 12V0l10 6Z" />
                </svg>
              </div>
              <div className="absolute inset-x-0 bottom-0 z-10 p-6 md:p-8">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#a69e70]">
                  Escape from Tarkov 1.0
                </p>
                <p className="mt-2 font-['Oswald'] text-2xl font-semibold uppercase tracking-[0.02em] text-[#e2ded1] md:text-3xl">
                  РџРѕСЃРјРѕС‚СЂРµС‚СЊ С‚СЂРµР№Р»РµСЂ
                </p>
              </div>
            </div>
            <p className="mt-3 flex items-center gap-2 text-[9px] uppercase tracking-[0.16em] text-[#74766f]">
              <Icon size={13}>
                <path d="M8 5v14l11-7L8 5Z" />
              </Icon>
              РќР°Р¶РјРёС‚Рµ, С‡С‚РѕР±С‹ РЅР°С‡Р°С‚СЊ РїСЂРѕСЃРјРѕС‚СЂ
            </p>
          </button>
        </div>

        <a
          href="#world"
          className="absolute bottom-8 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-[#777a73] xl:flex"
        >
          РСЃСЃР»РµРґРѕРІР°С‚СЊ
          <span className="h-7 w-px bg-gradient-to-b from-[#85877b] to-transparent" />
        </a>
      </section>

      <section
        id="world"
        className="relative border-b border-white/10 bg-[#0d100f] px-5 py-24 md:px-10 lg:px-14 lg:py-32"
      >
        <div className="grid-lines absolute inset-0 opacity-30" />
        <div className="relative mx-auto grid max-w-[1320px] gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">Р—Р°РєСЂС‹С‚Р°СЏ С‚РµСЂСЂРёС‚РѕСЂРёСЏ</p>
            <h2 className="section-title mt-4">
              РЈ РіРѕСЂРѕРґР°
              <br />
              РЅРµС‚ РІС‹С…РѕРґР°
            </h2>
          </div>
          <div className="grid gap-10 md:grid-cols-2">
            <p className="text-lg leading-8 text-[#c4c2b9]">
              РџРѕСЃР»Рµ РїРѕР»РёС‚РёС‡РµСЃРєРѕРіРѕ СЃРєР°РЅРґР°Р»Р° РўР°СЂРєРѕРІ РѕРєР°Р·Р°Р»СЃСЏ РѕС‚СЂРµР·Р°РЅ РѕС‚ РІРЅРµС€РЅРµРіРѕ РјРёСЂР°. Р’РѕРµРЅРЅС‹Рµ РѕС†РµРїРёР»Рё
              РіСЂР°РЅРёС†С‹, Р° РІРЅСѓС‚СЂРё РЅР°С‡Р°Р»Р°СЃСЊ РІРѕР№РЅР° С‡Р°СЃС‚РЅС‹С… РєРѕРјРїР°РЅРёР№.
            </p>
            <div className="border-l border-white/10 pl-6 text-sm leading-7 text-[#858981]">
              <p>
                Р—РґРµСЃСЊ РЅРµС‚ РїСЂРёРІС‹С‡РЅС‹С… РїСЂР°РІРёР». РЎРѕР±РёСЂР°Р№ СЃРЅР°СЂСЏР¶РµРЅРёРµ, РёР·СѓС‡Р°Р№ РјР°СЂС€СЂСѓС‚С‹ Рё РїРѕРјРЅРё: Р»СЋР±Р°СЏ
                РѕС€РёР±РєР° РјРѕР¶РµС‚ СЃС‚РѕРёС‚СЊ РІСЃРµРіРѕ.
              </p>
              <div className="mt-7 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#b3a46d]">
                <span className="block h-px w-8 bg-current" />
                РўР°СЂРєРѕРІ РЅРµ РїСЂРѕС‰Р°РµС‚
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="principles" className="bg-[#0a0c0b] px-5 py-24 md:px-10 lg:px-14 lg:py-32">
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">РџРµСЂРµРґ РІС‹С…РѕРґРѕРј</p>
              <h2 className="section-title mt-4">РўСЂРё РїСЂР°РІРёР»Р° СЂРµР№РґР°</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-[#777b74]">
              РџРѕРґРіРѕС‚РѕРІРєР° Р·Р°РєР°РЅС‡РёРІР°РµС‚СЃСЏ РІ СѓР±РµР¶РёС‰Рµ. Р”Р°Р»СЊС€Рµ РѕСЃС‚Р°СЋС‚СЃСЏ С‚РѕР»СЊРєРѕ РёРЅСЃС‚РёРЅРєС‚ Рё С…РѕР»РѕРґРЅС‹Р№ СЂР°СЃС‡С‘С‚.
            </p>
          </div>
          <div className="grid border-l border-t border-white/10 md:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.number}
                className="feature-card group relative min-h-[300px] border-b border-r border-white/10 p-7 md:p-9"
              >
                <span className="absolute right-7 top-7 text-[10px] tracking-[0.18em] text-[#50534f]">
                  / {feature.number}
                </span>
                <div className="mb-16 text-[#9a946b] transition-transform duration-300 group-hover:-translate-y-1">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold uppercase tracking-[0.04em] text-[#d7d4c8]">
                  {feature.title}
                </h3>
                <p className="mt-4 max-w-xs text-sm leading-6 text-[#777b74]">{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="factions"
        className="faction-section relative border-y border-white/10 px-5 py-24 md:px-10 lg:px-14 lg:py-32"
      >
        <div className="relative z-10 mx-auto max-w-[1320px]">
          <p className="eyebrow">Р’С‹Р±РµСЂРё СЃС‚РѕСЂРѕРЅСѓ</p>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <article className="faction-card">
              <span className="faction-code">BEAR</span>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#9d976e]">Р РѕСЃСЃРёСЏ</p>
                <h3 className="mt-2 text-3xl font-bold uppercase tracking-tight">
                  Р‘РѕРµРІР°СЏ РіСЂСѓРїРїР° BEAR
                </h3>
                <p className="mt-4 max-w-md text-sm leading-6 text-[#92948d]">
                  РћРїС‹С‚РЅС‹Рµ Р±РѕР№С†С‹, РЅР°РЅСЏС‚С‹Рµ РґР»СЏ СЂР°СЃСЃР»РµРґРѕРІР°РЅРёСЏ РґРµСЏС‚РµР»СЊРЅРѕСЃС‚Рё РєРѕСЂРїРѕСЂР°С†РёРё TerraGroup.
                </p>
              </div>
            </article>
            <article className="faction-card">
              <span className="faction-code">USEC</span>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#9d976e]">
                  РњРµР¶РґСѓРЅР°СЂРѕРґРЅР°СЏ
                </p>
                <h3 className="mt-2 text-3xl font-bold uppercase tracking-tight">Р“СЂСѓРїРїР° USEC</h3>
                <p className="mt-4 max-w-md text-sm leading-6 text-[#92948d]">
                  Р§Р°СЃС‚РЅР°СЏ РІРѕРµРЅРЅР°СЏ РєРѕРјРїР°РЅРёСЏ, РїСЂРёРєСЂС‹РІР°СЋС‰Р°СЏ РёРЅС‚РµСЂРµСЃС‹ TerraGroup РІ Р·Р°РєСЂС‹С‚РѕР№ Р·РѕРЅРµ.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="raid" className="bg-[#0b0d0c] px-5 py-24 text-center md:px-10 lg:py-32">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow">РЎРІСЏР·СЊ СѓСЃС‚Р°РЅРѕРІР»РµРЅР°</p>
          <h2 className="section-title mt-5">Р“РѕС‚РѕРІ РІРѕР№С‚Рё РІ РўР°СЂРєРѕРІ?</h2>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#83877f]">
            РЎРѕР±РµСЂРё РѕС‚СЂСЏРґ, РїСЂРѕРІРµСЂСЊ РјР°РіР°Р·РёРЅ Рё Р·Р°РїРѕРјРЅРё С‚РѕС‡РєСѓ СЌРІР°РєСѓР°С†РёРё. Р’С‚РѕСЂРѕРіРѕ С€Р°РЅСЃР° РјРѕР¶РµС‚ РЅРµ Р±С‹С‚СЊ.
          </p>
          <a
            className="primary-button mx-auto mt-9 w-fit"
            href="https://www.escapefromtarkov.com/"
            target="_blank"
            rel="noreferrer"
          >
            РџРµСЂРµР№С‚Рё РЅР° РѕС„РёС†РёР°Р»СЊРЅС‹Р№ СЃР°Р№С‚
            <Icon size={17}>
              <path d="M5 12h14M14 7l5 5-5 5" />
            </Icon>
          </a>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#080a09] px-5 py-8 md:px-10 lg:px-14">
        <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-4 text-[9px] uppercase tracking-[0.15em] text-[#555953] sm:flex-row">
          <span>Р¤Р°РЅР°С‚СЃРєРёР№ РєРѕРЅС†РµРїС‚ В· РќРµРѕС„РёС†РёР°Р»СЊРЅС‹Р№ СЃР°Р№С‚</span>
          <span>Escape from Tarkov СЏРІР»СЏРµС‚СЃСЏ СЃРѕР±СЃС‚РІРµРЅРЅРѕСЃС‚СЊСЋ Battlestate Games</span>
        </div>
      </footer>

      {trailerOpen && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/90 p-3 backdrop-blur-md md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="РўСЂРµР№Р»РµСЂ Escape from Tarkov"
          onMouseDown={(event) => {
            if (event.currentTarget === event.target) setTrailerOpen(false);
          }}
        >
          <button
            className="absolute right-5 top-5 grid h-11 w-11 place-items-center border border-white/20 text-white transition-colors hover:bg-white hover:text-black md:right-8 md:top-8"
            onClick={() => setTrailerOpen(false)}
            aria-label="Р—Р°РєСЂС‹С‚СЊ С‚СЂРµР№Р»РµСЂ"
          >
            <Icon>
              <path d="m6 6 12 12M18 6 6 18" />
            </Icon>
          </button>
          <div className="w-full max-w-6xl">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#aaa89f]">
              Escape from Tarkov 1.0 В· РЎСЋР¶РµС‚РЅС‹Р№ С‚СЂРµР№Р»РµСЂ РЅР° СЂСѓСЃСЃРєРѕРј
            </p>
            <div className="aspect-video overflow-hidden border border-white/15 bg-black shadow-2xl">
              <video
                ref={videoRef}
                className="h-full w-full"
                src={`${import.meta.env.BASE_URL}assets/tarkov-story-trailer-ru.mp4`}
                controls
                autoPlay
                playsInline
              >
                Р’Р°С€ Р±СЂР°СѓР·РµСЂ РЅРµ РїРѕРґРґРµСЂР¶РёРІР°РµС‚ РІРѕСЃРїСЂРѕРёР·РІРµРґРµРЅРёРµ РІРёРґРµРѕ.
              </video>
            </div>
            <div className="mt-3 flex items-center justify-between gap-4">
              <p className="text-[9px] uppercase tracking-[0.15em] text-[#656862]">
                РќР°Р¶РјРёС‚Рµ Esc, С‡С‚РѕР±С‹ Р·Р°РєСЂС‹С‚СЊ
              </p>
              <button
                className="flex items-center gap-2 border border-white/20 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#d8d4c8] transition-colors hover:border-[#b6aa75] hover:bg-[#b6aa75] hover:text-[#111310]"
                onClick={openFullscreen}
              >
                <Icon size={15}>
                  <path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" />
                </Icon>
                РќР° РІРµСЃСЊ СЌРєСЂР°РЅ
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

