/* ============================================================
   Purify Center — Database Types
   Auto-generated style type definitions for Supabase tables
   ============================================================ */

export type UserRole = 'patient' | 'practitioner' | 'admin';
export type AllergyTestType = 'IgE' | 'IgG';
export type SeverityClass = '0' | '1' | '2' | '3' | '4' | '5' | '6';
export type BookingStatus = 'available' | 'booked' | 'completed' | 'cancelled';
export type AppointmentType = 'consultation' | 'htma_review' | 'allergy_review' | 'follow_up';
export type OxidationRate = 'fast' | 'slow' | 'mixed';

/* ── Row Types ──────────────────────────────────────────────── */

export interface Profile {
  id: string;
  role: UserRole;
  full_name: string;
  date_of_birth: string | null;
  phone: string | null;
  avatar_url: string | null;
  medical_history_encrypted: string | null;
  created_at: string;
  updated_at: string;
}

export interface PractitionerPatient {
  practitioner_id: string;
  patient_id: string;
  assigned_at: string;
}

export interface HTMAResult {
  id: string;
  patient_id: string;
  lab_id: string | null;
  collection_date: string;
  report_date: string | null;

  /* Nutritional Elements (mg%) */
  calcium: number | null;
  magnesium: number | null;
  sodium: number | null;
  potassium: number | null;
  phosphorus: number | null;
  zinc: number | null;
  copper: number | null;
  iron: number | null;
  manganese: number | null;
  chromium: number | null;
  selenium: number | null;
  molybdenum: number | null;
  lithium: number | null;
  cobalt: number | null;
  boron: number | null;

  /* Toxic Metals (mg%) */
  mercury: number | null;
  lead: number | null;
  arsenic: number | null;
  cadmium: number | null;
  aluminum: number | null;
  nickel: number | null;
  antimony: number | null;

  /* Computed Ratios */
  ratio_ca_mg: number | null;
  ratio_na_k: number | null;
  ratio_zn_cu: number | null;
  ratio_ca_k: number | null;

  oxidation_rate: OxidationRate | null;
  practitioner_notes: string | null;
  created_at: string;
}

export interface AllergyPanel {
  id: string;
  patient_id: string;
  test_type: AllergyTestType;
  lab_id: string | null;
  collection_date: string;
  report_date: string | null;
  total_ige: number | null;
  methodology: string;
  created_at: string;
}

export interface AllergyResult {
  id: string;
  panel_id: string;
  allergen_name: string;
  allergen_code: string | null;
  allergen_category: string;
  value: number;
  unit: string;
  severity: SeverityClass;
  reference_range_low: number;
  reference_range_high: number | null;
  interpretation: string | null;
  clinical_notes: string | null;
}

export interface BookingSlot {
  id: string;
  practitioner_id: string;
  start_time: string;
  end_time: string;
  appointment_type: AppointmentType;
  status: BookingStatus;
  patient_id: string | null;
  notes: string | null;
  created_at: string;
}

/* ── Database Interface (for Supabase client typing) ────────── */

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Omit<Profile, 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Profile, 'id' | 'created_at'>>;
      };
      practitioner_patients: {
        Row: PractitionerPatient;
        Insert: Omit<PractitionerPatient, 'assigned_at'>;
        Update: never;
      };
      htma_results: {
        Row: HTMAResult;
        Insert: Omit<HTMAResult, 'id' | 'created_at' | 'ratio_ca_mg' | 'ratio_na_k' | 'ratio_zn_cu' | 'ratio_ca_k'>;
        Update: Partial<Omit<HTMAResult, 'id' | 'created_at' | 'ratio_ca_mg' | 'ratio_na_k' | 'ratio_zn_cu' | 'ratio_ca_k'>>;
      };
      allergy_panels: {
        Row: AllergyPanel;
        Insert: Omit<AllergyPanel, 'id' | 'created_at'>;
        Update: Partial<Omit<AllergyPanel, 'id' | 'created_at'>>;
      };
      allergy_results: {
        Row: AllergyResult;
        Insert: Omit<AllergyResult, 'id'>;
        Update: Partial<Omit<AllergyResult, 'id'>>;
      };
      booking_slots: {
        Row: BookingSlot;
        Insert: Omit<BookingSlot, 'id' | 'created_at'>;
        Update: Partial<Omit<BookingSlot, 'id' | 'created_at'>>;
      };
    };
    Enums: {
      user_role: UserRole;
      allergy_test_type: AllergyTestType;
      severity_class: SeverityClass;
      booking_status: BookingStatus;
      appointment_type: AppointmentType;
      oxidation_rate: OxidationRate;
    };
  };
}
