import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import {
  Checkbox,
  CheckboxGroup,
  CheckboxIcon,
  CheckboxIndicator,
  CheckboxLabel,
  CheckIcon,
  Text,
  VStack,
} from "@gluestack-ui/themed";
import { useEffect, useState } from "react";

import { WizardLayout } from "@/components/ui/WizardLayout";
import { useSaveDraft } from "@/hooks/useSaveDraft";
import { RootStackParamList } from "@/navigation/types";
import { useFishingRecordWizardStore } from "@/store/fishingRecordWizardStore";
import { useReferenceDataStore } from "@/store/referenceDataStore";

type Navigation = NativeStackNavigationProp<
  RootStackParamList,
  "TargetGroupStep"
>;

export function TargetGroupStep() {
  const navigation = useNavigation<Navigation>();
  const targetGroups = useReferenceDataStore((state) => state.targetGroups);
  const storedIds = useFishingRecordWizardStore(
    (state) => state.target_group_ids
  );
  const setTargetGroupIds = useFishingRecordWizardStore(
    (state) => state.setTargetGroupIds
  );

  const executeSaveDraft = useSaveDraft();
  const [selected, setSelected] = useState<string[]>(
    storedIds.map((id) => String(id))
  );
  useEffect(() => {
    setSelected(storedIds.map((id) => String(id)));
  }, [storedIds]);

  const handleSaveDraft = async () => {
    setTargetGroupIds(selected.map(Number));
    await executeSaveDraft();
  };

  const handleNext = () => {
    setTargetGroupIds(selected.map(Number));
    navigation.navigate("CommercializationStep");
  };

  return (
    <WizardLayout
      title="Grupo-alvo da pescaria"
      onBack={() => navigation.goBack()}
      onNext={handleNext}
      onSaveDraft={handleSaveDraft}
    >
      <CheckboxGroup value={selected} onChange={setSelected}>
        <VStack gap="$3">
          {targetGroups.map((group) => (
            <Checkbox key={group.id} value={String(group.id)}>
              <CheckboxIndicator mr="$2" sx={{ ':checked': { bg: '#0DA6F2', borderColor: '#0DA6F2' } }}>
                <CheckboxIcon as={CheckIcon} color="$white" />
              </CheckboxIndicator>
              <CheckboxLabel>{group.name}</CheckboxLabel>
            </Checkbox>
          ))}
        </VStack>
      </CheckboxGroup>
    </WizardLayout>
  );
}
