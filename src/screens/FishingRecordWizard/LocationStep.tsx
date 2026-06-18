import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { Box, Spinner } from "@gluestack-ui/themed";
import { FormSelect } from "@/components/ui/FormSelect";
import { WizardLayout } from "@/components/ui/WizardLayout";
import { useSaveDraft } from "@/hooks/useSaveDraft";
import { RootStackParamList } from "@/navigation/types";
import { LocationFormData } from "@/schemas/fishingRecordSchema";
import { useFishingRecordWizardStore } from "@/store/fishingRecordWizardStore";
import { useReferenceDataStore } from "@/store/referenceDataStore";

type Navigation = NativeStackNavigationProp<RootStackParamList, "LocationStep">;

export function LocationStep() {
  const navigation = useNavigation<Navigation>();
  const location = useFishingRecordWizardStore((state) => state.location);
  const setLocation = useFishingRecordWizardStore((state) => state.setLocation);
  const executeSaveDraft = useSaveDraft();

  const { typeLocations, fishingMethods, municipalities, loadAll, loaded } =
    useReferenceDataStore();

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const { control, getValues } = useForm<LocationFormData>({
    defaultValues: location,
  });

  const handleNext = () => {
    setLocation(getValues());
    navigation.navigate("CatchResultStep");
  };

  const handleSaveDraft = async () => {
    setLocation(getValues());
    await executeSaveDraft();
  };

  if (!loaded) {
    return (
      <Box flex={1} bg="$white" justifyContent="center" alignItems="center">
        <Spinner />
      </Box>
    );
  }

  return (
    <WizardLayout
      title="Área de realização da pesca"
      onBack={() => navigation.goBack()}
      onNext={handleNext}
      onSaveDraft={handleSaveDraft}
    >
      <FormSelect
        control={control}
        name="fk_type_location_id"
        label="Local de pesca"
        options={typeLocations.map((item) => ({
          label: item.name ?? "",
          value: String(item.id),
        }))}
      />
      <FormSelect
        control={control}
        name="fk_municipality_ibge_code"
        label="Município"
        parseAsNumber={false}
        options={municipalities.map((item) => ({
          label: `${item.name} - ${item.uf}`,
          value: item.ibge_code,
        }))}
      />
      <FormSelect
        control={control}
        name="fk_fishing_method_id"
        label="Método ou petrecho de pesca"
        options={fishingMethods.map((item) => ({
          label: item.name ?? "",
          value: String(item.id),
        }))}
      />
    </WizardLayout>
  );
}
