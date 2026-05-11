"use client";

import Image from "next/image";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#F2ECE2] font-[family-name:var(--font-inter)] overflow-x-hidden selection:bg-[#D6E4F0]">

      {/* Background orbs */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[60%] h-[60%] rounded-full bg-[#D6E4F0] blur-[120px] opacity-40 animate-pulse-slow" />
        <div
          className="absolute bottom-[-10%] right-[-5%] w-[60%] h-[60%] rounded-full bg-[#E6E0F2] blur-[120px] opacity-40 animate-pulse-slow"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative flex flex-col items-center">

        {/* Hero */}
        <section className="w-full min-h-[55vh] flex flex-col items-center justify-center px-6 text-center pt-16 pb-8">
          <div className="z-10 animate-fade-in">

            {/* Logo */}
            <div className="flex justify-center mb-6">
              <div className="bg-white/70 backdrop-blur-md rounded-[2rem] px-6 py-3 shadow-sm border border-white/50">
                <Image
                  src="/assets/logo-thera.svg"
                  alt="Thera"
                  width={200}
                  height={67}
                  priority
                  className="w-40 sm:w-48 h-auto"
                />
              </div>
            </div>

            <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl text-[#5A6376] tracking-tight mb-4">
              Bem-vindo ao{" "}
              <span className="text-[#8AA9BC] font-light">Thera</span>
            </h1>

            <p className="text-base md:text-lg text-[#7E8794] max-w-md mx-auto font-light leading-relaxed mb-8">
              Cuidado e tecnologia em equilíbrio — seu consultório, do seu jeito.
            </p>

            {/* Scroll indicator */}
            <a href="#login-section" className="group flex flex-col items-center text-[#8AA9BC]">
              <div className="w-px h-10 bg-gradient-to-b from-[#8AA9BC] to-transparent opacity-40 group-hover:h-14 transition-all duration-500" />
            </a>
          </div>
        </section>

        {/* Login card */}
        <section
          id="login-section"
          className="w-full flex items-start justify-center px-4 sm:px-6 pb-20 -mt-6"
        >
          <div className="w-full max-w-md relative z-10">
            {/* Decorative ring */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] border border-[#8AA9BC]/10 rounded-full pointer-events-none hidden sm:block" />

            <div className="bg-white/70 backdrop-blur-3xl rounded-[2.5rem] shadow-2xl border border-white/80 p-8 md:p-10 relative overflow-hidden">

              <div className="text-center mb-8">
                <h2 className="font-[family-name:var(--font-playfair)] text-xl text-[#5A6376] mb-1">
                  Acessar Painel
                </h2>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#9BA4B0]">
                  Identifique-se para continuar
                </p>
              </div>

              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-[#9BA4B0] ml-2 font-semibold">
                    E-mail
                  </label>
                  <input
                    type="email"
                    placeholder="seu@email.com"
                    className="w-full px-5 py-3.5 bg-white/50 border border-[#D6E4F0] rounded-2xl text-[#5A6376] placeholder:text-[#C5CDD6] focus:outline-none focus:ring-2 focus:ring-[#8AA9BC]/30 transition-all duration-300 text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between items-center px-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-[#9BA4B0] font-semibold">
                      Senha
                    </label>
                    <a href="#" className="text-[10px] text-[#8AA9BC] hover:underline uppercase tracking-wide">
                      Esqueceu?
                    </a>
                  </div>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full px-5 py-3.5 bg-white/50 border border-[#D6E4F0] rounded-2xl text-[#5A6376] placeholder:text-[#C5CDD6] focus:outline-none focus:ring-2 focus:ring-[#8AA9BC]/30 transition-all duration-300 text-sm"
                  />
                </div>

                <a
                  href="/dashboard"
                  className="block w-full bg-[#DBEADF] hover:bg-[#CFDFD3] text-[#5A6376] py-4 rounded-2xl font-medium tracking-[0.15em] uppercase text-xs shadow-sm hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-300 mt-2 text-center"
                >
                  Entrar no Thera
                </a>
              </form>

              {/* Footer */}
              <p className="text-center text-[10px] text-[#9BA4B0] mt-8 tracking-wide">
                © {new Date().getFullYear()} Thera · Desenvolvido por{" "}
                <span className="text-[#8AA9BC]">ID Systems</span>
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
