// Mirror of backend src/types/index.ts — exact contract that the API returns
// Keep in sync with the backend types when fields are added/removed

export type ExpertCategory =
  | "Tech"
  | "Finance"
  | "Health"
  | "Legal"
  | "Marketing"
  | "Other";

export type BookingStatus = "pending" | "confirmed" | "completed";

export interface ISlot {
  date: string; // YYYY-MM-DD UTC
  time: string; // HH:MM 24-hour UTC
  isBooked: boolean;
  _id?: string;
}

export interface Expert {
  _id: string;
  name: string;
  category: ExpertCategory;
  experience: number;
  rating: number;
  bio?: string;
  avatar?: string;
  availableSlots: ISlot[];
  createdAt: string;
  updatedAt: string;
}

// Listing payload omits availableSlots to keep the response small (server selects them out)
export type ExpertListItem = Omit<Expert, "availableSlots"> & {
  availableSlots?: ISlot[];
};

export interface Booking {
  _id: string;
  expertId: string | { _id: string; name: string; category: ExpertCategory; avatar?: string };
  idempotencyKey: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  timeSlot: string;
  notes?: string;
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  pagination?: PaginationMeta;
}

// Socket.io event payloads — typed to match the backend exactly
export interface ServerToClientEvents {
  "slot:booked": (payload: { expertId: string; date: string; timeSlot: string }) => void;
}

export interface ClientToServerEvents {
  "join:expert": (expertId: string) => void;
  "leave:expert": (expertId: string) => void;
}

export interface CreateBookingPayload {
  expertId: string;
  idempotencyKey: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  timeSlot: string;
  notes?: string;
}
