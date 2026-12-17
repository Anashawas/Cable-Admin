import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getAdminSessions } from "../services/ocpp-service";
import { OCPP_QUERY_KEY } from "../utils/live-events";
import { parseAdminSessionsPage, toExclusiveDay, type AdminSessionsTotals, type DayRange, type PaymentSession } from "../utils/payments";

const STALE_MS = 60_000;
/** The endpoint answers a whole period in one response; pages only as a safety net. */
const MAX_PAGES = 50;
/** Server default is 20; 200 keeps a busy month in one round trip (dev-verified). */
const PAGE_SIZE = 200;

export interface AdminSessionsResult {
  items: PaymentSession[];
  /** The endpoint's own totals over everything matched, when it sent them. */
  totals: AdminSessionsTotals | null;
}

/**
 * Every session of every station in the period, in one call:
 * GET api/admin/ocpp/sessions?from&to — Jordan time, `to` exclusive, so the
 * inclusive DayRange's `to` is sent as the next day. Station and charger
 * narrowing stays client-side (the full range is cached once and reused).
 * Keys sit under "payments", which no live event invalidates.
 */
export function useAdminSessionsInRange(range: DayRange, enabled: boolean) {
  return useQuery<AdminSessionsResult>({
    queryKey: [...OCPP_QUERY_KEY, "payments", "sessions", range.from, range.to],
    enabled,
    staleTime: STALE_MS,
    queryFn: async ({ signal }): Promise<AdminSessionsResult> => {
      const params = { from: range.from, to: toExclusiveDay(range.to), pageSize: PAGE_SIZE };
      const items: PaymentSession[] = [];
      let totals: AdminSessionsTotals | null = null;
      for (let page = 1; page <= MAX_PAGES; page++) {
        const res = parseAdminSessionsPage(await getAdminSessions(page === 1 ? params : { ...params, page }, signal));
        items.push(...res.items);
        totals ??= res.totals;
        if (!res.hasNextPage) break;
      }
      return { items, totals };
    },
  });
}

/** Drops the cached sessions so a refresh really reloads them. */
export function useRefreshPayments() {
  const qc = useQueryClient();
  return () => qc.invalidateQueries({ queryKey: [...OCPP_QUERY_KEY, "payments"] });
}
