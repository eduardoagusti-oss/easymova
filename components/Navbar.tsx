"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-blue-900 backdrop-blur ">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO */}
        <Link href="/" className="flex items-center">
          <Image
            src="/Logo.svg"
            alt="Easymova"
            width={140}
            height={40}
            className="h-10 w-auto"
            priority
          />
        </Link>

        {/* NAV */}
        <nav className="flex items-center gap-6">

          {/* DROPDOWN */}
          <div
            className="relative"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
          >
            <button className="px-4 py-2 rounded-full font-medium text-white hover:bg-blue-700 transition">
              Trámites
            </button>

            {/* MENU */}
            {open && (
              <div className="absolute right-0 top-full pt-3 bg-white rounded-xl shadow-lg">
                <div className="w-80  rounded-2xl shadow-xl p-2">

                  <DropdownItem
                    href="/nie-espana"
                    title="NIE en España"
                    desc="Cómo obtenerlo paso a paso"
                  />

                  <DropdownItem
                    href="/empadronamiento-espana"
                    title="Empadronamiento"
                    desc="Registra tu dirección"
                  />

                  <DropdownItem
                    href="/numero-seguridad-social-espana"
                    title="Seguridad Social"
                    desc="Necesario para trabajar"
                  />

                  <DropdownItem
                    href="/tarjeta-sanitaria-espana"
                    title="Tarjeta sanitaria"
                    desc="Acceso a salud pública"
                  />

                  <DropdownItem
                    href="/certificado-digital-espana"
                    title="Certificado digital"
                    desc="Trámites online"
                  />

                </div>
              </div>
            )}
          </div>

          {/* CTA */}
          <Link
            href="/onboarding"
            className="bg-blue-600 text-white px-4 py-2 rounded-full font-semibold hover:bg-blue-700 transition"
          >
            Empezar
          </Link>

        </nav>
      </div>
    </header>
  );
}

/* ITEM DEL DROPDOWN */
function DropdownItem({
  href,
  title,
  desc,
}: {
  href: string;
  title: string;
  desc: string;
}) {
  return (
    <Link
      href={href}
      className="block p-3 rounded-xl hover:bg-blue-50 transition group"
    >
      <div className="flex justify-between items-center">
        <div>
          <p className="font-medium text-slate-900">
            {title}
          </p>
          <p className="text-sm text-slate-500">
            {desc}
          </p>
        </div>

        <span className="text-blue-600 opacity-0 group-hover:opacity-100 transition">
          →
        </span>
      </div>
    </Link>
  );
}