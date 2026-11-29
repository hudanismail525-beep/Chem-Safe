export type GhsCode =
  | 'GHS01'
  | 'GHS02'
  | 'GHS03'
  | 'GHS05'
  | 'GHS06'
  | 'GHS07'
  | 'GHS08'
  | 'GHS09'
  | 'Non-GHS';

export type PhysicalForm =
  | 'Cairan / Larutan'
  | 'Padatan / Serbuk'
  | 'Logam / Padatan Reaktif'
  | 'Alat Bantu & Indikator';

export interface GhsCategory {
  code: GhsCode;
  name: string;
  englishName: string;
  shortDescription: string;
  pdfCountNote?: string;
  accentHex: string;
  badgeBgClass: string;
  badgeTextClass: string;
  badgeBorderClass: string;
  primaryRisk: string;
  focusEmergency: string;
  mandatoryPrevention: string[];
  emergencySteps: {
    skinEye: string;
    inhalationIngestion: string;
    fireExplosionSpill: string;
  };
  firstAidGeneral: string;
  secondaryExplosionNote?: string;
  verificationNote: string;
}

export interface SdsDocumentInfo {
  available: boolean;
  sourceLabel: string;
  referencePdfUrl: string;
  individualSdsStatus: string;
}

export interface ChemicalSafetyInfo {
  hazardClassification: string;
  potentialHazards: string;
  preventiveMeasures: string;
  ppeRequired: string;
  handlingAndStorage: string;
  firstAid: {
    skinContact: string;
    eyeContact: string;
    inhalation: string;
    ingestion: string;
  };
  spillHandling: string;
  fireHandling: string;
}

/**
 * Designed for direct 1:1 mapping to Supabase relational tables:
 * - chemicals (id, name, formula, concentration_form, physical_form, cas_number, ...)
 * - chemical_ghs (chemical_id, ghs_code)
 * - chemical_safety_profiles (chemical_id, ...)
 * - sds_documents (chemical_id, ...)
 */
export interface ChemicalProduct {
  id: string;
  qrCodeId: string;
  name: string;
  formula: string;
  casNumber: string | null;
  concentrationOrForm: string;
  physicalForm: PhysicalForm;
  ghsCodes: GhsCode[];
  shortHazardSummary: string;
  chronicDetailNote?: string;
  conditionalReactionNote?: string;
  needsVerification: boolean;
  verificationReason?: string;
  isCommonlyUsed?: boolean;
  safety: ChemicalSafetyInfo;
  sds: SdsDocumentInfo;
}
