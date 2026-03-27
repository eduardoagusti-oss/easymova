import FinalCTA from "@/sections/FinalCTA";

export const metadata = {
  title: "Tarjeta sanitaria en España: cómo obtenerla",
  description:
    "Guía completa para obtener la tarjeta sanitaria en España. Requisitos, pasos y consejos.",
};

export default function Page() {
  return (
    <main>

      {/* HERO */}
      <section className="pt-28 pb-16 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
            Cómo obtener la tarjeta sanitaria en España
          </h1>

          <p className="text-slate-600 text-lg">
            Accede a la sanidad pública paso a paso.
          </p>
        </div>
      </section>

      {/* CONTENIDO */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-6 space-y-12">

          {/* QUÉ ES */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl md:text-2xl font-semibold mb-3">
              ¿Qué es la tarjeta sanitaria?
            </h2>

            <p className="text-slate-600 leading-relaxed">
              Es el documento que te permite acceder al sistema de salud público en España.
              Es fundamental para recibir atención médica y utilizar servicios sanitarios.
            </p>
          </div>

          {/* REQUISITOS */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl md:text-2xl font-semibold mb-4">
              Requisitos
            </h2>

            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-blue-600">✔</span>
                <span>Empadronamiento</span>
              </li>

              <li className="flex gap-3">
                <span className="text-blue-600">✔</span>
                <span>NIE</span>
              </li>

              <li className="flex gap-3">
                <span className="text-blue-600">✔</span>
                <span>Número de Seguridad Social</span>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 p-6 rounded-2xl">
            <h3 className="font-semibold text-lg mb-2">
              Te ayudamos a hacerlo más rápido
            </h3>

            <p className="text-slate-600 mb-4">
              Te guiamos paso a paso para que obtengas tu tarjeta sanitaria sin errores ni complicaciones.
            </p>

            <a
              href="/onboarding"
              className="inline-block bg-blue-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-blue-700 transition"
            >
              Empezar ahora
            </a>
          </div>

          {/* ENLACES INTERNOS */}
          <div>
            <h3 className="font-semibold mb-3">
              Trámites relacionados
            </h3>

            <ul className="space-y-2 text-blue-600">
              <li>
                <a href="/empadronamiento-espana" className="hover:underline">
                  Empadronamiento en España
                </a>
              </li>
              <li>
                <a href="/nie-espana" className="hover:underline">
                  NIE en España
                </a>
              </li>
              <li>
                <a href="/numero-seguridad-social-espana" className="hover:underline">
                  Número de Seguridad Social
                </a>
              </li>
            </ul>
          </div>

        </div>
      </section>

      <FinalCTA />

    </main>
  );
}