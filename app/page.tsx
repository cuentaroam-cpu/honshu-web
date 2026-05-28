"use client";

import { useState } from "react";

export default function Home() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden">

      {/* NAVBAR */}

      <nav className="fixed top-0 w-full bg-white/5 backdrop-blur-xl border-b border-white/20 shadow-2xl z-50">

        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-8 py-1">

          <img
            src="/images/logo.png"
            alt="HONSHU"
            className="h-16 sm:h-20 md:h-24 w-auto object-contain hover:scale-105 transition duration-300"
          />

          {/* MENU DESKTOP */}

          <div className="hidden md:flex gap-8 text-sm text-zinc-300">

            <a href="#" className="hover:text-white transition">
              Inicio
            </a>

            <a href="#menu" className="hover:text-white transition">
              Menú
            </a>

            <a href="#contacto" className="hover:text-white transition">
              Contacto
            </a>

          </div>

          {/* BOTON MOBILE */}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-3xl text-white"
          >
            ☰
          </button>

          {/* MENU MOBILE */}

          {menuOpen && (
            <div className="absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl border-b border-white/10 flex flex-col items-center py-6 gap-6 md:hidden animate-fadeIn">

              <a
                href="#"
                onClick={() => setMenuOpen(false)}
                className="text-white text-lg"
              >
                Inicio
              </a>

              <a
                href="#menu"
                onClick={() => setMenuOpen(false)}
                className="text-white text-lg"
              >
                Menú
              </a>

              <a
                href="#contacto"
                onClick={() => setMenuOpen(false)}
                className="text-white text-lg"
              >
                Contacto
              </a>

            </div>
          )}

        </div>

      </nav>

      {/* HERO */}

      <section className="h-screen flex flex-col items-center justify-center text-center px-4 sm:px-6 relative overflow-hidden">

        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4')] bg-cover bg-center opacity-20 animate-slowZoom"></div>

        <div className="absolute inset-0 bg-black/60"></div>

        <div className="absolute w-[500px] h-[500px] bg-red-600/20 blur-[140px] rounded-full top-[-150px] left-[-120px]"></div>

        <div className="absolute w-[400px] h-[400px] bg-red-500/10 blur-[120px] rounded-full bottom-[-100px] right-[-100px]"></div>

        <div className="relative z-10 animate-fadeIn">

          <h1 className="text-5xl sm:text-6xl md:text-8xl font-bold tracking-[0.4em] text-white drop-shadow-[0_0_25px_rgba(255,0,0,0.35)] animate-floating">
            HONSHU
          </h1>

          <p className="mt-4 text-zinc-300 text-lg sm:text-2xl">
            Sushi & Cocina Peruana
          </p>

          <p className="mt-4 text-zinc-500 max-w-xl mx-auto text-sm sm:text-base px-4">
            Una experiencia nikkei premium con sabores japoneses y peruanos.
          </p>

          <a
            href="#menu"
            className="inline-block mt-10 bg-white text-black px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold hover:scale-110 transition duration-300"
          >
            Ver Menú
          </a>

        </div>

      </section>

      {/* ABOUT */}

      <section className="px-4 sm:px-8 py-24 max-w-7xl mx-auto">

        <div className="grid md:grid-cols-2 gap-14 items-center">

          <div className="relative">

            <img
              src="https://images.unsplash.com/photo-1611143669185-af224c5e3252"
              className="rounded-3xl h-[500px] w-full object-cover shadow-2xl"
            />

            <div className="absolute inset-0 bg-black/20 rounded-3xl"></div>

          </div>

          <div>

            <p className="text-red-500 tracking-[0.3em] uppercase text-sm mb-4">
              Sobre Nosotros
            </p>

            <h2 className="text-4xl md:text-6xl font-bold leading-tight">
              La experiencia Nikkei más exclusiva de Pinamar
            </h2>

            <p className="text-zinc-400 mt-8 text-lg leading-relaxed">
              En HONSHU fusionamos la precisión de la cocina japonesa con la intensidad de los sabores peruanos.
            </p>

            <p className="text-zinc-500 mt-6 leading-relaxed">
              Cada plato está diseñado para sorprender con ingredientes frescos y técnicas premium.
            </p>

          </div>

        </div>

      </section>

      {/* MENU */}

      <section
        id="menu"
        className="px-4 sm:px-8 py-20 sm:py-28 max-w-7xl mx-auto"
      >

        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          Nuestros Platos
        </h2>

        <p className="text-zinc-500 mb-14">
          Los favoritos de nuestros clientes.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* CARD 1 */}

          <div className="bg-white/5 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 hover:border-red-500/40 transition-all hover:-translate-y-3 duration-500">

            <img
              src="/images/ceviche.png"
              className="w-full h-72 object-cover"
            />

            <div className="p-6">

              <h3 className="text-3xl font-bold">
                Ceviche
              </h3>

              <p className="text-zinc-400 mt-3">
                Ceviche De Salmon, Con Leche De Tigre.
              </p>

              <div className="flex items-center justify-between mt-6">

                <span className="text-2xl font-bold">
                  $34.000
                </span>

                <a
                  href="https://wa.me/5492254594597?text=Hola%20HONSHU,%20quiero%20pedir%20un%20Ceviche%20de%20Salmon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-black px-5 py-2 rounded-full font-bold"
                >
                  Pedir
                </a>

              </div>

            </div>

          </div>

          {/* CARD 2 */}

          <div className="bg-white/5 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 hover:border-red-500/40 transition-all hover:-translate-y-3 duration-500">

            <img
              src="/images/lomo.png"
              className="w-full h-72 object-cover"
            />

            <div className="p-6">

              <h3 className="text-3xl font-bold">
                Lomo Saltado
              </h3>

              <p className="text-zinc-400 mt-3">
                Carne premium salteada con papas crocantes y arroz.
              </p>

              <div className="flex items-center justify-between mt-6">

                <span className="text-2xl font-bold">
                  $25.000
                </span>

                <a
                 href="https://wa.me/5492254594597?text=Hola%20HONSHU,%20quiero%20pedir%20un%20Lomo%20Saltado"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-black px-5 py-2 rounded-full font-bold"
                >
                  Pedir
                </a>

              </div>

            </div>

          </div>

          {/* CARD 3 */}

          <div className="bg-white/5 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 hover:border-red-500/40 transition-all hover:-translate-y-3 duration-500">

            <img
              src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c"
              className="w-full h-72 object-cover"
            />

            <div className="p-6">

              <h3 className="text-3xl font-bold">
                Sushi Premium
              </h3>

              <p className="text-zinc-400 mt-3">
                Rolls nikkei exclusivos preparados al momento.
              </p>

              <div className="flex items-center justify-between mt-6">

                <span className="text-2xl font-bold">
                  $18.000
                </span>

                <a
                 href="https://wa.me/5492254594597?text=Hola%20HONSHU,%20quiero%20pedir%20un%20Sushi%20Premium"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-black px-5 py-2 rounded-full font-bold"
                >
                  Pedir
                </a>

              </div>

            </div>

          </div>

        </div>

        {/* CARD 4 */}

<div className="bg-white/5 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 hover:border-red-500/40 hover:shadow-[0_0_40px_rgba(255,0,0,0.15)] transition-all hover:-translate-y-3 duration-500 animate-fadeIn">

  <img
    src="https://images.unsplash.com/photo-1547592180-85f173990554"
    className="w-full h-72 object-cover hover:scale-110 transition duration-700"
  />

  <div className="p-6">

    <h3 className="text-3xl font-bold">
      Ensalada Nikkei
    </h3>

    <p className="text-zinc-400 mt-3">
      Salmón, langostinos, palta y arroz sushi.
    </p>

    <div className="flex items-center justify-between mt-6">

      <span className="text-2xl font-bold">
        $22.000
      </span>

      <a
        href="https://wa.me/5492254594597?text=Hola%20HONSHU,%20quiero%20pedir%20una%20Ensalada%20Nikkei"
        target="_blank"
        className="bg-white text-black px-5 py-2 rounded-full font-bold hover:scale-105 transition"
      >
        Pedir
      </a>

    </div>

  </div>

</div>

{/* CARD 5 */}

<div className="bg-white/5 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 hover:border-red-500/40 hover:shadow-[0_0_40px_rgba(255,0,0,0.15)] transition-all hover:-translate-y-3 duration-500 animate-fadeIn">

  <img
    src="https://images.unsplash.com/photo-1604908176997-125f25cc6f3d"
    className="w-full h-72 object-cover hover:scale-110 transition duration-700"
  />

  <div className="p-6">

    <h3 className="text-3xl font-bold">
      Langostinos Jumbo
    </h3>

    <p className="text-zinc-400 mt-3">
      Langostinos crocantes empanizados en panko.
    </p>

    <div className="flex items-center justify-between mt-6">

      <span className="text-2xl font-bold">
        $24.000
      </span>

      <a
        href="https://wa.me/5492254594597?text=Hola%20HONSHU,%20quiero%20pedir%20Langostinos%20Jumbo"
        target="_blank"
        className="bg-white text-black px-5 py-2 rounded-full font-bold hover:scale-105 transition"
      >
        Pedir
      </a>

    </div>

  </div>

</div>

      </section>

      {/* CONTACTO */}

      <section
        id="contacto"
        className="px-4 sm:px-8 py-20 sm:py-24 border-t border-white/10"
      >

        <div className="max-w-5xl mx-auto text-center">

          <h2 className="text-3xl md:text-5xl font-bold">
            Delivery & Reservas
          </h2>

          <p className="text-zinc-500 mt-6 px-4">
            Pedidos por WhatsApp o reservas para eventos especiales.
          </p>

          <div className="flex items-center justify-center gap-4 mt-10 flex-wrap">

            <a
              href="https://wa.me/5492254594597"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-black px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold"
            >
              WhatsApp
            </a>

            <a
              href="https://www.instagram.com/honshupinamar/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-pink-500 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold"
            >
              Instagram
            </a>

            <a
              href="https://maps.app.goo.gl/17F82XniKcYEPA6RA"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold"
            >
              Ubicación
            </a>

          </div>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="border-t border-white/10 py-8 sm:py-10 text-center text-zinc-500 text-sm sm:text-base">

        <p>
          © 2026 HONSHU - Todos los derechos reservados
        </p>

      </footer>

    </main>
  )
}