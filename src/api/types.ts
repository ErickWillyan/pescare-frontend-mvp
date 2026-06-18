export interface Species {
  id: number;
  scientific_name: string | null;
  main_name: string | null;
  description: string | null;
  is_active: boolean | null;
  fk_target_group_id: number | null;
}

export interface TargetGroup {
  id: number;
  name: string | null;
  is_active: boolean | null;
}

export interface FishingMethod {
  id: number;
  name: string | null;
  is_active: boolean | null;
}

export interface TypeLocation {
  id: number;
  name: string | null;
  is_active: boolean | null;
}

export interface BuyerType {
  id: number;
  name: string | null;
  is_active: boolean | null;
}

export interface Municipality {
  ibge_code: string;
  name: string | null;
  uf: string | null;
}

export interface FishingRecordSpeciesPayload {
  fk_species_id: number;
  quantity: number;
  unit_measure: string;
  unit_value: number;
  commercialized: boolean;
}

export interface CreateFishingRecordPayload {
  fishing_date: string;
  start_time: string;
  return_time: string;
  operating_cost?: number;
  fk_type_location_id: number;
  fk_fishing_method_id: number;
  fk_municipality_ibge_code: string;
  species: FishingRecordSpeciesPayload[];
  target_group_ids: number[];
  commercialization?: {
    commercialization_date: string;
    fk_municipality_ibge_code: string;
    total_value: number;
    buyer_type_ids: number[];
  };
}

export interface SaveDraftPayload {
  fishing_date?: string;
  start_time?: string;
  return_time?: string;
  operating_cost?: number;
  fk_type_location_id?: number;
  fk_fishing_method_id?: number;
  fk_municipality_ibge_code?: string;
  species?: FishingRecordSpeciesPayload[];
  target_group_ids?: number[];
  commercialization?: {
    commercialization_date?: string;
    fk_municipality_ibge_code?: string;
    total_value?: number;
    buyer_type_ids?: number[];
  };
}

export interface UpdateRecordPayload extends SaveDraftPayload {
  finalize?: boolean;
}

export interface FishingRecordSpeciesSummary {
  id: number;
  quantity: number | null;
  unit_measure: string | null;
  unit_value: number | null;
  commercialized: boolean | null;
  species: Species;
}

export interface FishingRecordTargetGroupSummary {
  id: number;
  target_group: TargetGroup;
}

export interface CommercializationBuyerSummary {
  id: number;
  buyer_type: BuyerType;
}

export interface CommercializationSummary {
  id: number;
  commercialization_date: string | null;
  total_value: number | null;
  commercialization_buyers: CommercializationBuyerSummary[];
}

export interface FishingRecord {
  id: number;
  fishing_date: string;
  start_time: string;
  return_time: string;
  operating_cost: number | null;
  status: string | null;
  type_location: TypeLocation | null;
  fishing_method: FishingMethod | null;
  municipality: Municipality | null;
  fishing_record_species: FishingRecordSpeciesSummary[];
  fishing_record_target_groups: FishingRecordTargetGroupSummary[];
  commercializations: CommercializationSummary[];
}
