import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useForm } from "react-hook-form";

import { DatePickerField } from "@/components/ui/DatePickerField";
import { TimePickerField } from "@/components/ui/TimePickerField";
import { WizardLayout } from "@/components/ui/WizardLayout";
import { useSaveDraft } from "@/hooks/useSaveDraft";
import { RootStackParamList } from "@/navigation/types";
import { BasicInfoFormData } from "@/schemas/fishingRecordSchema";
import { useFishingRecordWizardStore } from "@/store/fishingRecordWizardStore";

type Navigation = NativeStackNavigationProp<RootStackParamList, "BasicInfoStep">;

export function BasicInfoStep() {
  const navigation = useNavigation<Navigation>();
  const basicInfo = useFishingRecordWizardStore((state) => state.basicInfo);
  const setBasicInfo = useFishingRecordWizardStore((state) => state.setBasicInfo);
  const executeSaveDraft = useSaveDraft();

  const { control, getValues } = useForm<BasicInfoFormData>({
    defaultValues: basicInfo ?? {
      fishing_date: "",
      start_time: "",
      return_time: "",
    },
  });

  const handleNext = () => {
    setBasicInfo(getValues());
    navigation.navigate("LocationStep");
  };

  const handleSaveDraft = async () => {
    setBasicInfo(getValues());
    await executeSaveDraft();
  };

  return (
    <WizardLayout
      title="Informações básicas"
      onNext={handleNext}
      onSaveDraft={handleSaveDraft}
    >
      <DatePickerField
        control={control}
        name="fishing_date"
        label="Data de realização da pesca"
      />
      <TimePickerField
        control={control}
        name="start_time"
        label="Horário de saída"
      />
      <TimePickerField
        control={control}
        name="return_time"
        label="Horário de retorno"
      />
    </WizardLayout>
  );
}
