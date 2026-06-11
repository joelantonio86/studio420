"use client";

import { MapPin, Mail, Phone, ExternalLink } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { SectionTitle } from "./SectionTitle";

export function Contact() {
  return (
    <section id="contato" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="Contato"
          title="Onde nos encontrar"
          subtitle="Atendimento exclusivo com agendamento prévio. Estamos em Curitiba, Paraná."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition-colors hover:border-brand-orange/30"
            >
              <div className="rounded-xl bg-brand-orange/10 p-3 text-brand-orange">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="font-display font-bold text-white">Endereço</h3>
                <p className="mt-1 text-white/60">
                  {BUSINESS.address}
                  <br />
                  {BUSINESS.city}, {BUSINESS.country}
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-sm text-brand-yellow">
                  Ver no mapa <ExternalLink size={14} />
                </span>
              </div>
            </a>

            <a
              href={`tel:${BUSINESS.phone}`}
              className="flex items-start gap-4 rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition-colors hover:border-brand-orange/30"
            >
              <div className="rounded-xl bg-brand-yellow/10 p-3 text-brand-yellow">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="font-display font-bold text-white">Telefone</h3>
                <p className="mt-1 text-white/60">{BUSINESS.phoneDisplay}</p>
              </div>
            </a>

            <a
              href={`mailto:${BUSINESS.email}`}
              className="flex items-start gap-4 rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition-colors hover:border-brand-orange/30"
            >
              <div className="rounded-xl bg-brand-yellow/10 p-3 text-brand-yellow">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="font-display font-bold text-white">E-mail</h3>
                <p className="mt-1 text-white/60">{BUSINESS.email}</p>
              </div>
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/5">
            <iframe
              src="https://maps.google.com/maps?q=R.+Neusa+Gusso,+420+-+Campo+de+Santana,+Curitiba+-+PR&output=embed"
              title="Localização Studio 420"
              className="h-full min-h-[400px] w-full border-0 grayscale-[30%] invert-[90%] hue-rotate-180"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
