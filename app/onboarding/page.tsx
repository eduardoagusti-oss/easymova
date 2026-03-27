"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Answers = {
  situation?: string;
  need?: string;
  urgency?: string;
};

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const totalSteps = 4;

  const handleAnswer = (key: keyof Answers, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    setStep((prev) => prev + 1);
  };

  const getRecommendation = () => {
    if (answers.need === "todo") {
      return {
        title: "Landing Pack recomendado",
        description:
          "Es la mejor opción para empezar con todos tus trámites organizados desde el principio.",
      };
    }

    if (answers.need === "nie") {
      return {
        title: "Asesoría para NIE",
        description:
          "Te ayudamos específicamente con el proceso del NIE paso a paso.",
      };
    }

    return {
      title: "Asesoría personalizada",
      description:
        "Te ayudamos exactamente con lo que necesitas según tu caso.",
    };
  };

  const recommendation = getRecommendation();

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hola! Acabo de completar el onboarding:
Situación: ${answers.situation}
Necesito: ${answers.need}
Urgencia: ${answers.urgency}`
    );

    window.open(`https://wa.me/34623789611?text=${text}`, "_blank");
  };

  const handleSubmit = async () => {
    await fetch("/api/leads", {
      method: "POST",
      body: JSON.stringify({
        ...answers,
        email,
      }),
    });

    handleWhatsApp();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 px-6">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl p-8">

        {/* PROGRESS */}
        <div className="mb-6">
          <div className="w-full bg-slate-200 h-2 rounded-full">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${((step + 1) / totalSteps) * 100}%` }}
            />
          </div>
          <p className="text-sm text-slate-400 mt-2">
            Paso {step + 1} de {totalSteps}
          </p>
        </div>

        <AnimatePresence mode="wait">

          {/* STEP 1 */}
          {step === 0 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
            >
              <h2 className="text-2xl md:text-3xl font-bold mb-2">
                ¿Cuál es tu situación?
              </h2>
              <p className="text-slate-500 mb-6">
                Responde en menos de 1 minuto
              </p>

              <div className="space-y-3">
                <Option onClick={() => handleAnswer("situation", "recién llegado")}>
                  Acabo de llegar a España
                </Option>

                <Option onClick={() => handleAnswer("situation", "en proceso")}>
                  Estoy en proceso de papeles
                </Option>

                <Option onClick={() => handleAnswer("situation", "solo tramite")}>
                  Solo necesito un trámite concreto
                </Option>
              </div>
            </motion.div>
          )}

          {/* STEP 2 */}
          {step === 1 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
            >
              <h2 className="text-2xl md:text-3xl font-bold mb-2">
                ¿Qué necesitas ahora mismo?
              </h2>
              <p className="text-slate-500 mb-6">
                Elige lo que más te encaje
              </p>

              <div className="space-y-3">
                <Option onClick={() => handleAnswer("need", "nie")}>
                  NIE / TIE
                </Option>

                <Option onClick={() => handleAnswer("need", "empadronamiento")}>
                  Empadronamiento
                </Option>

                <Option onClick={() => handleAnswer("need", "todo")}>
                  Todo (pack completo)
                </Option>
              </div>
            </motion.div>
          )}

          {/* STEP 3 */}
          {step === 2 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
            >
              <h2 className="text-2xl md:text-3xl font-bold mb-2">
                ¿Qué tan urgente es?
              </h2>
              <p className="text-slate-500 mb-6">
                Así podemos adaptarnos mejor a ti
              </p>

              <div className="space-y-3">
                <Option onClick={() => handleAnswer("urgency", "alta")}>
                  Lo antes posible
                </Option>

                <Option onClick={() => handleAnswer("urgency", "media")}>
                  En los próximos días
                </Option>

                <Option onClick={() => handleAnswer("urgency", "baja")}>
                  Sin prisa
                </Option>
              </div>
            </motion.div>
          )}

          {/* STEP 4 */}
          {step === 3 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
            >
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                {recommendation.title}
              </h2>

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 mb-6">
                <p className="text-blue-900 text-sm">
                  {recommendation.description}
                </p>
              </div>
 <input
                type="text"
                placeholder="Tu Nombre"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none rounded-lg px-4 py-3 mb-4 transition"
              />
              <input
                type="email"
                placeholder="Tu email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none rounded-lg px-4 py-3 mb-4 transition"
              />
              

              <button
                onClick={handleSubmit}
                className="w-full bg-blue-600 hover:bg-blue-700 transition text-white py-3 rounded-full font-semibold"
              >
                Continuar
              </button>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}

/* COMPONENTE OPCIÓN */
function Option({ children, onClick }: any) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left px-5 py-4 border rounded-xl hover:border-blue-500 hover:bg-blue-50 transition group"
    >
      <div className="flex justify-between items-center">
        <span className="font-medium text-slate-800">
          {children}
        </span>
        <span className="text-blue-600 opacity-0 group-hover:opacity-100 transition">
          →
        </span>
      </div>
    </button>
  );
}