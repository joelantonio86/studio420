"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Scissors } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-16"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-brand-orange/5 via-transparent to-transparent" />
      <div className="absolute top-1/3 right-0 h-96 w-96 rounded-full bg-brand-orange/10 blur-[120px]" />
      <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-brand-yellow/5 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-yellow/30 bg-brand-yellow/10 px-4 py-1.5 text-sm text-brand-yellow">
              <Scissors size={14} />
              Visagista CBV-79540
            </div>

            <h1 className="font-display text-5xl leading-tight font-bold text-white sm:text-6xl lg:text-7xl">
              STUDIO
              <span className="relative mx-2 text-brand-yellow">
                420
                <span className="absolute -inset-2 rounded-lg bg-brand-yellow/10 blur-xl" />
              </span>
              <br />
              <span className="text-3xl font-medium tracking-widest text-white/80 sm:text-4xl">
                HAIRSTYLE
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/70">
              Especialista em cortes masculinos e visagismo profissional.
              Atendimento personalizado e exclusivo em Curitiba — somente com
              agendamento.
            </p>

            <div className="mt-4 flex items-center gap-2 text-sm text-white/50">
              <MapPin size={16} className="text-brand-orange" />
              {BUSINESS.city}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="#agendamento"
                className="group inline-flex items-center gap-2 rounded-full bg-brand-yellow px-8 py-3.5 font-semibold text-black transition-all hover:shadow-[0_0_30px_rgba(255,215,0,0.4)]"
              >
                Agendar Agora
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
              <Link
                href="#servicos"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-3.5 font-medium text-white transition-colors hover:border-brand-orange/50 hover:bg-white/5"
              >
                Ver Serviços
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center"
          >
            <div className="relative">
              <div className="absolute -inset-4 rounded-full bg-brand-orange/20 blur-2xl" />
              <Image
                src="/logo.png"
                alt={BUSINESS.name}
                width={400}
                height={400}
                className="relative rounded-full shadow-2xl"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
