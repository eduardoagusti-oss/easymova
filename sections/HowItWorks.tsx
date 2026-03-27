import { MessageCircle, FileCheck, CheckCircle } from "lucide-react";
export default function HowItWorks() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">
            Así de fácil es empezar
          </h2>

          <p className="text-slate-600 max-w-xl mx-auto">
            Te guiamos paso a paso para que no tengas que preocuparte por nada
          </p>
        </div>

        {/* TIMELINE */}
        <div className="relative">

          {/* LINEA */}
          <div className="hidden md:block absolute top-6 left-0 w-full h-[2px] bg-gradient-to-r from-blue-200 via-blue-300 to-blue-200" />

          <div className="grid md:grid-cols-3 gap-10 relative">

            {/* PASO 1 */}
            <div className="text-center md:text-left">
              <div className="relative z-10 w-14 h-14 mx-auto md:mx-0 flex items-center justify-center rounded-full bg-blue-600 text-white shadow-lg mb-4">
                <MessageCircle size={24} />
              </div>

              <h3 className="font-semibold text-lg mb-2 text-slate-900">
                Nos cuentas tu caso
              </h3>

              <p className="text-slate-600 text-sm leading-relaxed">
                Responde unas preguntas rápidas y entendemos exactamente qué necesitas desde el primer momento.
              </p>
            </div>

            {/* PASO 2 */}
            <div className="text-center md:text-left">
              <div className="relative z-10 w-14 h-14 mx-auto md:mx-0 flex items-center justify-center rounded-full bg-blue-600 text-white shadow-lg mb-4">
                <FileCheck size={24} />
              </div>

              <h3 className="font-semibold text-lg mb-2 text-slate-900">
                Organizamos tus trámites
              </h3>

              <p className="text-slate-600 text-sm leading-relaxed">
                Revisamos tu documentación, preparamos todo contigo y gestionamos las citas necesarias.
              </p>
            </div>

            {/* PASO 3 */}
            <div className="text-center md:text-left">
              <div className="relative z-10 w-14 h-14 mx-auto md:mx-0 flex items-center justify-center rounded-full bg-blue-600 text-white shadow-lg mb-4">
                <CheckCircle size={24} />
              </div>

              <h3 className="font-semibold text-lg mb-2 text-slate-900">
                Tú solo sigues los pasos
              </h3>

              <p className="text-slate-600 text-sm leading-relaxed">
                Vas a tus citas con todo preparado mientras seguimos contigo para resolver cualquier duda.
              </p>
            </div>

          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-slate-700 mb-4">
            Empieza hoy y evita semanas de confusión
          </p>
          
            <a
            href="/onboarding"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition"
          >
            Empezar ahora
          </a>
        </div>

      </div>
    </section>
  );
}