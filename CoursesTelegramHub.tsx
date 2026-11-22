import React, { useRef, useState } from "react";

interface TelegramChannelItem {
  id: string;
  name: string;
  category: string;
  subscribers: string;
  badge: string;
  description: string;
  telegramUrl: string;
  coverImage: string;
  isHot?: boolean;
}

export function CoursesTelegramHub({ channels }: { channels: TelegramChannelItem[] }) {
  const [activeCategory, setActiveCategory] = useState("todos");

  const categories = ["todos", "ia & automação", "programação", "marketing & vendas", "design"];

  const filtered =
    activeCategory === "todos"
      ? channels
      : channels.filter((c) => c.category.toLowerCase() === activeCategory);

  return (
    <div className="relative w-full min-h-screen bg-[#06070a] text-white py-16 px-4 overflow-hidden">
      {/* Background Aurora / Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-tr from-indigo-600/20 via-sky-500/15 to-transparent blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Hero Section de Alta Conversão */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-4 shadow-inner">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
            Canais Oficiais & Grupos VIP
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Comunidade de Estudos & Cursos Exclusivos
          </h1>
          <p className="text-zinc-400 text-sm sm:text-base mt-4 leading-relaxed">
            Acesse conteúdos práticos, materiais em PDF, aulas gravadas e networking direto nos melhores grupos do Telegram.
          </p>

          {/* Filtros em Pílulas */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold capitalize transition-all duration-200 border select-none ${
                  activeCategory === cat
                    ? "bg-white text-black border-white shadow-lg shadow-white/10"
                    : "bg-white/5 text-zinc-400 border-white/10 hover:text-white hover:border-white/20"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grade de Canais de Cursos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              className={`group relative rounded-3xl border bg-zinc-950/70 backdrop-blur-xl p-6 flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl ${
                item.isHot
                  ? "border-sky-500/40 hover:border-sky-500 shadow-[0_0_40px_rgba(14,165,233,0.15)]"
                  : "border-white/10 hover:border-white/30"
              }`}
            >
              <div>
                {/* Capa do Grupo / Curso */}
                <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 mb-5 bg-zinc-900">
                  <img
                    src={item.coverImage}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/70 backdrop-blur-md text-white border border-white/15">
                    {item.badge}
                  </div>
                  <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-sky-500/90 text-white backdrop-blur-md">
                    👥 {item.subscribers}
                  </div>
                </div>

                <span className="text-[11px] font-semibold uppercase tracking-wider text-sky-400">
                  {item.category}
                </span>
                <h3 className="text-xl font-bold text-white mt-1 group-hover:text-sky-300 transition-colors">
                  {item.name}
                </h3>
                <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Botão de Entrada Direta no Telegram */}
              <div className="mt-6 pt-4 border-t border-white/10">
                <a
                  href={item.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wide text-center bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white shadow-lg shadow-sky-500/20 hover:shadow-sky-500/40 transition-all flex items-center justify-center gap-2"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.75-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
                  </svg>
                  <span>Entrar no Grupo Telegram</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
