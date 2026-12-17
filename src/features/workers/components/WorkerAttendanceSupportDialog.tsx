import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import {
  Alert,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Skeleton,
  Stack,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tabs,
  TextField,
} from "@mui/material";
import { getSupportAttendance, getSupportLeave } from "../services/attendance-service";
import type { WorkerProviderType } from "../types/api";

interface Props {
  open: boolean;
  onClose: () => void;
  providerType: WorkerProviderType;
  providerId: number;
}

const today = () => new Date().toISOString().slice(0, 10);
const monthStart = () => `${today().slice(0, 8)}01`;
const clock = (v: string | null) => (v && v.length >= 16 ? v.slice(11, 16) : "—");

/** Read-only support view of a station's attendance and leave. */
export default function WorkerAttendanceSupportDialog({ open, onClose, providerType, providerId }: Props) {
  const { t } = useTranslation();
  const [tab, setTab] = useState(0);
  const [from, setFrom] = useState(monthStart);
  const [to, setTo] = useState(today);
  const key = { providerType, providerId };

  const days = useQuery({
    queryKey: ["support-attendance", key, from, to],
    queryFn: () => getSupportAttendance(key, from, to),
    enabled: open && tab === 0,
    retry: false,
  });
  const leave = useQuery({
    queryKey: ["support-leave", key],
    queryFn: () => getSupportLeave(key),
    enabled: open && tab === 1,
    retry: false,
  });
  const active = tab === 0 ? days : leave;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ fontWeight: 800 }}>{t("workers@support.title")}</DialogTitle>
      <DialogContent dividers>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2 }}>
          <Tab label={t("workers@support.attendance")} />
          <Tab label={t("workers@support.leave")} />
        </Tabs>

        {tab === 0 && (
          <Stack direction="row" spacing={1.5} sx={{ mb: 2 }}>
            <TextField size="small" type="date" label={t("workers@support.from")} value={from} onChange={(e) => setFrom(e.target.value)} InputLabelProps={{ shrink: true }} />
            <TextField size="small" type="date" label={t("workers@support.to")} value={to} onChange={(e) => setTo(e.target.value)} InputLabelProps={{ shrink: true }} />
          </Stack>
        )}

        {active.isLoading ? (
          <Skeleton variant="rounded" height={200} />
        ) : active.isError ? (
          <Alert severity="error">{(active.error as any)?.response?.data?.detail || t("loadingFailed")}</Alert>
        ) : (
          <TableContainer>
            {tab === 0 ? (
              <Table size="small">
                <TableHead>
                  <TableRow>
                    {["date", "worker", "status", "in", "out", "minutes"].map((c) => <TableCell key={c}>{t(`workers@support.${c}`)}</TableCell>)}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {(days.data ?? []).map((d) => (
                    <TableRow key={`${d.providerManagerId}-${d.workDate}`}>
                      <TableCell dir="ltr">{d.workDate}</TableCell>
                      <TableCell>{d.workerName}</TableCell>
                      <TableCell><Chip size="small" label={d.status} /></TableCell>
                      <TableCell dir="ltr">{clock(d.firstInAt)}</TableCell>
                      <TableCell dir="ltr">{clock(d.lastOutAt)}</TableCell>
                      <TableCell>{d.minutesWorked}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <Table size="small">
                <TableHead>
                  <TableRow>
                    {["worker", "kind", "from", "to", "days", "status"].map((c) => <TableCell key={c}>{t(`workers@support.${c}`)}</TableCell>)}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {(leave.data ?? []).map((l) => (
                    <TableRow key={l.id}>
                      <TableCell>{l.workerName}</TableCell>
                      <TableCell>{l.kind}</TableCell>
                      <TableCell dir="ltr">{l.fromDate.slice(0, 10)}</TableCell>
                      <TableCell dir="ltr">{l.toDate.slice(0, 10)}</TableCell>
                      <TableCell>{l.daysCounted}</TableCell>
                      <TableCell><Chip size="small" label={l.status} /></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </TableContainer>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button color="inherit" onClick={onClose}>{t("close")}</Button>
      </DialogActions>
    </Dialog>
  );
}
