import Button from "@/components/Button";
import Link from "next/link";
export default function Hero() {
  return (
<section className="relative w-full h-[80vh] pt-20 overflow-hidden">
      {/* IMAGEN BACKGROUND */}
      <img
        src="/images/hero-image.webp"
        alt="Persona feliz en España"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* OVERLAY (para legibilidad) */}
      <div className="absolute inset-0" />

      {/* CONTENIDO */}
      <div className="relative z-10 flex items-center h-full">
        <div className="max-w-6xl mx-auto w-full px-6">

          <div className="max-w-xl">
            <h1 className="text-5xl md:text-6xl font-black mb-4 leading-tight text-white">
              Empieza tu vida en España sin perderte en la burocracia
            </h1>

            <p className="mb-6 text-blue-100 text-lg">
              En pocos días tendrás tus primeros trámites listos con ayuda paso a paso por WhatsApp, teléfono o correo electrónico.
            </p>

            <div className="flex gap-4">

              <Link href="/onboarding">
                <Button>Empieza gratis</Button>
              </Link>
              <a
                href="https://wa.me/34623789611"
                className="px-6 py-2 rounded-full bg-white text-blue-900 font-semibold"
              >
                Hablar por Whatsapp
              </a>
            </div>

            <p className="text-sm text-blue-200 mt-4">
              +500 personas ayudadas · Respuesta en 24h
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}