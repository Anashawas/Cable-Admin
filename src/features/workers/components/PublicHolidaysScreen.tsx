import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  IconButton,
  MenuItem,
  Paper,
  Skeleton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import { useSnackbarStore } from "../../../stores";
import { getPublicHolidays, savePublicHolidays, type PublicHoliday } from "../services/attendance-service";

const thisYear = new Date().getFullYear();
const YEARS = [thisYear - 1, thisYear, thisYear + 1];

/** The year's public holidays: not counted against leave, and no one is expected at work. */
export default function PublicHolidaysScreen() {
  const { t } = useTranslation();
  const client = useQueryClient();
  const openSuccessSnackbar = useSnackbarStore((s) => s.openSuccessSnackbar);
  const openErrorSnackbar = useSnackbarStore((s) => s.openErrorSnackbar);

  const [year, setYear] = useState(thisYear);
  const [days, setDays] = useState<PublicHoliday[]>([]);
  const [dirty, setDirty] = useState(false);

  const query = useQuery({ queryKey: ["public-holidays", year], queryFn: () => getPublicHolidays(year) });

  useEffect(() => {
    if (query.data) {
      setDays(query.data.map((d) => ({ date: d.date.slice(0, 10), nameAr: d.nameAr, nameEn: d.nameEn })));
      setDirty(false);
    }
  }, [query.data]);

  const save = useMutation({
    mutationFn: () => savePublicHolidays(year, days.map((d) => ({ ...d, nameAr: d.nameAr.trim(), nameEn: d.nameEn.trim() }))),
    onSuccess: () => {
      openSuccessSnackbar({ message: t("workers@holidays.saved") });
      void client.invalidateQueries({ queryKey: ["public-holidays", year] });
    },
    onError: (err: any) =>
      openErrorSnackbar({ message: err?.response?.data?.detail || err?.response?.data?.title || err?.message || t("loadingFailed") }),
  });

  const update = (index: number, patch: Partial<PublicHoliday>) => {
    setDays((list) => list.map((d, i) => (i === index ? { ...d, ...patch } : d)));
    setDirty(true);
  };

  const inYear = (d: PublicHoliday) => d.date.startsWith(`${year}-`);
  const valid = days.every((d) => inYear(d) && d.nameAr.trim() && d.nameEn.trim());

  return (
    <Box sx={{ p: 3, maxWidth: 860 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
        <Typography variant="h5" fontWeight={800}>{t("workers@holidays.title")}</Typography>
        <TextField select size="small" value={year} onChange={(e) => setYear(Number(e.target.value))} sx={{ width: 110 }}>
          {YEARS.map((y) => <MenuItem key={y} value={y}>{y}</MenuItem>)}
        </TextField>
      </Stack>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>{t("workers@holidays.hint")}</Typography>

      {query.isLoading ? (
        <Skeleton variant="rounded" height={220} />
      ) : query.isError ? (
        <Alert severity="error">{t("loadingFailed")}</Alert>
      ) : (
        <Stack spacing={1.5}>
          {days.length === 0 && <Typography variant="body2" color="text.secondary">{t("workers@holidays.none")}</Typography>}

          {days.map((d, i) => (
            <Paper key={i} variant="outlined" sx={{ p: 1.5, borderRadius: 2 }}>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} alignItems={{ sm: "center" }}>
                <TextField size="small" type="date" label={t("workers@holidays.date")} value={d.date} error={Boolean(d.date) && !inYear(d)}
                  onChange={(e) => update(i, { date: e.target.value })} InputLabelProps={{ shrink: true }} inputProps={{ dir: "ltr" }} sx={{ minWidth: 160 }} />
                <TextField size="small" label={t("workers@holidays.nameAr")} value={d.nameAr} onChange={(e) => update(i, { nameAr: e.target.value })} fullWidth />
                <TextField size="small" label={t("workers@holidays.nameEn")} value={d.nameEn} onChange={(e) => update(i, { nameEn: e.target.value })} fullWidth inputProps={{ dir: "ltr" }} />
                <IconButton color="error" onClick={() => { setDays((list) => list.filter((_, n) => n !== i)); setDirty(true); }}>
                  <DeleteIcon />
                </IconButton>
              </Stack>
            </Paper>
          ))}

          <Stack direction="row" justifyContent="space-between">
            <Button startIcon={<AddIcon />} onClick={() => { setDays((list) => [...list, { date: "", nameAr: "", nameEn: "" }]); setDirty(true); }}>
              {t("workers@holidays.add")}
            </Button>
            <Button variant="contained" disabled={!dirty || !valid || save.isPending} onClick={() => save.mutate()}
              startIcon={save.isPending ? <CircularProgress size={16} color="inherit" /> : undefined}>
              {t("workers@holidays.save")}
            </Button>
          </Stack>
        </Stack>
      )}
    </Box>
  );
}
