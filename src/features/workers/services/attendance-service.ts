import { server } from "../../../lib/@axios";
import type { WorkerProviderType } from "../types/api";

export interface PublicHoliday {
  id?: number;
  date: string;
  nameAr: string;
  nameEn: string;
}

export interface SupportAttendanceDay {
  id: number | null;
  providerManagerId: number;
  workerName: string;
  workDate: string;
  status: string;
  firstInAt: string | null;
  lastOutAt: string | null;
  minutesWorked: number;
}

export interface SupportLeave {
  id: number;
  workerName: string;
  kind: string;
  fromDate: string;
  toDate: string;
  daysCounted: number;
  status: string;
  reason: string | null;
}

interface ProviderKey {
  providerType: WorkerProviderType;
  providerId: number;
}

/** GET /api/public-holidays?year= */
export const getPublicHolidays = async (year: number): Promise<PublicHoliday[]> => {
  const { data } = await server.get<PublicHoliday[]>("/api/public-holidays", { params: { year } });
  return Array.isArray(data) ? data : [];
};

/** PUT /api/admin/public-holidays — replaces the whole year. */
export const savePublicHolidays = async (year: number, days: PublicHoliday[]): Promise<void> => {
  await server.put("/api/admin/public-holidays", { year, days });
};

/** PATCH /api/admin/workers/{id}/phone — 409 PHONE_IN_USE when taken; ends the worker's sessions. */
export const changeWorkerPhone = async (providerManagerId: number, phone: string): Promise<void> => {
  await server.patch(`/api/admin/workers/${providerManagerId}/phone`, { phone });
};

/** GET /api/attendance — the owner endpoint, which also accepts admins. */
export const getSupportAttendance = async (key: ProviderKey, from: string, to: string): Promise<SupportAttendanceDay[]> => {
  const { data } = await server.get<{ days: SupportAttendanceDay[] }>("/api/attendance", { params: { ...key, from, to } });
  return data?.days ?? [];
};

/** GET /api/leave — the owner endpoint, which also accepts admins. */
export const getSupportLeave = async (key: ProviderKey): Promise<SupportLeave[]> => {
  const { data } = await server.get<SupportLeave[]>("/api/leave", { params: key });
  return Array.isArray(data) ? data : [];
};
