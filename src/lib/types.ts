export type BookingStatus = "pending" | "approved" | "rejected" | "cancelled";

export interface BookingRequest {
  id: string;
  clientName: string;
  clientPhone: string;
  clientEmail?: string;
  serviceId: string;
  serviceName: string;
  date: string;
  time: string;
  duration: number;
  notes?: string;
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
  googleEventId?: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface DayAvailability {
  date: string;
  dayName: string;
  slots: TimeSlot[];
}
