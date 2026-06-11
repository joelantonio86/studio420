import {
  addDays,
  format,
  isBefore,
  parse,
  setHours,
  setMinutes,
  startOfDay,
} from "date-fns";
import { ptBR } from "date-fns/locale";
import { BUSINESS_HOURS, SLOT_INTERVAL_MINUTES } from "./constants";
import type { DayAvailability, TimeSlot } from "./types";

const DAY_KEYS = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
] as const;

function getDayKey(date: Date) {
  return DAY_KEYS[date.getDay()];
}

function parseTime(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  return { hours, minutes };
}

function generateSlotsForDate(date: Date): TimeSlot[] {
  const dayKey = getDayKey(date);
  const hours = BUSINESS_HOURS[dayKey];

  if (!hours.enabled) return [];

  const { hours: openH, minutes: openM } = parseTime(hours.open);
  const { hours: closeH, minutes: closeM } = parseTime(hours.close);

  let current = setMinutes(setHours(startOfDay(date), openH), openM);
  const end = setMinutes(setHours(startOfDay(date), closeH), closeM);
  const now = new Date();
  const slots: TimeSlot[] = [];

  while (isBefore(current, end)) {
    const timeStr = format(current, "HH:mm");
    const isPast = isBefore(current, now);
    slots.push({ time: timeStr, available: !isPast });
    current = new Date(current.getTime() + SLOT_INTERVAL_MINUTES * 60_000);
  }

  return slots;
}

export function getAvailability(daysAhead = 14): DayAvailability[] {
  const result: DayAvailability[] = [];
  const today = startOfDay(new Date());

  for (let i = 0; i < daysAhead; i++) {
    const date = addDays(today, i);
    const dayKey = getDayKey(date);
    if (!BUSINESS_HOURS[dayKey].enabled) continue;

    result.push({
      date: format(date, "yyyy-MM-dd"),
      dayName: format(date, "EEEE, dd 'de' MMMM", { locale: ptBR }),
      slots: generateSlotsForDate(date),
    });
  }

  return result;
}

export function formatBookingWhatsAppMessage(data: {
  clientName: string;
  serviceName: string;
  date: string;
  time: string;
  notes?: string;
}) {
  const dateFormatted = format(
    parse(data.date, "yyyy-MM-dd", new Date()),
    "dd/MM/yyyy (EEEE)",
    { locale: ptBR }
  );

  let message = `Olá! Gostaria de agendar um horário:\n\n`;
  message += `📋 *Nome:* ${data.clientName}\n`;
  message += `✂️ *Serviço:* ${data.serviceName}\n`;
  message += `📅 *Data:* ${dateFormatted}\n`;
  message += `🕐 *Horário:* ${data.time}\n`;
  if (data.notes) message += `📝 *Observações:* ${data.notes}\n`;
  message += `\nAguardo confirmação. Obrigado!`;

  return encodeURIComponent(message);
}
