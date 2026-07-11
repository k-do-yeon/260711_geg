'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function Home() {
  const [imgError, setImgError] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen md:h-screen w-full flex flex-col bg-gradient-to-b from-[#fafaf9] via-[#fefce8]/30 to-[#eff6ff]/40 overflow-x-hidden md:overflow-hidden relative select-none">
      
      {/* --- BACKGROUND DECORATIONS --- */}
      {/* Blurred background blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[350px] h-[350px] md:w-[500px] md:h-[500px] rounded-full bg-yellow-300/20 blur-[80px] md:blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[350px] h-[350px] md:w-[600px] md:h-[600px] rounded-full bg-blue-300/20 blur-[80px] md:blur-[120px] pointer-events-none z-0" />

      {/* Decorative dot grids */}
      <div 
        className="absolute left-6 top-24 md:left-12 md:top-32 w-16 h-24 md:w-24 md:h-32 opacity-20 pointer-events-none z-0 hidden sm:block" 
        style={{
          backgroundImage: 'radial-gradient(#3b4cca 1.5px, transparent 1.5px)',
          backgroundSize: '12px 12px'
        }}
      />
      <div 
        className="absolute right-6 bottom-24 md:right-16 md:bottom-20 w-20 h-28 md:w-28 md:h-36 opacity-30 pointer-events-none z-0 hidden sm:block" 
        style={{
          backgroundImage: 'radial-gradient(#eab308 1.5px, transparent 1.5px)',
          backgroundSize: '16px 16px'
        }}
      />

      {/* Floating SVGs - Lightning and Sparkles */}
      <div className="absolute top-[20%] right-[45%] text-yellow-400/40 animate-pulse pointer-events-none z-0 hidden md:block">
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M11 21h-1l1-7H7.5c-.6 0-1-.4-1-1 0-.2.1-.4.2-.6l4-9h1l-1 7h3.5c.6 0 1 .4 1 1 0 .2-.1.4-.2.6l-4 9z" />
        </svg>
      </div>
      <div className="absolute bottom-[25%] left-[10%] text-blue-400/35 animate-bounce pointer-events-none z-0 hidden md:block" style={{ animationDuration: '4s' }}>
        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z" />
        </svg>
      </div>
      <div className="absolute top-[40%] left-[45%] text-yellow-500/30 pointer-events-none z-0 hidden lg:block">
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M11 21h-1l1-7H7.5c-.6 0-1-.4-1-1 0-.2.1-.4.2-.6l4-9h1l-1 7h3.5c.6 0 1 .4 1 1 0 .2-.1.4-.2.6l-4 9z" />
        </svg>
      </div>

      {/* --- HEADER --- */}
      <header className="w-full h-16 md:h-20 flex items-center justify-between px-6 md:px-12 bg-white/40 backdrop-blur-md border-b border-stone-200/50 z-20 relative">
        <div className="flex items-center gap-2.5">
          {/* Logo Icon: styled Pokéball */}
          <div className="w-8 h-8 rounded-full border-2 border-stone-800 bg-white relative overflow-hidden flex flex-col justify-between shadow-sm">
            <div className="w-full h-[50%] bg-red-500 border-b border-stone-800" />
            <div className="w-full h-[50%] bg-white" />
            <div className="w-3.5 h-3.5 rounded-full border-2 border-stone-800 bg-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center">
              <div className="w-1 h-1 rounded-full bg-stone-800" />
            </div>
          </div>
          <span className="font-extrabold text-lg md:text-xl tracking-tight text-stone-800">
            포켓몬 탐험대
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-semibold text-stone-600 hover:text-[#3b4cca] transition-colors relative group py-2">
            포켓몬 소개
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#3b4cca] transition-all duration-300 group-hover:w-full" />
          </a>
          <a href="#" className="text-sm font-semibold text-stone-600 hover:text-[#3b4cca] transition-colors relative group py-2">
            포켓몬 도감
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#3b4cca] transition-all duration-300 group-hover:w-full" />
          </a>
          <a href="#" className="text-sm font-bold text-white bg-[#3b4cca] hover:bg-[#2b3b9a] px-5 py-2.5 rounded-full transition-all duration-300 shadow-md shadow-blue-500/10 hover:shadow-lg active:scale-95">
            모험 시작
          </a>
        </nav>

        {/* Mobile Navigation Toggle Button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-stone-600 hover:text-stone-900 focus:outline-none z-30"
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16m-7 6h7" />
            )}
          </svg>
        </button>

        {/* Mobile Menu Panel */}
        {mobileMenuOpen && (
          <div className="absolute top-16 left-0 w-full bg-white/95 backdrop-blur-lg border-b border-stone-200 py-6 px-8 flex flex-col gap-4 shadow-xl z-20 md:hidden animate-fade-in">
            <a 
              href="#" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-bold text-stone-700 hover:text-[#3b4cca] py-2 border-b border-stone-100"
            >
              포켓몬 소개
            </a>
            <a 
              href="#" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-bold text-stone-700 hover:text-[#3b4cca] py-2 border-b border-stone-100"
            >
              포켓몬 도감
            </a>
            <a 
              href="#" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-center font-bold text-white bg-[#3b4cca] hover:bg-[#2b3b9a] py-3 rounded-full shadow-md mt-2"
            >
              모험 시작
            </a>
          </div>
        )}
      </header>

      {/* --- HERO SECTION --- */}
      <main className="flex-1 flex flex-col md:flex-row items-center justify-center px-6 md:px-12 lg:px-20 max-w-7xl mx-auto w-full gap-8 md:gap-12 lg:gap-16 py-8 md:py-0 relative z-10">
        
        {/* Left Content (Text & Buttons) */}
        <section className="flex-1 flex flex-col justify-center items-center md:items-start text-center md:text-left">
          
          {/* Badge */}
          <div className="animate-fade-in bg-yellow-100/90 text-yellow-800 text-xs md:text-sm px-4 py-1.5 rounded-full font-extrabold uppercase tracking-wider mb-5 md:mb-6 border border-yellow-200/80 shadow-sm flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-yellow-500 animate-ping" />
            Pokémon Adventure
          </div>

          {/* Heading */}
          <h1 className="animate-fade-in-up text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-stone-800 leading-[1.2] sm:leading-[1.2] lg:leading-[1.15]">
            오늘, 어떤 <br className="hidden sm:inline" />
            <span className="text-[#3b4cca] relative">
              포켓몬
              <span className="absolute bottom-1.5 left-0 w-full h-2 bg-yellow-300/40 -z-10 rounded-full" />
            </span>
            을 만나 볼래?
          </h1>

          {/* Description */}
          <p className="animate-fade-in-up animation-delay-200 text-stone-600 text-sm sm:text-base md:text-lg max-w-lg mt-4 md:mt-6 leading-relaxed font-medium">
            서로 다른 모습과 특별한 능력을 가진 포켓몬을 만나 보세요. <br className="hidden lg:inline" />
            새로운 포켓몬과 함께 신나는 모험을 시작해요!
          </p>

          {/* Buttons Group */}
          <div className="animate-fade-in-up animation-delay-400 flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mt-8 md:mt-10 w-full sm:w-auto">
            <button className="w-full sm:w-auto bg-[#3b4cca] hover:bg-[#2b3b9a] text-white hover:scale-105 active:scale-95 transition-all duration-300 py-3.5 px-8 rounded-full font-bold shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 text-sm sm:text-base">
              포켓몬 만나기
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
            <button className="w-full sm:w-auto bg-yellow-400 hover:bg-yellow-500 text-stone-900 hover:scale-105 active:scale-95 transition-all duration-300 py-3.5 px-8 rounded-full font-bold shadow-lg shadow-yellow-400/25 flex items-center justify-center gap-2 text-sm sm:text-base border border-yellow-500/30">
              포켓몬 알아보기
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>
          </div>
        </section>

        {/* Right Content (Representative Image / Card) */}
        <section className="flex-1 flex justify-center items-center w-full max-w-[320px] sm:max-w-[380px] md:max-w-none">
          <div className="animate-float w-64 h-64 sm:w-80 sm:h-80 lg:w-[420px] lg:h-[420px] rounded-[2.5rem] bg-white/70 backdrop-blur-sm border-[6px] border-yellow-400 shadow-2xl relative flex items-center justify-center p-6 sm:p-8 lg:p-12 group overflow-hidden">
            
            {/* Soft grid inside card */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
              style={{
                backgroundImage: 'radial-gradient(#000 1.5px, transparent 1.5px)',
                backgroundSize: '16px 16px'
              }} 
            />

            {/* Pokéball layout bg element inside card */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 md:w-72 md:h-72 border border-blue-400/10 rounded-full pointer-events-none" />

            {/* Pikachu Image */}
            {!imgError ? (
              <div className="relative w-full h-full flex items-center justify-center">
                <Image
                  src="/pikachu.jpg"
                  alt="피카츄 일러스트"
                  width={340}
                  height={340}
                  priority
                  className="object-contain max-w-[90%] max-h-[90%] transition-transform duration-500 group-hover:scale-105"
                  onError={() => setImgError(true)}
                />
              </div>
            ) : (
              /* High-fidelity Placeholder when image fails to load */
              <div className="flex flex-col items-center justify-center text-center gap-3">
                <div className="w-20 h-20 rounded-full border-4 border-dashed border-yellow-400 flex items-center justify-center animate-spin text-yellow-500" style={{ animationDuration: '8s' }}>
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z" />
                  </svg>
                </div>
                <div>
                  <p className="font-extrabold text-stone-800 text-lg">포켓몬 이미지</p>
                  <p className="text-xs text-stone-400 mt-1">도감 등록 대기 중...</p>
                </div>
              </div>
            )}
          </div>
        </section>

      </main>

      {/* --- FOOTER (subtle decoration) --- */}
      <footer className="w-full h-8 flex items-center justify-center text-[10px] text-stone-400 z-10 px-6 absolute bottom-2 select-none pointer-events-none">
        © 2026 포켓몬 탐험대. All rights reserved.
      </footer>

    </div>
  );
}
