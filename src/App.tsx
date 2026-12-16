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
    title: "Риск — это выбор",
    text: "Каждая вылазка начинается с решения: что взять с собой и чем ты готов рискнуть ради добычи.",
    icon: (
      <Icon size={28}>
        <path d="M12 3 3.5 7.5v9L12 21l8.5-4.5v-9L12 3Z" />
        <path d="m3.8 7.7 8.2 4.4 8.2-4.4M12 12v9" />
      </Icon>
    ),
  },
  {
    number: "02",
    title: "Слышать раньше",
    text: "Шаги за стеной, щелчок затвора, далёкая очередь — информация здесь ценнее патронов.",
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
    title: "Выйти живым",
    text: "Победа — не число убийств. Найди точку эвакуации и вынеси то, за чем пришёл.",
    icon: (
      <Icon size={28}>
        <path d="M14 4h6v6M20 4l-8 8" />
        <path d="M11 6H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-6" />
      </Icon>
    ),
  },
];

const buyOptions = [
  {
    tag: "01 / OFFICIAL",
    title: "Купить на сайте",
    market: "Магазин Battlestate",
    text: "Официальный магазин разработчика. Все издания, ключ сразу в аккаунте и обновления без посредников.",
    href: "https://store.battlestategames.com/",
    action: "Перейти в магазин",
    icon: (
      <Icon size={28}>
        <path d="M4 8h16v12H4V8Z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
        <path d="M4 13h16" />
      </Icon>
    ),
  },
  {
    tag: "02 / STEAM",
    title: "Купить в Steam",
    market: "Steam Store",
    text: "Покупка через клиент Steam, игра сразу в библиотеке. Доступны базовая версия и расширения.",
    href: "https://store.steampowered.com/app/3932890/Escape_from_Tarkov/",
    action: "Открыть Steam",
    icon: (
      <Icon size={28}>
        <circle cx="12" cy="12" r="9" />
        <circle cx="9" cy="12.5" r="2.5" />
        <circle cx="15.5" cy="9" r="1.5" />
        <path d="m10.8 14.2 6.2 3.1" />
      </Icon>
    ),
  },
  {
    tag: "03 / PVE",
    title: "Только PVE Zone",
    market: "Отдельный режим",
    text: "Если не хочешь PvP, возьми PVE Zone. Вылазки против ИИ и спокойное изучение Таркова.",
    href: "https://store.steampowered.com/app/4091290/Escape_from_Tarkov_PVE_Zone/",
    action: "Смотреть PVE Zone",
    icon: (
      <Icon size={28}>
        <path d="M12 3 4.5 6.5v5c0 5 3 8.2 7.5 9.5 4.5-1.3 7.5-4.5 7.5-9.5v-5L12 3Z" />
        <path d="m9 12 2 2 4-4" />
      </Icon>
    ),
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [videoBuffering, setVideoBuffering] = useState(false);
  const [videoError, setVideoError] = useState(false);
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
  const openTrailer = () => {
    setVideoBuffering(false);
    setVideoError(false);
    setTrailerOpen(true);
  };
  const trailerSrc = `${import.meta.env.BASE_URL}assets/tarkov-story-trailer-ru-v2.mp4`;
  const trailerPoster = `${import.meta.env.BASE_URL}assets/tarkov-trailer-poster.jpg`;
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
              О мире
            </a>
            <a className="nav-link" href="#principles">
              Правила выживания
            </a>
            <a className="nav-link" href="#factions">
              Фракции
            </a>
            <a className="nav-link" href="#buy">
              Купить
            </a>
          </div>

          <div className="hidden items-center gap-5 lg:flex">
            <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-[#8c8e85]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#9da66c] shadow-[0_0_8px_#9da66c]" />
              Сервера активны
            </span>
            <a href="#buy" className="cut-button">
              Купить игру
            </a>
          </div>

          <button
            className="grid h-11 w-11 place-items-center border border-white/15 text-[#ddd9cc] lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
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
                О мире
              </a>
              <a href="#principles" onClick={closeMenu}>
                Правила выживания
              </a>
              <a href="#factions" onClick={closeMenu}>
                Фракции
              </a>
              <a href="#buy" onClick={closeMenu} className="text-[#c4a96a]">
                Купить игру
              </a>
            </div>
          </div>
        )}

        <div className="relative z-20 mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 pb-24 pt-14 md:px-10 lg:grid-cols-[0.83fr_1.17fr] lg:items-end lg:gap-16 lg:px-14 lg:pb-28 lg:pt-24">
          <div className="max-w-[620px]">
            <p className="eyebrow mb-5">Норвинская область · 2028</p>
            <h1 className="tarkov-title">
              <span>Escape from</span>
              Tarkov
            </h1>
            <div className="mt-6 flex max-w-[500px] items-start gap-4 border-l border-[#a8a170]/50 pl-5">
              <p className="text-[15px] leading-7 text-[#bab9b1] md:text-base">
                Город заперт. Связи нет. Закон больше не действует. Твой единственный приказ —
                выбраться.
              </p>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <button className="primary-button" onClick={openTrailer}>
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
                Узнать об игре
              </button>
              <a href="#buy" className="cut-button">
                Купить игру
              </a>
              <span className="text-[10px] uppercase tracking-[0.17em] text-[#85877f]">
                Сюжетный трейлер · RU
              </span>
            </div>
          </div>

          <button
            className="trailer-shell trailer-preview group relative block w-full self-end text-left"
            onClick={openTrailer}
            aria-label="Узнать об игре — посмотреть сюжетный трейлер"
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#c7c3b5]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#a81f18]" />
                Сюжетная линия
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
                  Посмотреть трейлер
                </p>
              </div>
            </div>
            <p className="mt-3 flex items-center gap-2 text-[9px] uppercase tracking-[0.16em] text-[#74766f]">
              <Icon size={13}>
                <path d="M8 5v14l11-7L8 5Z" />
              </Icon>
              Нажмите, чтобы начать просмотр
            </p>
          </button>
        </div>

        <a
          href="#world"
          className="absolute bottom-8 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-[#777a73] xl:flex"
        >
          Исследовать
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
            <p className="eyebrow">Закрытая территория</p>
            <h2 className="section-title mt-4">
              У города
              <br />
              нет выхода
            </h2>
          </div>
          <div className="grid gap-10 md:grid-cols-2">
            <p className="text-lg leading-8 text-[#c4c2b9]">
              После политического скандала Тарков оказался отрезан от внешнего мира. Военные оцепили
              границы, а внутри началась война частных компаний.
            </p>
            <div className="border-l border-white/10 pl-6 text-sm leading-7 text-[#858981]">
              <p>
                Здесь нет привычных правил. Собирай снаряжение, изучай маршруты и помни: любая
                ошибка может стоить всего.
              </p>
              <div className="mt-7 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#b3a46d]">
                <span className="block h-px w-8 bg-current" />
                Тарков не прощает
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="principles" className="bg-[#0a0c0b] px-5 py-24 md:px-10 lg:px-14 lg:py-32">
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Перед выходом</p>
              <h2 className="section-title mt-4">Три правила рейда</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-[#777b74]">
              Подготовка заканчивается в убежище. Дальше остаются только инстинкт и холодный расчёт.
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
          <p className="eyebrow">Выбери сторону</p>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <article className="faction-card">
              <span className="faction-code">BEAR</span>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#9d976e]">Россия</p>
                <h3 className="mt-2 text-3xl font-bold uppercase tracking-tight">
                  Боевая группа BEAR
                </h3>
                <p className="mt-4 max-w-md text-sm leading-6 text-[#92948d]">
                  Опытные бойцы, нанятые для расследования деятельности корпорации TerraGroup.
                </p>
              </div>
            </article>
            <article className="faction-card">
              <span className="faction-code">USEC</span>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#9d976e]">
                  Международная
                </p>
                <h3 className="mt-2 text-3xl font-bold uppercase tracking-tight">Группа USEC</h3>
                <p className="mt-4 max-w-md text-sm leading-6 text-[#92948d]">
                  Частная военная компания, прикрывающая интересы TerraGroup в закрытой зоне.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section
        id="buy"
        className="relative border-y border-white/10 bg-[#0d100f] px-5 py-24 md:px-10 lg:px-14 lg:py-32"
      >
        <div className="grid-lines absolute inset-0 opacity-20" />
        <div className="relative mx-auto max-w-[1320px]">
          <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Где купить</p>
              <h2 className="section-title mt-4">Выбери свой путь</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-[#777b74]">
              Три способа попасть в Тарков. Цены и состав изданий смотри прямо на странице магазина.
            </p>
          </div>

          <div className="grid border-l border-t border-white/10 md:grid-cols-3">
            {buyOptions.map((option) => (
              <article
                key={option.tag}
                className="buy-card group relative flex min-h-[340px] flex-col border-b border-r border-white/10 p-7 md:p-9"
              >
                <div className="mb-10 flex items-start justify-between">
                  <span className="text-[#9a946b] transition-transform duration-300 group-hover:-translate-y-1">
                    {option.icon}
                  </span>
                  <span className="text-[10px] tracking-[0.18em] text-[#50534f]">{option.tag}</span>
                </div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9d976e]">
                  {option.market}
                </p>
                <h3 className="mt-2 text-2xl font-semibold uppercase tracking-[0.03em] text-[#d7d4c8]">
                  {option.title}
                </h3>
                <p className="mt-4 max-w-xs text-sm leading-6 text-[#777b74]">{option.text}</p>
                <a
                  href={option.href}
                  target="_blank"
                  rel="noreferrer"
                  className="buy-action mt-auto flex items-center gap-2 pt-8 text-[10px] font-bold uppercase tracking-[0.16em] text-[#b6aa75]"
                >
                  {option.action}
                  <Icon size={15}>
                    <path d="M5 12h14M14 7l5 5-5 5" />
                  </Icon>
                </a>
              </article>
            ))}
          </div>

          <p className="mt-6 text-[9px] uppercase tracking-[0.16em] text-[#555953]">
            Сайт неофициальный. Покупка оформляется на стороннем сервисе.
          </p>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#080a09] px-5 py-8 md:px-10 lg:px-14">
        <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-4 text-[9px] uppercase tracking-[0.15em] text-[#555953] sm:flex-row">
          <span>Фанатский концепт · Неофициальный сайт</span>
          <span>Escape from Tarkov является собственностью Battlestate Games</span>
        </div>
      </footer>

      {trailerOpen && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/90 p-3 backdrop-blur-md md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Трейлер Escape from Tarkov"
          onMouseDown={(event) => {
            if (event.currentTarget === event.target) setTrailerOpen(false);
          }}
        >
          <button
            className="absolute right-5 top-5 grid h-11 w-11 place-items-center border border-white/20 text-white transition-colors hover:bg-white hover:text-black md:right-8 md:top-8"
            onClick={() => setTrailerOpen(false)}
            aria-label="Закрыть трейлер"
          >
            <Icon>
              <path d="m6 6 12 12M18 6 6 18" />
            </Icon>
          </button>
          <div className="w-full max-w-6xl">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#aaa89f]">
              Escape from Tarkov 1.0 · Сюжетный трейлер на русском
            </p>
            <div className="relative aspect-video overflow-hidden border border-white/15 bg-black shadow-2xl">
              <video
                ref={videoRef}
                className="h-full w-full"
                src={trailerSrc}
                poster={trailerPoster}
                controls
                playsInline
                preload="metadata"
                onWaiting={() => setVideoBuffering(true)}
                onStalled={() => setVideoBuffering(true)}
                onCanPlay={() => setVideoBuffering(false)}
                onPlaying={() => setVideoBuffering(false)}
                onError={() => {
                  setVideoBuffering(false);
                  setVideoError(true);
                }}
              >
                Ваш браузер не поддерживает воспроизведение видео.
              </video>
              {videoBuffering && !videoError && (
                <div className="pointer-events-none absolute inset-0 grid place-items-center bg-black/35">
                  <span className="border border-white/20 bg-black/70 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#e5e0d2]">
                    Загрузка видео
                  </span>
                </div>
              )}
              {videoError && (
                <div className="absolute inset-0 grid place-items-center bg-black/85 p-6 text-center">
                  <div>
                    <p className="text-sm leading-6 text-[#d7d4c8]">
                      Видео не загрузилось. Проверь соединение или открой файл отдельно.
                    </p>
                    <a
                      className="mt-4 inline-flex border border-[#b6aa75] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#b6aa75] transition-colors hover:bg-[#b6aa75] hover:text-[#111310]"
                      href={trailerSrc}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Открыть видео
                    </a>
                  </div>
                </div>
              )}
            </div>
            <div className="mt-3 flex items-center justify-between gap-4">
              <p className="text-[9px] uppercase tracking-[0.15em] text-[#656862]">
                Нажмите Esc, чтобы закрыть
              </p>
              <button
                className="flex items-center gap-2 border border-white/20 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#d8d4c8] transition-colors hover:border-[#b6aa75] hover:bg-[#b6aa75] hover:text-[#111310]"
                onClick={openFullscreen}
              >
                <Icon size={15}>
                  <path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" />
                </Icon>
                На весь экран
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
