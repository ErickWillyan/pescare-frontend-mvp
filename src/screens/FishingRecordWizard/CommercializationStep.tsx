import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import {
  Box,
  Button,
  ButtonText,
  ChevronDownIcon,
  Checkbox,
  CheckboxGroup,
  CheckboxIcon,
  CheckboxIndicator,
  CheckboxLabel,
  CheckIcon,
  Heading,
  HStack,
  Input,
  InputField,
  Modal,
  ModalBackdrop,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  Select,
  SelectBackdrop,
  SelectContent,
  SelectDragIndicator,
  SelectDragIndicatorWrapper,
  SelectIcon,
  SelectItem,
  SelectPortal,
  SelectTrigger,
  Spinner,
  Switch,
  Text,
  VStack,
} from "@gluestack-ui/themed";
import { useState } from "react";

import { WizardLayout } from "@/components/ui/WizardLayout";
import { fishingRecordApi } from "@/api/fishingRecordApi";
import { useSaveDraft } from "@/hooks/useSaveDraft";
import { RootStackParamList } from "@/navigation/types";
import { commercializationSchema } from "@/schemas/fishingRecordSchema";
import { useFishingRecordWizardStore } from "@/store/fishingRecordWizardStore";
import { useReferenceDataStore } from "@/store/referenceDataStore";

type Navigation = NativeStackNavigationProp<
  RootStackParamList,
  "CommercializationStep"
>;

export function CommercializationStep() {
  const navigation = useNavigation<Navigation>();
  const municipalities = useReferenceDataStore((state) => state.municipalities);
  const buyerTypes = useReferenceDataStore((state) => state.buyerTypes);
  const loaded = useReferenceDataStore((state) => state.loaded);

  const basicInfo = useFishingRecordWizardStore((state) => state.basicInfo);
  const location = useFishingRecordWizardStore((state) => state.location);
  const species = useFishingRecordWizardStore((state) => state.species);
  const targetGroupIds = useFishingRecordWizardStore(
    (state) => state.target_group_ids
  );
  const commercialization = useFishingRecordWizardStore(
    (state) => state.commercialization
  );
  const setCommercialization = useFishingRecordWizardStore(
    (state) => state.setCommercialization
  );
  const reset = useFishingRecordWizardStore((state) => state.reset);
  const draftId = useFishingRecordWizardStore((state) => state.draftId);
  const executeSaveDraft = useSaveDraft();

  const [hadCommercialization, setHadCommercialization] = useState(
    commercialization.had_commercialization
  );
  const [municipalityCode, setMunicipalityCode] = useState(
    commercialization.fk_municipality_ibge_code
  );
  const [totalValue, setTotalValue] = useState(
    commercialization.total_value?.toString() ?? ""
  );
  const [buyerTypeIds, setBuyerTypeIds] = useState<string[]>(
    commercialization.buyer_type_ids.map(String)
  );
  const [error, setError] = useState<string | undefined>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showIncompleteModal, setShowIncompleteModal] = useState(false);

  const allStepsComplete = () => {
    if (
      !basicInfo ||
      !basicInfo.fishing_date ||
      !basicInfo.start_time ||
      !basicInfo.return_time
    )
      return false;
    if (
      !location ||
      !location.fk_type_location_id ||
      !location.fk_municipality_ibge_code ||
      !location.fk_fishing_method_id
    )
      return false;
    if (species.length === 0) return false;
    if (targetGroupIds.length === 0) return false;
    return true;
  };

  const handleFinish = async () => {
    if (!allStepsComplete()) {
      setShowIncompleteModal(true);
      return;
    }

    const result = commercializationSchema.safeParse({
      had_commercialization: hadCommercialization,
      fk_municipality_ibge_code: municipalityCode,
      total_value: totalValue ? Number(totalValue) : undefined,
      buyer_type_ids: buyerTypeIds.map(Number),
    });

    if (!result.success) {
      setError(result.error.issues[0]?.message);
      return;
    }

    if (!basicInfo || !location) {
      setError("Etapas anteriores incompletas. Volte e revise o registro.");
      return;
    }

    setError(undefined);
    setCommercialization(result.data);

    setIsSubmitting(true);
    try {
      const payload = {
        fishing_date: basicInfo.fishing_date,
        start_time: basicInfo.start_time,
        return_time: basicInfo.return_time,
        fk_type_location_id: location.fk_type_location_id,
        fk_fishing_method_id: location.fk_fishing_method_id,
        fk_municipality_ibge_code: location.fk_municipality_ibge_code,
        species: species.map((item) => ({
          fk_species_id: item.fk_species_id,
          quantity: item.quantity,
          unit_measure: item.unit_measure,
          unit_value: item.unit_value ?? 0,
          commercialized: item.commercialized,
        })),
        target_group_ids: targetGroupIds,
        commercialization: hadCommercialization
          ? {
              commercialization_date: basicInfo.fishing_date,
              fk_municipality_ibge_code: municipalityCode ?? "",
              total_value: totalValue ? Number(totalValue) : 0,
              buyer_type_ids: buyerTypeIds.map(Number),
            }
          : undefined,
      };

      if (draftId) {
        await fishingRecordApi.updateRecord(draftId, { ...payload, finalize: true });
      } else {
        await fishingRecordApi.createFishingRecord(payload);
      }

      reset();
      navigation.reset({
        index: 0,
        routes: [{ name: "FishingHistoryList" }],
      });
    } catch (submitError) {
      setError(
        "Não foi possível salvar o registro de pesca. Tente novamente."
      );
    } finally {
      setIsSubmitting(false);
    }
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
      title="Comercialização"
      onBack={() => navigation.goBack()}
      onNext={handleFinish}
      nextLabel={isSubmitting ? "Salvando..." : "Finalizar"}
      onSaveDraft={executeSaveDraft}
    >
      <HStack alignItems="center" gap="$3" mb="$4">
        <Text>Houve a comercialização?</Text>
        <Switch
          value={hadCommercialization}
          onValueChange={setHadCommercialization}
        />
      </HStack>

      {hadCommercialization ? (
        <VStack gap="$3">
          <Text>Município de comercialização</Text>
          <Select
            selectedValue={municipalityCode}
            onValueChange={setMunicipalityCode}
          >
            <SelectTrigger borderColor="#D3D3D3" borderRadius="$md" h="$12">
              {(() => {
                const mun = municipalities.find(
                  (m) => m.ibge_code === municipalityCode
                );
                return (
                  <Box flex={1} px="$3" justifyContent="center">
                    <Text
                      fontSize="$sm"
                      color={mun ? "$textDark900" : undefined}
                      style={!mun ? { color: "#D3D3D3" } : undefined}
                    >
                      {mun
                        ? `${mun.name} - ${mun.uf}`
                        : "Selecione uma opção"}
                    </Text>
                  </Box>
                );
              })()}
              <SelectIcon as={ChevronDownIcon} mr="$3" />
            </SelectTrigger>
            <SelectPortal>
              <SelectBackdrop />
              <SelectContent>
                <SelectDragIndicatorWrapper>
                  <SelectDragIndicator />
                </SelectDragIndicatorWrapper>
                {municipalities.map((item) => (
                  <SelectItem
                    key={item.ibge_code}
                    label={`${item.name} - ${item.uf}`}
                    value={item.ibge_code}
                  />
                ))}
              </SelectContent>
            </SelectPortal>
          </Select>
          <Input borderColor="#D3D3D3" borderRadius="$md" h="$12">
            <InputField
              placeholder="Valor total (R$)"
              placeholderTextColor="#D3D3D3"
              keyboardType="decimal-pad"
              value={totalValue}
              onChangeText={setTotalValue}
            />
          </Input>

          <Text fontWeight="$bold">Informar compradores da produção</Text>
          <CheckboxGroup value={buyerTypeIds} onChange={setBuyerTypeIds}>
            <VStack gap="$2">
              {buyerTypes.map((buyer) => (
                <Checkbox key={buyer.id} value={String(buyer.id)}>
                  <CheckboxIndicator mr="$2" sx={{ ':checked': { bg: '#0DA6F2', borderColor: '#0DA6F2' } }}>
                    <CheckboxIcon as={CheckIcon} color="$white" />
                  </CheckboxIndicator>
                  <CheckboxLabel>{buyer.name}</CheckboxLabel>
                </Checkbox>
              ))}
            </VStack>
          </CheckboxGroup>
        </VStack>
      ) : null}

      {error ? <Text color="$red600">{error}</Text> : null}

      <Modal
        isOpen={showIncompleteModal}
        onClose={() => setShowIncompleteModal(false)}
      >
        <ModalBackdrop />
        <ModalContent borderRadius="$xl" mx="$6">
          <ModalHeader>
            <Heading size="md">Registro incompleto</Heading>
          </ModalHeader>
          <ModalBody>
            <Text>
              Por favor, preencha todos os campos antes de finalizar o registro
              de pesca. Verifique as etapas anteriores e certifique-se de que
              todos os dados foram informados.
            </Text>
          </ModalBody>
          <ModalFooter>
            <Button
              flex={1}
              borderRadius="$xl"
              sx={{ bg: "#0DA6F2" }}
              onPress={() => setShowIncompleteModal(false)}
            >
              <ButtonText color="$white">Entendi</ButtonText>
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </WizardLayout>
  );
}
