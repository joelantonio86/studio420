"use client";

import { motion } from "framer-motion";
import { BookOpen, Lock, Play } from "lucide-react";
import { BUSINESS, COURSE_VIDEOS } from "@/lib/constants";
import { SectionTitle } from "./SectionTitle";

export function Courses() {
  return (
    <section id="curso" className="relative py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-orange/[0.03] via-transparent to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="Em breve"
          title="Curso de técnicas profissionais"
          subtitle="Aprenda as técnicas de cortes de cabelo com quem domina visagismo masculino. Conteúdo exclusivo para profissionais e entusiastas."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mt-12 max-w-3xl rounded-2xl border border-brand-orange/30 bg-gradient-to-br from-brand-orange/10 via-black to-brand-yellow/5 p-8 text-center"
        >
          <BookOpen className="mx-auto text-brand-orange" size={40} />
          <h3 className="mt-4 font-display text-2xl font-bold text-white">
            Curso em desenvolvimento
          </h3>
          <p className="mt-3 text-white/60">
            Estamos preparando um curso completo com vídeos ensinando técnicas
            profissionais de corte. Entre em contato para ser avisado quando
            estiver disponível.
          </p>
          <a
            href={`${BUSINESS.whatsapp}?text=${encodeURIComponent("Olá! Tenho interesse no curso de técnicas de corte do Studio 420.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-full bg-brand-orange px-8 py-3 font-semibold text-white transition-all hover:shadow-[0_0_30px_rgba(255,140,0,0.3)]"
          >
            Quero ser avisado
          </a>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COURSE_VIDEOS.map((video, i) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02]"
            >
              <div className="relative aspect-video bg-gradient-to-br from-brand-orange/10 to-black">
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                  {video.locked ? (
                    <>
                      <Lock size={32} className="text-white/40" />
                      <span className="text-xs text-white/40">Em breve</span>
                    </>
                  ) : (
                    <Play size={32} className="text-brand-yellow" />
                  )}
                </div>
                {video.locked && (
                  <div className="absolute inset-0 backdrop-blur-[2px]" />
                )}
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-white">
                  {video.title}
                </h3>
                <p className="mt-1 text-sm text-white/60">{video.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
