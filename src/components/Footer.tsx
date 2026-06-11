import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="flex flex-col items-center gap-4 md:items-start">
            <Image
              src="/logo.png"
              alt={BUSINESS.name}
              width={64}
              height={64}
              className="rounded-full"
            />
            <p className="text-center text-sm text-white/60 md:text-left">
              Barbearia e salão unissex com atendimento personalizado.
              <br />
              Somente com agendamento.
            </p>
          </div>

          <div className="space-y-3 text-center md:text-left">
            <h3 className="font-display text-sm font-bold tracking-wider text-brand-yellow">
              CONTATO
            </h3>
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 text-sm text-white/70 hover:text-white md:justify-start"
            >
              <MapPin size={16} className="shrink-0 text-brand-orange" />
              <span>
                {BUSINESS.address}
                <br />
                {BUSINESS.city}
              </span>
            </a>
            <a
              href={`tel:${BUSINESS.phone}`}
              className="flex items-center justify-center gap-2 text-sm text-white/70 hover:text-white md:justify-start"
            >
              <Phone size={16} className="shrink-0 text-brand-orange" />
              {BUSINESS.phoneDisplay}
            </a>
            <a
              href={`mailto:${BUSINESS.email}`}
              className="flex items-center justify-center gap-2 text-sm text-white/70 hover:text-white md:justify-start"
            >
              <Mail size={16} className="shrink-0 text-brand-orange" />
              {BUSINESS.email}
            </a>
          </div>

          <div className="space-y-3 text-center md:text-left">
            <h3 className="font-display text-sm font-bold tracking-wider text-brand-yellow">
              REDES SOCIAIS
            </h3>
            <div className="flex justify-center gap-4 md:justify-start">
              <a
                href={BUSINESS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm text-white/70 transition-colors hover:border-brand-orange/50 hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
                Instagram
              </a>
              <a
                href={BUSINESS.threads}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm text-white/70 transition-colors hover:border-brand-orange/50 hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" aria-hidden="true">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 2.4c5.302 0 9.6 4.298 9.6 9.6S17.302 21.6 12 21.6 2.4 17.302 2.4 12 6.698 2.4 12 2.4z" />
                </svg>
                Threads
              </a>
            </div>
            <Link
              href="#agendamento"
              className="inline-block rounded-full bg-brand-yellow px-6 py-2.5 text-sm font-semibold text-black transition-all hover:shadow-[0_0_20px_rgba(255,215,0,0.3)]"
            >
              Agendar Horário
            </Link>
          </div>
        </div>

        <div className="mt-10 border-t border-white/5 pt-6 text-center text-xs text-white/40">
          © {new Date().getFullYear()} {BUSINESS.name}. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
