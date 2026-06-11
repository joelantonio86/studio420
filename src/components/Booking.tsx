"use client";

import { useMemo, useState } from "react";
import { format, parse } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Calendar, CheckCircle, Clock, MessageCircle } from "lucide-react";
import { BUSINESS, SERVICES } from "@/lib/constants";
import { formatBookingWhatsAppMessage, getAvailability } from "@/lib/booking";
import { SectionTitle } from "./SectionTitle";

type Step = "service" | "datetime" | "details";

export function Booking() {
  const [step, setStep] = useState<Step>("service");
  const [submitted, setSubmitted] = useState(false);

  const [selectedService, setSelectedService] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [notes, setNotes] = useState("");

  const availability = useMemo(() => getAvailability(14), []);
  const service = SERVICES.find((s) => s.id === selectedService);
  const selectedDay = availability.find((d) => d.date === selectedDate);

  function handleSubmit() {
    if (!service || !selectedDate || !selectedTime || !clientName || !clientPhone)
      return;

    const whatsappMsg = formatBookingWhatsAppMessage({
      clientName,
      serviceName: service.title,
      date: selectedDate,
      time: selectedTime,
      notes,
    });

    setSubmitted(true);
    window.open(`${BUSINESS.whatsapp}?text=${whatsappMsg}`, "_blank");
  }

  if (submitted) {
    return (
      <section id="agendamento" className="relative py-24">
        <div className="mx-auto max-w-lg px-4 text-center sm:px-6">
          <CheckCircle className="mx-auto text-brand-yellow" size={64} />
          <h2 className="mt-6 font-display text-3xl font-bold text-white">
            Mensagem enviada!
          </h2>
          <p className="mt-4 text-white/60">
            O WhatsApp foi aberto com os dados do agendamento. Aguarde a
            confirmação do Studio 420.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setStep("service");
              setSelectedService("");
              setSelectedDate("");
              setSelectedTime("");
              setClientName("");
              setClientPhone("");
              setClientEmail("");
              setNotes("");
            }}
            className="mt-8 rounded-full border border-white/20 px-8 py-3 text-white hover:bg-white/5"
          >
            Novo agendamento
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="agendamento" className="relative py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-yellow/[0.02] via-transparent to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="Agendamento"
          title="Reserve seu horário"
          subtitle="Escolha o serviço, data e horário. A confirmação é feita via WhatsApp — sistema completo em breve."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="mb-6 flex gap-2">
              {(["service", "datetime", "details"] as const).map((s, i) => (
                <div
                  key={s}
                  className={`flex h-1 flex-1 rounded-full transition-colors ${
                    (["service", "datetime", "details"].indexOf(step) >= i)
                      ? "bg-brand-yellow"
                      : "bg-white/10"
                  }`}
                />
              ))}
            </div>

            <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 sm:p-8">
              {step === "service" && (
                <div className="space-y-4">
                  <h3 className="font-display text-lg font-bold text-white">
                    1. Escolha o serviço
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {SERVICES.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSelectedService(s.id)}
                        className={`rounded-xl border p-4 text-left transition-all ${
                          selectedService === s.id
                            ? "border-brand-yellow bg-brand-yellow/10"
                            : "border-white/10 hover:border-white/20"
                        }`}
                      >
                        <span className="font-semibold text-white">{s.title}</span>
                        <p className="mt-1 text-xs text-white/50">
                          {s.duration} min · {s.price}
                        </p>
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    disabled={!selectedService}
                    onClick={() => setStep("datetime")}
                    className="mt-4 w-full rounded-full bg-brand-yellow py-3 font-semibold text-black disabled:opacity-40"
                  >
                    Continuar
                  </button>
                </div>
              )}

              {step === "datetime" && (
                <div className="space-y-4">
                  <h3 className="font-display text-lg font-bold text-white">
                    2. Escolha data e horário
                  </h3>

                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {availability.map((day) => (
                      <button
                        key={day.date}
                        type="button"
                        onClick={() => {
                          setSelectedDate(day.date);
                          setSelectedTime("");
                        }}
                        className={`shrink-0 rounded-xl border px-4 py-3 text-center transition-all ${
                          selectedDate === day.date
                            ? "border-brand-yellow bg-brand-yellow/10"
                            : "border-white/10 hover:border-white/20"
                        }`}
                      >
                        <span className="block text-xs text-white/50 capitalize">
                          {format(parse(day.date, "yyyy-MM-dd", new Date()), "EEE", {
                            locale: ptBR,
                          })}
                        </span>
                        <span className="block text-lg font-bold text-white">
                          {format(parse(day.date, "yyyy-MM-dd", new Date()), "dd")}
                        </span>
                        <span className="block text-xs text-white/50 capitalize">
                          {format(parse(day.date, "yyyy-MM-dd", new Date()), "MMM", {
                            locale: ptBR,
                          })}
                        </span>
                      </button>
                    ))}
                  </div>

                  {selectedDay && (
                    <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
                      {selectedDay.slots.map((slot) => (
                        <button
                          key={slot.time}
                          type="button"
                          disabled={!slot.available}
                          onClick={() => setSelectedTime(slot.time)}
                          className={`rounded-lg border py-2 text-sm transition-all ${
                            selectedTime === slot.time
                              ? "border-brand-yellow bg-brand-yellow/10 text-brand-yellow"
                              : slot.available
                                ? "border-white/10 text-white hover:border-white/20"
                                : "border-white/5 text-white/20 line-through"
                          }`}
                        >
                          {slot.time}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setStep("service")}
                      className="flex-1 rounded-full border border-white/20 py-3 text-white"
                    >
                      Voltar
                    </button>
                    <button
                      type="button"
                      disabled={!selectedDate || !selectedTime}
                      onClick={() => setStep("details")}
                      className="flex-1 rounded-full bg-brand-yellow py-3 font-semibold text-black disabled:opacity-40"
                    >
                      Continuar
                    </button>
                  </div>
                </div>
              )}

              {step === "details" && (
                <div className="space-y-4">
                  <h3 className="font-display text-lg font-bold text-white">
                    3. Seus dados
                  </h3>

                  <div className="rounded-xl border border-brand-yellow/20 bg-brand-yellow/5 p-4 text-sm">
                    <div className="flex items-center gap-2 text-brand-yellow">
                      <Calendar size={16} />
                      {service?.title}
                    </div>
                    <div className="mt-1 flex items-center gap-2 text-white/70">
                      <Clock size={16} />
                      {selectedDate &&
                        format(
                          parse(selectedDate, "yyyy-MM-dd", new Date()),
                          "dd/MM/yyyy (EEEE)",
                          { locale: ptBR }
                        )}{" "}
                      às {selectedTime}
                    </div>
                  </div>

                  <input
                    type="text"
                    placeholder="Seu nome *"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white placeholder:text-white/30 focus:border-brand-yellow/50 focus:outline-none"
                  />
                  <input
                    type="tel"
                    placeholder="WhatsApp (com DDD) *"
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white placeholder:text-white/30 focus:border-brand-yellow/50 focus:outline-none"
                  />
                  <input
                    type="email"
                    placeholder="E-mail (opcional)"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white placeholder:text-white/30 focus:border-brand-yellow/50 focus:outline-none"
                  />
                  <textarea
                    placeholder="Observações (opcional)"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                    className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white placeholder:text-white/30 focus:border-brand-yellow/50 focus:outline-none"
                  />

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setStep("datetime")}
                      className="flex-1 rounded-full border border-white/20 py-3 text-white"
                    >
                      Voltar
                    </button>
                    <button
                      type="button"
                      disabled={!clientName || !clientPhone}
                      onClick={handleSubmit}
                      className="flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-yellow py-3 font-semibold text-black disabled:opacity-40"
                    >
                      <MessageCircle size={18} />
                      Enviar via WhatsApp
                    </button>
                  </div>

                  <p className="text-center text-xs text-white/40">
                    Versão esqueleto — confirmação manual pelo WhatsApp.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="sticky top-24 rounded-2xl border border-white/5 bg-white/[0.02] p-6">
              <h3 className="font-display text-sm font-bold tracking-wider text-brand-yellow">
                COMO FUNCIONA
              </h3>
              <ol className="mt-4 space-y-3 text-sm text-white/60">
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-yellow/20 text-xs font-bold text-brand-yellow">
                    1
                  </span>
                  Escolha serviço, data e horário
                </li>
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-yellow/20 text-xs font-bold text-brand-yellow">
                    2
                  </span>
                  Envie a solicitação via WhatsApp
                </li>
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-yellow/20 text-xs font-bold text-brand-yellow">
                    3
                  </span>
                  Aguarde confirmação do profissional
                </li>
              </ol>
              <p className="mt-6 rounded-xl border border-brand-orange/20 bg-brand-orange/5 p-4 text-xs text-white/50">
                O sistema completo de agendamento com aprovação e Google Calendar
                será configurado em uma próxima etapa.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
