"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play, X } from "lucide-react";
import { HAIRCUT_VIDEOS } from "@/lib/constants";
import { SectionTitle } from "./SectionTitle";

export function Videos() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <section id="videos" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="Galeria"
          title="Tipos de cortes"
          subtitle="Conheça alguns dos estilos e técnicas que trabalhamos. Acompanhe também no Instagram para ver mais trabalhos."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {HAIRCUT_VIDEOS.map((video, i) => (
            <motion.button
              key={video.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setActiveVideo(video.youtubeId)}
              className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] text-left transition-all hover:border-brand-orange/30"
            >
              <div className="relative aspect-video bg-gradient-to-br from-brand-yellow/20 via-black to-brand-orange/20">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-yellow/90 text-black transition-transform group-hover:scale-110">
                    <Play size={24} fill="currentColor" />
                  </div>
                </div>
                <div className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/10" />
              </div>

              <div className="p-5">
                <h3 className="font-display font-bold text-white">
                  {video.title}
                </h3>
                <p className="mt-1 text-sm text-white/60">{video.description}</p>
              </div>
            </motion.button>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-white/40">
          Substitua os IDs do YouTube em{" "}
          <code className="rounded bg-white/5 px-2 py-0.5 text-brand-yellow">
            src/lib/constants.ts
          </code>{" "}
          pelos vídeos reais do Studio 420.
        </p>
      </div>

      {activeVideo && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setActiveVideo(null)}
        >
          <button
            type="button"
            onClick={() => setActiveVideo(null)}
            className="absolute top-4 right-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            aria-label="Fechar"
          >
            <X size={24} />
          </button>
          <div
            className="aspect-video w-full max-w-4xl overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1`}
              title="Vídeo"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full"
            />
          </div>
        </div>
      )}
    </section>
  );
}
