
"use client";

import { useState } from "react";
import {
  Trophy, Activity, CalendarDays, BarChart3,
  Star, Menu, X, ChevronRight, Shield, Zap
} from "lucide-react";

const matches = [
  { league: "BRASILEIRÃO", home: "Flamengo", away: "Palmeiras", time: "20:00", status: "EM BREVE", h: "FLA", a: "PAL" },
  { league: "PREMIER LEAGUE", home: "Arsenal", away: "Liverpool", time: "16:30", status: "EM BREVE", h: "ARS", a: "LIV" },
  { league: "LA LIGA", home: "Real Madrid", away: "Barcelona", time: "18:00", status: "EM BREVE", h: "RMA", a: "BAR" }
];

export default function Home() {
  const [menu, setMenu] = useState(false);
  const [section, setSection] = useState("Início");

  const nav = ["Início", "Partidas", "Ao vivo", "Competições", "Estatísticas", "VIP"];

  return (
    <main className="min-h-screen bg-[#090b0d] text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#090b0d]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#d4af63]/50 bg-[#d4af63]/10">
              <Trophy className="text-[#d4af63]" size={23}/>
            </div>
            <div>
              <h1 className="text-lg font-black tracking-wider">CÂNDIDO <span className="text-[#d4af63]">ANALYTICS</span></h1>
              <p className="text-[9px] tracking-[3px] text-gray-500">FOOTBALL INTELLIGENCE</p>
            </div>
          </div>

          <nav className="hidden items-center gap-6 lg:flex">
            {nav.map(item => (
              <button key={item} onClick={() => setSection(item)}
                className={`text-sm transition ${section === item ? "text-[#d4af63]" : "text-gray-400 hover:text-white"}`}>
                {item}
              </button>
            ))}
          </nav>

          <div className="hidden gap-2 sm:flex">
            <button className="rounded-lg border border-white/15 px-4 py-2 text-sm">Entrar</button>
            <button className="rounded-lg bg-[#d4af63] px-4 py-2 text-sm font-bold text-black">Criar conta</button>
          </div>

          <button onClick={() => setMenu(!menu)} className="lg:hidden">
            {menu ? <X/> : <Menu/>}
          </button>
        </div>

        {menu && (
          <div className="border-t border-white/10 px-4 py-3 lg:hidden">
            {nav.map(item => (
              <button key={item} onClick={() => {setSection(item);setMenu(false);}}
                className="block w-full border-b border-white/5 py-3 text-left text-sm">
                {item}
              </button>
            ))}
          </div>
        )}
      </header>

      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(212,175,99,0.16),_transparent_55%)]"/>
        <div className="relative mx-auto max-w-7xl px-4 py-14 md:py-24">
          <div className="mb-5 flex items-center gap-2 text-xs font-bold tracking-[3px] text-[#d4af63]">
            <span className="h-2 w-2 rounded-full bg-[#d4af63]"/> CENTRAL DE INTELIGÊNCIA ESPORTIVA
          </div>
          <h2 className="max-w-3xl text-4xl font-black leading-tight md:text-6xl">
            O FUTEBOL VISTO<br/>POR <span className="text-[#d4af63]">OUTRO ÂNGULO.</span>
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-gray-400 md:text-base">
            Estatísticas, desempenho e análises para entender cada partida com mais profundidade.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => setSection("Partidas")} className="flex items-center gap-2 rounded-lg bg-[#d4af63] px-6 py-3 font-bold text-black">
              Explorar partidas <ChevronRight size={18}/>
            </button>
            <button onClick={() => setSection("VIP")} className="rounded-lg border border-white/20 px-6 py-3 font-semibold">
              Conhecer VIP
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold tracking-widest text-[#d4af63]">CENTRAL DE JOGOS</p>
            <h3 className="mt-1 text-2xl font-black">Partidas em destaque</h3>
          </div>
          <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400">DEMONSTRAÇÃO</span>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {matches.map((m) => (
            <article key={m.h} className="rounded-xl border border-white/10 bg-[#12161a] p-5 transition hover:border-[#d4af63]/50">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-[10px] font-bold tracking-widest text-[#d4af63]">{m.league}</span>
                <span className="text-[10px] text-gray-500">{m.status}</span>
              </div>
              <div className="flex items-center justify-between gap-2 py-6">
                <div className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/5 font-black text-[#d4af63]">{m.h}</div>
                  <p className="mt-2 text-sm font-semibold">{m.home}</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-black text-white">VS</p>
                  <p className="mt-1 text-xs text-gray-500">{m.time}</p>
                </div>
                <div className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/5 font-black text-[#d4af63]">{m.a}</div>
                  <p className="mt-2 text-sm font-semibold">{m.away}</p>
                </div>
              </div>
              <button onClick={() => setSection("Estatísticas")} className="flex w-full items-center justify-between rounded-lg bg-white/5 px-4 py-3 text-xs font-semibold text-gray-300 hover:bg-white/10">
                Ver análise <ChevronRight size={16}/>
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-4 px-4 pb-12 md:grid-cols-3">
        {[
          {icon: <Activity/>, title: "Análise de desempenho", desc: "Indicadores e tendências das equipes."},
          {icon: <BarChart3/>, title: "Estatísticas detalhadas", desc: "Dados para comparar os confrontos."},
          {icon: <Shield/>, title: "Área VIP", desc: "Recursos adicionais para assinantes."}
        ].map(item => (
          <div key={item.title} className="rounded-xl border border-white/10 bg-[#12161a] p-6">
            <div className="mb-4 text-[#d4af63]">{item.icon}</div>
            <h4 className="font-bold">{item.title}</h4>
            <p className="mt-2 text-sm text-gray-500">{item.desc}</p>
          </div>
        ))}
      </section>

      <footer className="border-t border-white/10 px-4 py-8 text-center text-xs text-gray-500">
        <p className="font-bold tracking-widest text-[#d4af63]">CÂNDIDO ANALYTICS</p>
        <p className="mt-2">Estatísticas informativas. Não há garantia de resultados.</p>
        <p className="mt-2">© 2026 Cândido Analytics</p>
      </footer>
    </main>
  );
}
