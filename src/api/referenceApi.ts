import { apiClient } from "./client";
import {
  BuyerType,
  FishingMethod,
  Municipality,
  Species,
  TargetGroup,
  TypeLocation,
} from "./types";

async function getSpecies() {
  const response = await apiClient.get<Species[]>("/reference/species");
  return response.data;
}

async function getTargetGroups() {
  const response = await apiClient.get<TargetGroup[]>(
    "/reference/target-groups"
  );
  return response.data;
}

async function getFishingMethods() {
  const response = await apiClient.get<FishingMethod[]>(
    "/reference/fishing-methods"
  );
  return response.data;
}

async function getTypeLocations() {
  const response = await apiClient.get<TypeLocation[]>(
    "/reference/type-locations"
  );
  return response.data;
}

async function getBuyerTypes() {
  const response = await apiClient.get<BuyerType[]>("/reference/buyer-types");
  return response.data;
}

async function getMunicipalities() {
  const response = await apiClient.get<Municipality[]>(
    "/reference/municipalities"
  );
  return response.data;
}

export const referenceApi = {
  getSpecies,
  getTargetGroups,
  getFishingMethods,
  getTypeLocations,
  getBuyerTypes,
  getMunicipalities,
};
