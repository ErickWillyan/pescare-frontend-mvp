import { apiClient } from "./client";
import {
  CreateFishingRecordPayload,
  FishingRecord,
  SaveDraftPayload,
  UpdateRecordPayload,
} from "./types";

async function createFishingRecord(payload: CreateFishingRecordPayload) {
  const response = await apiClient.post<FishingRecord>(
    "/fishing-records",
    payload
  );
  return response.data;
}

async function listFishingRecords() {
  const response = await apiClient.get<FishingRecord[]>("/fishing-records");
  return response.data;
}

async function getFishingRecord(id: number) {
  const response = await apiClient.get<FishingRecord>(
    `/fishing-records/${id}`
  );
  return response.data;
}

async function saveDraft(payload: SaveDraftPayload) {
  const response = await apiClient.post<{ id: number }>(
    "/fishing-records/draft",
    payload
  );
  return response.data;
}

async function updateRecord(id: number, payload: UpdateRecordPayload) {
  const response = await apiClient.put<FishingRecord>(
    `/fishing-records/${id}`,
    payload
  );
  return response.data;
}

async function deleteFishingRecord(id: number) {
  const response = await apiClient.delete<{ message: string }>(
    `/fishing-records/${id}`
  );
  return response.data;
}

export const fishingRecordApi = {
  createFishingRecord,
  listFishingRecords,
  getFishingRecord,
  saveDraft,
  updateRecord,
  deleteFishingRecord,
};
