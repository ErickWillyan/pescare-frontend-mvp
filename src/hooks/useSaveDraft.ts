import { Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { fishingRecordApi } from "@/api/fishingRecordApi";
import { SaveDraftPayload } from "@/api/types";
import { RootStackParamList } from "@/navigation/types";
import { useFishingRecordWizardStore } from "@/store/fishingRecordWizardStore";

type Navigation = NativeStackNavigationProp<RootStackParamList>;

function buildPayload(
  store: ReturnType<typeof useFishingRecordWizardStore.getState>,
): SaveDraftPayload {
  const { basicInfo, location, species, target_group_ids, commercialization } =
    store;

  return {
    fishing_date: basicInfo?.fishing_date || undefined,
    start_time: basicInfo?.start_time || undefined,
    return_time: basicInfo?.return_time || undefined,
    fk_type_location_id: location?.fk_type_location_id,
    fk_fishing_method_id: location?.fk_fishing_method_id,
    fk_municipality_ibge_code: location?.fk_municipality_ibge_code,
    species:
      species.length > 0
        ? species.map((item) => ({
            fk_species_id: item.fk_species_id,
            quantity: item.quantity,
            unit_measure: item.unit_measure,
            unit_value: item.unit_value ?? 0,
            commercialized: item.commercialized,
          }))
        : undefined,
    target_group_ids:
      target_group_ids.length > 0 ? target_group_ids : undefined,
    commercialization: commercialization.had_commercialization
      ? {
          fk_municipality_ibge_code:
            commercialization.fk_municipality_ibge_code,
          total_value: commercialization.total_value,
          buyer_type_ids: commercialization.buyer_type_ids,
        }
      : undefined,
  };
}

export function useSaveDraft() {
  const navigation = useNavigation<Navigation>();
  const store = useFishingRecordWizardStore();
  const setDraftId = useFishingRecordWizardStore((state) => state.setDraftId);
  const draftId = useFishingRecordWizardStore((state) => state.draftId);

  const executeSaveDraft = async () => {
    try {
      const payload = buildPayload(useFishingRecordWizardStore.getState());

      if (draftId) {
        await fishingRecordApi.updateRecord(draftId, payload);
      } else {
        const result = await fishingRecordApi.saveDraft(payload);
        setDraftId(result.id);
      }

      navigation.reset({ index: 0, routes: [{ name: "FishingHistoryList" }] });
    } catch {
      Alert.alert("Erro", "Não foi possível salvar o rascunho. Tente novamente.");
    }
  };

  return executeSaveDraft;
}
