"use client";

import { motion } from "framer-motion";
import { Award, Brain, Scissors, Users } from "lucide-react";
import { CERTIFICATES } from "@/lib/constants";
import { SectionTitle } from "./SectionTitle";

const highlights = [
  {
    icon: Brain,
    title: "Visagismo Masculino",
    description: "Análise profissional do formato do rosto para o corte ideal.",
  },
  {
    icon: Scissors,
    title: "Técnicas Avançadas",
    description: "Domínio de diversos estilos e técnicas de corte masculino.",
  },
  {
    icon: Award,
    title: "Certificações",
    description: "Formação contínua com certificados profissionais reconhecidos.",
  },
  {
    icon: Users,
    title: "Atendimento Exclusivo",
    description: "Cada cliente recebe atenção personalizada e dedicada.",
  },
];

export function About() {
  return (
    <section id="sobre" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="Sobre"
          title="Arte, técnica e visagismo"
          subtitle="Grande conhecimento e estudo em técnicas de cortes de diversos tipos, com especialização em visagismo masculino e certificações profissionais."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition-colors hover:border-brand-orange/30 hover:bg-white/[0.04]"
            >
              <div className="mb-4 inline-flex rounded-xl bg-brand-yellow/10 p-3 text-brand-yellow transition-colors group-hover:bg-brand-yellow/20">
                <item.icon size={24} />
              </div>
              <h3 className="font-display text-lg font-bold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-brand-yellow/20 bg-gradient-to-r from-brand-yellow/5 to-brand-orange/5 p-8">
          <h3 className="font-display text-sm font-bold tracking-wider text-brand-yellow">
            CERTIFICAÇÕES PROFISSIONAIS
          </h3>
          <div className="mt-4 flex flex-wrap gap-3">
            {CERTIFICATES.map((cert) => (
              <span
                key={cert}
                className="rounded-full border border-white/10 bg-black/40 px-4 py-2 text-sm text-white/80"
              >
                {cert}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
