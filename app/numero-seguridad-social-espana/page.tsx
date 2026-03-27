import FinalCTA from "@/sections/FinalCTA";

export const metadata = {
  title: "Número de Seguridad Social en España: guía completa",
  description:
    "Aprende cómo obtener tu número de Seguridad Social en España paso a paso.",
};

export default function Page() {
  return (
    <main>

      {/* HERO */}
      <section className="pt-28 pb-16 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
            Cómo conseguir el número de Seguridad Social
          </h1>

          <p className="text-slate-600 text-lg">
            Necesario para trabajar en España.
          </p>
        </div>
      </section>

      {/* CONTENIDO */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-6 space-y-12">

          {/* QUÉ ES */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl md:text-2xl font-semibold mb-3">
              ¿Qué es el número de Seguridad Social?
            </h2>

            <p className="text-slate-600 leading-relaxed">
              Es un número obligatorio para trabajar legalmente en España.
              Te permite acceder a empleo, cotizar y utilizar servicios como la sanidad pública.
            </p>
          </div>

          {/* PASOS */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl md:text-2xl font-semibold mb-4">
              Pasos para obtenerlo
            </h2>

            <ol className="space-y-3">
              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">1.</span>
                <span>Solicitar cita previa</span>
              </li>

              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">2.</span>
                <span>Presentar documentos necesarios</span>
              </li>

              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">3.</span>
                <span>Recibir tu número de Seguridad Social</span>
              </li>
            </ol>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 p-6 rounded-2xl">
            <h3 className="font-semibold text-lg mb-2">
              Evita errores y retrasos
            </h3>

            <p className="text-slate-600 mb-4">
              Te ayudamos a gestionar tu número de Seguridad Social de forma rápida y sin complicaciones.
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
                <a href="/nie-espana" className="hover:underline">
                  Cómo sacar el NIE
                </a>
              </li>
              <li>
                <a href="/empadronamiento-espana" className="hover:underline">
                  Empadronamiento en España
                </a>
              </li>
              <li>
                <a href="/certificado-digital-espana" className="hover:underline">
                  Certificado digital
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