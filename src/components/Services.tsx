"use client";

import { motion } from "framer-motion";
import { Brain, Crown, Scissors, Sparkles } from "lucide-react";
import { SERVICES } from "@/lib/constants";
import { SectionTitle } from "./SectionTitle";

const iconMap = {
  scissors: Scissors,
  sparkles: Sparkles,
  crown: Crown,
  brain: Brain,
} as const;

export function Services() {
  return (
    <section id="servicos" className="relative py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-orange/[0.02] to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="Serviços"
          title="O que oferecemos"
          subtitle="Barbearia e salão de beleza unissex com atendimento personalizado. Todos os serviços requerem agendamento prévio."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-8 transition-all hover:border-brand-yellow/30"
              >
                <div className="absolute top-0 right-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-brand-orange/5 blur-2xl transition-all group-hover:bg-brand-orange/10" />

                <div className="relative">
                  <div className="mb-4 inline-flex rounded-xl bg-brand-yellow/10 p-3 text-brand-yellow">
                    <Icon size={24} />
                  </div>

                  <h3 className="font-display text-xl font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">
                    {service.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4">
                    <span className="text-sm text-white/40">
                      {service.duration} min
                    </span>
                    <span className="font-semibold text-brand-yellow">
                      {service.price}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
