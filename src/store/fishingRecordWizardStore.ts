import { create } from "zustand";

import {
  BasicInfoFormData,
  LocationFormData,
  SpeciesCaughtFormData,
} from "@/schemas/fishingRecordSchema";
import { FishingRecord } from "@/api/types";
import { formatTime, isoToDateInput } from "@/utils/dateTime";

interface CommercializationState {
  had_commercialization: boolean;
  fk_municipality_ibge_code?: string;
  total_value?: number;
  buyer_type_ids: number[];
}

interface FishingRecordWizardState {
  draftId?: number;
  basicInfo?: BasicInfoFormData;
  location?: LocationFormData;
  species: SpeciesCaughtFormData[];
  target_group_ids: number[];
  commercialization: CommercializationState;

  setDraftId: (id: number) => void;
  setBasicInfo: (data: BasicInfoFormData) => void;
  setLocation: (data: LocationFormData) => void;
  setSpecies: (species: SpeciesCaughtFormData[]) => void;
  addSpecies: (item: SpeciesCaughtFormData) => void;
  updateSpecies: (index: number, item: SpeciesCaughtFormData) => void;
  removeSpecies: (index: number) => void;
  setTargetGroupIds: (ids: number[]) => void;
  setCommercialization: (data: CommercializationState) => void;
  loadFromRecord: (record: FishingRecord) => void;
  reset: () => void;
}

const initialState = {
  draftId: undefined,
  basicInfo: undefined,
  location: undefined,
  species: [],
  target_group_ids: [],
  commercialization: {
    had_commercialization: false,
    buyer_type_ids: [],
  },
};

export const useFishingRecordWizardStore = create<FishingRecordWizardState>(
  (set) => ({
    ...initialState,

    setDraftId: (id) => set({ draftId: id }),
    setBasicInfo: (data) => set({ basicInfo: data }),
    setLocation: (data) => set({ location: data }),
    setSpecies: (species) => set({ species }),
    addSpecies: (item) =>
      set((state) => ({ species: [...state.species, item] })),
    updateSpecies: (index, item) =>
      set((state) => ({
        species: state.species.map((current, currentIndex) =>
          currentIndex === index ? item : current,
        ),
      })),
    removeSpecies: (index) =>
      set((state) => ({
        species: state.species.filter(
          (_, currentIndex) => currentIndex !== index,
        ),
      })),
    setTargetGroupIds: (ids) => set({ target_group_ids: ids }),
    setCommercialization: (data) => set({ commercialization: data }),

    loadFromRecord: (record) => {
      const basicInfo: BasicInfoFormData = {
        fishing_date: record.fishing_date
          ? isoToDateInput(record.fishing_date)
          : "",
        start_time: record.start_time ? formatTime(record.start_time) : "",
        return_time: record.return_time ? formatTime(record.return_time) : "",
      };

      const location: LocationFormData | undefined =
        record.type_location && record.fishing_method && record.municipality
          ? {
              fk_type_location_id: record.type_location.id,
              fk_fishing_method_id: record.fishing_method.id,
              fk_municipality_ibge_code: record.municipality.ibge_code,
            }
          : undefined;

      const species: SpeciesCaughtFormData[] =
        record.fishing_record_species.map((item) => ({
          fk_species_id: item.species.id,
          quantity: item.quantity ?? 0,
          unit_measure: item.unit_measure ?? "K",
          unit_value: item.unit_value ?? 0,
          commercialized: item.commercialized ?? false,
        }));

      const target_group_ids = record.fishing_record_target_groups.map(
        (item) => item.target_group.id,
      );

      const firstCommercialization = record.commercializations[0];
      const commercialization: CommercializationState = firstCommercialization
        ? {
            had_commercialization: true,
            fk_municipality_ibge_code:
              firstCommercialization.fk_municipality_ibge_code ?? undefined,
            total_value: firstCommercialization.total_value ?? undefined,
            buyer_type_ids: firstCommercialization.commercialization_buyers.map(
              (b) => b.buyer_type.id,
            ),
          }
        : { had_commercialization: false, buyer_type_ids: [] };

      set({
        draftId: record.id,
        basicInfo,
        location,
        species,
        target_group_ids,
        commercialization,
      });
    },

    reset: () => set(initialState),
  }),
);
