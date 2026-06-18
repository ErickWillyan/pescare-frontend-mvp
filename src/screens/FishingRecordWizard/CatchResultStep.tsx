import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import {
  Badge,
  BadgeText,
  Box,
  Button,
  ButtonIcon,
  ButtonText,
  EditIcon,
  HStack,
  Icon,
  Pressable,
  Spinner,
  Text,
  TrashIcon,
  VStack,
} from "@gluestack-ui/themed";
import { useState } from "react";

import { WizardLayout } from "@/components/ui/WizardLayout";
import { useSaveDraft } from "@/hooks/useSaveDraft";
import { RootStackParamList } from "@/navigation/types";
import { SpeciesCaughtFormData } from "@/schemas/fishingRecordSchema";
import { useFishingRecordWizardStore } from "@/store/fishingRecordWizardStore";
import { useReferenceDataStore } from "@/store/referenceDataStore";

import { SpeciesModal } from "./SpeciesModal";

type Navigation = NativeStackNavigationProp<
  RootStackParamList,
  "CatchResultStep"
>;

export function CatchResultStep() {
  const navigation = useNavigation<Navigation>();
  const species = useFishingRecordWizardStore((state) => state.species);
  const addSpecies = useFishingRecordWizardStore((state) => state.addSpecies);
  const updateSpecies = useFishingRecordWizardStore(
    (state) => state.updateSpecies
  );
  const removeSpecies = useFishingRecordWizardStore(
    (state) => state.removeSpecies
  );
  const referenceSpecies = useReferenceDataStore((state) => state.species);
  const loaded = useReferenceDataStore((state) => state.loaded);

  const executeSaveDraft = useSaveDraft();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | undefined>();
  const [error, setError] = useState<string | undefined>();

  const speciesName = (id: number) =>
    referenceSpecies.find((item) => item.id === id)?.main_name ?? "Espécie";

  const openAddModal = () => {
    setEditingIndex(undefined);
    setIsModalOpen(true);
  };

  const openEditModal = (index: number) => {
    setEditingIndex(index);
    setIsModalOpen(true);
  };

  const handleSave = (data: SpeciesCaughtFormData) => {
    if (editingIndex !== undefined) {
      updateSpecies(editingIndex, data);
    } else {
      addSpecies(data);
    }
    setError(undefined);
  };

  const handleNext = () => {
    navigation.navigate("TargetGroupStep");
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
      title="Resultado da pesca"
      onBack={() => navigation.goBack()}
      onNext={handleNext}
      onSaveDraft={executeSaveDraft}
    >
      <VStack gap="$3">
        {species.map((item, index) => (
          <Box
            key={index}
            borderRadius="$xl"
            p="$4"
            bg="$white"
            style={{
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 6,
              elevation: 3,
            }}
          >
            <HStack justifyContent="space-between" alignItems="center">
              <Text fontWeight="$bold" size="md">
                {speciesName(item.fk_species_id)}
              </Text>
              <HStack gap="$2">
                <Pressable
                  onPress={() => openEditModal(index)}
                  bg="$blue500"
                  borderRadius="$lg"
                  p="$2"
                >
                  <Icon as={EditIcon} color="$white" size="sm" />
                </Pressable>
                <Pressable
                  onPress={() => removeSpecies(index)}
                  bg="$red500"
                  borderRadius="$lg"
                  p="$2"
                >
                  <Icon as={TrashIcon} color="$white" size="sm" />
                </Pressable>
              </HStack>
            </HStack>
            <HStack gap="$6" mt="$2" alignItems="center">
              <VStack>
                <Text size="sm" color="$textLight500">
                  {item.quantity} {item.unit_measure}
                </Text>
                <Text size="xs" color="$textLight400">
                  Quantidade
                </Text>
              </VStack>
              <VStack>
                <Text size="sm" color="$textLight500">
                  {item.unit_value} R$
                </Text>
                <Text size="xs" color="$textLight400">
                  Preço/und
                </Text>
              </VStack>
              {item.commercialized ? (
                <Badge action="success" borderRadius="$full">
                  <BadgeText>Comercializada</BadgeText>
                </Badge>
              ) : null}
            </HStack>
          </Box>
        ))}

        {error ? <Text color="$red600">{error}</Text> : null}

        <Button variant="outline" onPress={openAddModal}>
          <ButtonText>Adicionar espécie</ButtonText>
        </Button>
      </VStack>

      <SpeciesModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        initialValue={
          editingIndex !== undefined ? species[editingIndex] : undefined
        }
      />
    </WizardLayout>
  );
}
