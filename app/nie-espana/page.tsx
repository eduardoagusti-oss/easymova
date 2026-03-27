import FinalCTA from "@/sections/FinalCTA";

export const metadata = {
  title: "Cómo sacar el NIE en España (Guía fácil 2026)",
  description:
    "Aprende cómo obtener el NIE en España paso a paso. Guía sencilla para inmigrantes con requisitos, citas y errores comunes.",
};

export default function NIEPage() {
  return (
    <main>

      {/* HERO */}
      <section className="pt-28 pb-16 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
            Cómo sacar el NIE en España paso a paso
          </h1>

          <p className="text-slate-600 text-lg">
            Todo lo que necesitas saber para conseguir tu NIE sin errores ni confusión.
          </p>
        </div>
      </section>

      {/* CONTENIDO */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-6 space-y-12">

          {/* QUÉ ES */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl md:text-2xl font-semibold mb-3">
              ¿Qué es el NIE?
            </h2>

            <p className="text-slate-600 leading-relaxed">
              El NIE (Número de Identidad de Extranjero) es un número único que necesitas
              para trabajar, estudiar o realizar cualquier trámite en España.
            </p>
          </div>

          {/* REQUISITOS */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl md:text-2xl font-semibold mb-4">
              Qué necesitas para solicitarlo
            </h2>

            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-blue-600">✔</span>
                <span>Pasaporte</span>
              </li>

              <li className="flex gap-3">
                <span className="text-blue-600">✔</span>
                <span>Formulario EX-15</span>
              </li>

              <li className="flex gap-3">
                <span className="text-blue-600">✔</span>
                <span>Cita previa</span>
              </li>

              <li className="flex gap-3">
                <span className="text-blue-600">✔</span>
                <span>Pago de tasas</span>
              </li>
            </ul>
          </div>

          {/* PASOS */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl md:text-2xl font-semibold mb-4">
              Pasos para sacar el NIE
            </h2>

            <ol className="space-y-3">
              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">1.</span>
                <span>Pedir cita previa</span>
              </li>

              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">2.</span>
                <span>Preparar documentos</span>
              </li>

              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">3.</span>
                <span>Ir a la cita</span>
              </li>

              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">4.</span>
                <span>Recibir tu NIE</span>
              </li>
            </ol>
          </div>

          {/* ERRORES */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl md:text-2xl font-semibold mb-4">
              Errores comunes
            </h2>

            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-red-500">✕</span>
                <span>No llevar documentos correctos</span>
              </li>

              <li className="flex gap-3">
                <span className="text-red-500">✕</span>
                <span>No conseguir cita a tiempo</span>
              </li>

              <li className="flex gap-3">
                <span className="text-red-500">✕</span>
                <span>Errores en formularios</span>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 p-6 rounded-2xl">
            <h3 className="font-semibold text-lg mb-2">
              ¿Prefieres que te ayudemos?
            </h3>

            <p className="text-slate-600 mb-4">
              Te guiamos paso a paso para que consigas tu NIE sin errores ni retrasos.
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
                <a href="/numero-seguridad-social-espana" className="hover:underline">
                  Número de Seguridad Social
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