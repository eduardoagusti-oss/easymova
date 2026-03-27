import FinalCTA from "@/sections/FinalCTA";

export const metadata = {
  title: "Empadronamiento en España: guía fácil paso a paso",
  description:
    "Aprende cómo empadronarte en España paso a paso. Requisitos, documentos y errores comunes explicados de forma sencilla.",
};

export default function Page() {
  return (
    <main>

      {/* HERO */}
      <section className="pt-28 pb-16 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
            Cómo hacer el empadronamiento en España
          </h1>
          <p className="text-slate-600 text-lg">
            Todo lo que necesitas para empadronarte sin errores.
          </p>
        </div>
      </section>

      {/* CONTENIDO */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-6 space-y-12">

          {/* QUÉ ES */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl md:text-2xl font-semibold mb-3">
              ¿Qué es el empadronamiento?
            </h2>

            <p className="text-slate-600 leading-relaxed">
              Es el registro oficial que demuestra dónde vives en España.
              Es un paso clave para acceder a muchos servicios como sanidad,
              educación o trámites administrativos.
            </p>
          </div>

          {/* DOCUMENTOS */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl md:text-2xl font-semibold mb-4">
              Documentos necesarios
            </h2>

            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-blue-600">✔</span>
                <span>Pasaporte</span>
              </li>

              <li className="flex gap-3">
                <span className="text-blue-600">✔</span>
                <span>Contrato de alquiler</span>
              </li>

              <li className="flex gap-3">
                <span className="text-blue-600">✔</span>
                <span>Formulario del ayuntamiento</span>
              </li>
            </ul>
          </div>

          {/* PASOS */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl md:text-2xl font-semibold mb-4">
              Pasos para empadronarte
            </h2>

            <ol className="space-y-3">
              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">1.</span>
                <span>Pedir cita previa en tu ayuntamiento</span>
              </li>

              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">2.</span>
                <span>Llevar todos los documentos necesarios</span>
              </li>

              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">3.</span>
                <span>Registrarte y obtener el certificado</span>
              </li>
            </ol>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 p-6 rounded-2xl">
            <h3 className="font-semibold text-lg mb-2">
              ¿Prefieres hacerlo con ayuda?
            </h3>

            <p className="text-slate-600 mb-4">
              Te guiamos paso a paso para que completes tu empadronamiento sin errores ni retrasos.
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
                <a href="/tarjeta-sanitaria-espana" className="hover:underline">
                  Obtener tarjeta sanitaria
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