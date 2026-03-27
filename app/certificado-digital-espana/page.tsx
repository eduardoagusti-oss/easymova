import FinalCTA from "@/sections/FinalCTA";

export const metadata = {
  title: "Certificado digital en España: cómo obtenerlo paso a paso",
  description:
    "Aprende cómo sacar el certificado digital en España fácilmente. Guía paso a paso para hacerlo sin errores.",
};

export default function Page() {
  return (
    <main>

      {/* HERO */}
      <section className="pt-28 pb-16 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
            Cómo obtener el certificado digital en España
          </h1>

          <p className="text-slate-600 text-lg">
            Haz trámites online sin moverte de casa. Te explicamos cómo conseguirlo paso a paso.
          </p>
        </div>
      </section>

      {/* CONTENIDO */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-6 space-y-12">

          {/* QUÉ ES */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl md:text-2xl font-semibold mb-3">
              ¿Qué es el certificado digital?
            </h2>

            <p className="text-slate-600 leading-relaxed">
              Es una herramienta que te permite identificarte online y hacer trámites oficiales
              en España sin tener que ir presencialmente.
            </p>
          </div>

          {/* PARA QUÉ SIRVE */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl md:text-2xl font-semibold mb-4">
              ¿Para qué sirve?
            </h2>

            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-blue-600">✔</span>
                <span>Solicitar ayudas</span>
              </li>

              <li className="flex gap-3">
                <span className="text-blue-600">✔</span>
                <span>Acceder a la seguridad social</span>
              </li>

              <li className="flex gap-3">
                <span className="text-blue-600">✔</span>
                <span>Firmar documentos</span>
              </li>

              <li className="flex gap-3">
                <span className="text-blue-600">✔</span>
                <span>Hacer trámites administrativos online</span>
              </li>
            </ul>
          </div>

          {/* PASOS */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl md:text-2xl font-semibold mb-4">
              Pasos para obtenerlo
            </h2>

            <ol className="space-y-3">
              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">1.</span>
                <span>Solicitar el certificado desde la web oficial</span>
              </li>

              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">2.</span>
                <span>Recibir código de solicitud</span>
              </li>

              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">3.</span>
                <span>Verificar tu identidad (online o presencial)</span>
              </li>

              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">4.</span>
                <span>Descargar e instalar el certificado</span>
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
                <span>No usar el mismo navegador en todo el proceso</span>
              </li>

              <li className="flex gap-3">
                <span className="text-red-500">✕</span>
                <span>Problemas al instalar el certificado</span>
              </li>

              <li className="flex gap-3">
                <span className="text-red-500">✕</span>
                <span>No completar correctamente la verificación</span>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 p-6 rounded-2xl">
            <h3 className="font-semibold text-lg mb-2">
              ¿Prefieres evitar errores?
            </h3>

            <p className="text-slate-600 mb-4">
              Te ayudamos a conseguir tu certificado digital sin complicaciones y mucho más rápido.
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
                <a href="/numero-seguridad-social-espana" className="hover:underline">
                  Número de Seguridad Social
                </a>
              </li>
              <li>
                <a href="/nie-espana" className="hover:underline">
                  NIE en España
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