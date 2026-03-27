"use client";

import { useEffect, useState } from "react";

type Testimonial = {
  name: string;
  country: string;
  text: string;
  image: string;
};

const baseTestimonials = [
  {
    name: "Carlos",
    country: "Colombia",
    text: "Llegué a España sin saber por dónde empezar y bastante agobiado con todos los trámites. En menos de una semana ya tenía claro qué hacer y todo organizado. Me ahorraron muchísimo tiempo y errores.",
    image: "/images/avatar1.jpg",
  },
  {
    name: "Josefina",
    country: "Argentina",
    text: "Lo que más me ayudó fue la tranquilidad. Me explicaron todo paso a paso y en un lenguaje que entendía perfectamente. Pasé de sentirme perdida a tener todo bajo control.",
    image: "/images/avatar2.jpg",
  },
  {
    name: "Lucía",
    country: "Uruguay",
    text: "Intenté hacerlo por mi cuenta y fue un caos. Con Easymova en pocos días tenía citas, documentos preparados y todo mucho más claro. Vale totalmente la pena.",
    image: "/images/avatar3.jpg",
  },
  {
    name: "Antonio",
    country: "Chile",
    text: "Tenía miedo de cometer errores con el NIE y la seguridad social. Me acompañaron en todo momento y me sentí guiada desde el primer día. Fue un alivio enorme.",
    image: "/images/avatar4.jpg",
  },
  {
    name: "Andrea",
    country: "Perú",
    text: "Trabajo muchas horas y no tenía tiempo para investigar cómo hacer cada trámite. Ellos lo organizaron todo y yo solo tuve que seguir instrucciones. Súper práctico.",
    image: "/images/avatar5.jpg",
  },
  {
    name: "Camila",
    country: "Colombia",
    text: "Llegué completamente perdida y con mucha incertidumbre. En pocos días tenía todo claro y organizado. Me dieron mucha confianza en un momento clave.",
    image: "/images/avatar6.webp",
  },
  {
    name: "John",
    country: "Bolivia",
    text: "Lo mejor fue evitar errores. Había información contradictoria en internet y aquí todo fue claro y directo. Me ahorraron semanas de estrés.",
    image: "/images/avatar7.jpg",
  },
  {
    name: "Valentín",
    country: "Argentina",
    text: "Me gustó mucho el trato cercano. No es solo un servicio, es alguien que realmente te acompaña. Eso marca la diferencia cuando llegas a un país nuevo.",
    image: "/images/avatar8.webp",
  },
  {
    name: "Martina",
    country: "Argentina",
    text: "Pensaba que iba a tardar meses en entender todo. Con su ayuda avancé muchísimo más rápido y sin complicaciones. Muy recomendable.",
    image: "/images/avatar9.jpg",
  },
  {
    name: "Valentina",
    country: "Argentina",
    text: "Todo el proceso fue mucho más fácil de lo que esperaba. Me explicaron cada paso y siempre estuvieron disponibles para dudas. Me sentí acompañada en todo momento.",
    image: "/images/avatar10.webp",
  },
];

// 👇 triplicamos para loop real
const testimonials = [
  ...baseTestimonials,
  ...baseTestimonials,
  ...baseTestimonials,
];

export default function Testimonials() {
  const [index, setIndex] = useState(baseTestimonials.length); // 👈 empezamos en el medio
  const [isTransitioning, setIsTransitioning] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // 👇 cuando nos acercamos al final → saltamos sin animación al centro
    if (index >= baseTestimonials.length * 2) {
      setTimeout(() => {
        setIsTransitioning(false);
        setIndex(baseTestimonials.length);
      }, 700);
    }

    // 👇 cuando estamos en rango normal → animación activa
    else {
      setIsTransitioning(true);
    }
  }, [index]);

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900">
            Personas reales que ya han empezado
          </h2>
        </div>

        <div className="overflow-hidden">
          <div
            className={`flex ${
              isTransitioning
                ? "transition-transform duration-700 ease-in-out"
                : ""
            }`}
            style={{
              transform: `translateX(-${index * (100 / 3)}%)`,
            }}
          >
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="w-full md:w-1/3 flex-shrink-0 px-3"
              >
                <div className="bg-slate-50 p-6 rounded-2xl shadow-sm h-full">

                  <div className="flex items-center gap-3 mb-4">
                    <img
                      src={t.image}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold">{t.name}</p>
                      <p className="text-sm text-gray-500">{t.country}</p>
                    </div>
                  </div>

                  <p className="text-sm text-slate-700">
                    “{t.text}”
                  </p>

                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}