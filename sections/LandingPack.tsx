import { CheckCircle } from "lucide-react";
import Button from "@/components/Button";
import Link from "next/link";

const items = [
  "Empadronamiento",
  "Tarjeta sanitaria",
  "Número de Seguridad Social",
  "Cita NIE / TIE",
  "Certificado digital o Cl@ve",
  "Soporte directo por WhatsApp",
];

export default function LandingPack() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Todo lo que necesitas para empezar en España, en un solo pack
          </h2>

          <p className="text-slate-600 max-w-2xl mx-auto">
            Olvídate de perder semanas intentando entender la burocracia.
            Te guiamos paso a paso para que tengas tus primeros trámites resueltos sin estrés.
          </p>
        </div>

        {/* CARD PRINCIPAL */}
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">

          <div className="grid md:grid-cols-2 gap-10 items-center">

            {/* IZQUIERDA */}
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-slate-900">
                Qué incluye el Landing Pack
              </h3>

              <ul className="space-y-4">
                {items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="text-blue-600 mt-1" size={20} />
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* DERECHA (VALOR + PRECIO) */}
            <div className="bg-blue-50 rounded-2xl p-8 text-center">
              <p className="text-xs text-green-600 font-semibold mb-2">
                Mucho más rápido que hacerlo por tu cuenta
              </p>
              <p className="text-sm text-blue-700 mb-2">
                Pago único
              </p>

              <p className="text-4xl font-bold text-slate-900 mb-4">
                79€
              </p>

              <p className="text-slate-600 mb-6">
                Ahorra tiempo, evita errores y empieza con todo organizado desde el primer día.
              </p>
<Link href="/onboarding">
                <Button>Empezar ahora</Button>
              </Link>

              <p className="text-xs text-slate-500 mt-4">
                Respuesta en menos de 24h · Atención personalizada
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}