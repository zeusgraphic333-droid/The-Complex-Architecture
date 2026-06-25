/* ── App Constants ───────────────────────────────────────────── */

export const APP_NAME = 'Purify Center';
export const APP_DESCRIPTION = 'Secure Patient Portal';

/** HTMA reference ranges (mg%) — based on Trace Elements, Inc. standards */
export const HTMA_REFERENCE_RANGES: Record<string, { low: number; high: number; label: string }> = {
  calcium:    { low: 22, high: 97,   label: 'Calcium (Ca)' },
  magnesium:  { low: 3,  high: 11,   label: 'Magnesium (Mg)' },
  sodium:     { low: 12, high: 55,   label: 'Sodium (Na)' },
  potassium:  { low: 3,  high: 14,   label: 'Potassium (K)' },
  phosphorus: { low: 11, high: 20,   label: 'Phosphorus (P)' },
  zinc:       { low: 12, high: 20,   label: 'Zinc (Zn)' },
  copper:     { low: 1.5, high: 3.5, label: 'Copper (Cu)' },
  iron:       { low: 0.8, high: 2.5, label: 'Iron (Fe)' },
  manganese:  { low: 0.02, high: 0.08, label: 'Manganese (Mn)' },
  chromium:   { low: 0.02, high: 0.06, label: 'Chromium (Cr)' },
  selenium:   { low: 0.06, high: 0.13, label: 'Selenium (Se)' },
  molybdenum: { low: 0.001, high: 0.005, label: 'Molybdenum (Mo)' },
  lithium:    { low: 0.002, high: 0.01, label: 'Lithium (Li)' },
  cobalt:     { low: 0.001, high: 0.004, label: 'Cobalt (Co)' },
  boron:      { low: 0.3, high: 1.5, label: 'Boron (B)' },
};

/** Toxic metal upper limits (mg%) — any value above is flagged */
export const TOXIC_METAL_LIMITS: Record<string, { limit: number; label: string }> = {
  mercury:  { limit: 0.03,  label: 'Mercury (Hg)' },
  lead:     { limit: 0.6,   label: 'Lead (Pb)' },
  arsenic:  { limit: 0.04,  label: 'Arsenic (As)' },
  cadmium:  { limit: 0.03,  label: 'Cadmium (Cd)' },
  aluminum: { limit: 1.5,   label: 'Aluminum (Al)' },
  nickel:   { limit: 0.04,  label: 'Nickel (Ni)' },
  antimony: { limit: 0.04,  label: 'Antimony (Sb)' },
};

/** HTMA ideal ratios */
export const HTMA_IDEAL_RATIOS: Record<string, { ideal: number; label: string; description: string }> = {
  ratio_ca_mg: { ideal: 7.0,  label: 'Ca/Mg',  description: 'Blood sugar & nervous system balance' },
  ratio_na_k:  { ideal: 2.4,  label: 'Na/K',   description: 'Adrenal function & stress response' },
  ratio_zn_cu: { ideal: 8.0,  label: 'Zn/Cu',  description: 'Immune & endocrine balance' },
  ratio_ca_k:  { ideal: 4.2,  label: 'Ca/K',   description: 'Thyroid function indicator' },
};

/** Allergy severity interpretation */
export const ALLERGY_SEVERITY_MAP: Record<string, { label: string; color: string }> = {
  '0': { label: 'Negative',     color: 'var(--color-text-tertiary)' },
  '1': { label: 'Low',          color: 'var(--color-success)' },
  '2': { label: 'Moderate',     color: 'var(--color-warning)' },
  '3': { label: 'High',         color: '#EA580C' },
  '4': { label: 'Very High',    color: 'var(--color-danger)' },
  '5': { label: 'Ultra High',   color: '#991B1B' },
  '6': { label: 'Extremely High', color: '#7F1D1D' },
};

/** Appointment type display labels */
export const APPOINTMENT_TYPE_LABELS: Record<string, string> = {
  consultation: 'Initial Consultation',
  htma_review: 'HTMA Review',
  allergy_review: 'Allergy Panel Review',
  follow_up: 'Follow-up',
};

/** Navigation items */
export const NAV_ITEMS = [
  { path: '/portal',         label: 'Dashboard', icon: 'grid' },
  { path: '/portal/htma',    label: 'HTMA Results', icon: 'activity' },
  { path: '/portal/allergy', label: 'Allergy Panel', icon: 'shield' },
  { path: '/portal/booking', label: 'Appointments', icon: 'calendar' },
  { path: '/portal/profile', label: 'Profile', icon: 'user' },
] as const;
