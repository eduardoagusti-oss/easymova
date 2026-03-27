import Button from "@/components/Button";
import Link from "next/link";
export default function FinalCTA() {
  return (
    <section className="py-24 bg-blue-900 text-white text-center">
      <div className="max-w-3xl mx-auto px-6">

        {/* TITULO */}
        <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
          Empieza tu vida en España sin perder semanas en trámites
        </h2>

        {/* SUB */}
        <p className="text-blue-100 mb-8 text-lg">
          En pocos días puedes tener todo organizado y empezar con tranquilidad.
          Nosotros te guiamos paso a paso.
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-6">
          <Link href="/onboarding">
            <Button>Empieza ahora</Button>
          </Link>
          

          <a
                href="https://wa.me/34623789611"
                className="px-6 py-2 rounded-full bg-white text-blue-900 font-semibold"
              >
                Hablar por Whatsapp
              </a>
        </div>

        {/* TRUST */}
        <p className="text-sm text-blue-200">
          +500 personas ayudadas · Respuesta en menos de 24h · Sin complicaciones
        </p>

      </div>
    </section>
  );
}