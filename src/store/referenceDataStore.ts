import { create } from "zustand";

import { referenceApi } from "@/api/referenceApi";
import {
  BuyerType,
  FishingMethod,
  Municipality,
  Species,
  TargetGroup,
  TypeLocation,
} from "@/api/types";

interface ReferenceDataState {
  species: Species[];
  targetGroups: TargetGroup[];
  fishingMethods: FishingMethod[];
  typeLocations: TypeLocation[];
  buyerTypes: BuyerType[];
  municipalities: Municipality[];
  isLoading: boolean;
  loaded: boolean;
  error?: string;
  loadAll: () => Promise<void>;
}

export const useReferenceDataStore = create<ReferenceDataState>((set, get) => ({
  species: [],
  targetGroups: [],
  fishingMethods: [],
  typeLocations: [],
  buyerTypes: [],
  municipalities: [],
  isLoading: false,
  loaded: false,
  error: undefined,

  loadAll: async () => {
    if (get().loaded || get().isLoading) return;

    set({ isLoading: true, error: undefined });

    try {
      const [
        species,
        targetGroups,
        fishingMethods,
        typeLocations,
        buyerTypes,
        municipalities,
      ] = await Promise.all([
        referenceApi.getSpecies(),
        referenceApi.getTargetGroups(),
        referenceApi.getFishingMethods(),
        referenceApi.getTypeLocations(),
        referenceApi.getBuyerTypes(),
        referenceApi.getMunicipalities(),
      ]);

      set({
        species,
        targetGroups,
        fishingMethods,
        typeLocations,
        buyerTypes,
        municipalities,
        isLoading: false,
        loaded: true,
      });
    } catch (error) {
      set({
        isLoading: false,
        error: "Não foi possível carregar os dados de referência.",
      });
    }
  },
}));
