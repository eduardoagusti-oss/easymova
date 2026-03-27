import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">

        {/* GRID */}
        <div className="grid md:grid-cols-4 gap-10 mb-12">

          {/* BRAND */}
          <div>
            <Image
              src="/Logo.svg"
              alt="Easymova logo"
              width={140}
              height={40}
              className="mb-4"
            />

            <p className="text-sm text-slate-400">
              Ayudamos a personas recién llegadas a España a resolver sus trámites
              de forma simple, rápida y sin estrés.
            </p>
          </div>

          {/* PRODUCTO */}
          <div>
            <h4 className="font-semibold text-white mb-4">
              Producto
            </h4>

            <ul className="space-y-2 text-sm">
              <li>
                <a href="#landing-pack" className="hover:text-white">
                  Landing Pack
                </a>
              </li>
              <li>
                <a href="#asesoria" className="hover:text-white">
                  Asesoría personalizada
                </a>
              </li>
              <li>
                <a href="#tramites" className="hover:text-white">
                  Trámites
                </a>
              </li>
            </ul>
          </div>

          {/* RECURSOS */}
          <div>
            <h4 className="font-semibold text-white mb-4">
              Recursos
            </h4>

            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#">
                  Guías para inmigrantes
                </Link>
              </li>
              <li>
                <Link href="#">
                  Preguntas frecuentes
                </Link>
              </li>
              <li>
                <Link href="#">
                  Blog (próximamente)
                </Link>
              </li>
            </ul>
          </div>

          {/* CONTACTO */}
          <div>
            <h4 className="font-semibold text-white mb-4">
              Contacto
            </h4>

            <ul className="space-y-2 text-sm">
              <li>WhatsApp: +34 623 789 611</li>
              <li>Email: contacto@easymova.com</li>
              <li>España</li>
            </ul>

            <a
              href="https://wa.me/34623789611"
              className="inline-block mt-4 bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-blue-700 transition"
            >
              Escribir por WhatsApp
            </a>
          </div>

        </div>

        {/* DIVIDER */}
        <div className="border-t border-slate-700 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} Easymova. Todos los derechos reservados.
          </p>

          <div className="flex gap-4 text-sm">
            <Link href="#" className="hover:text-white">
              Aviso legal
            </Link>
            <Link href="#" className="hover:text-white">
              Privacidad
            </Link>
            <Link href="#" className="hover:text-white">
              Cookies
            </Link>
          </div>

        </div>

      </div>
    </footer>
  );
}