import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  ButtonText,
  Heading,
  HStack,
  Modal,
  ModalBackdrop,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  Switch,
  Text,
} from "@gluestack-ui/themed";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { FormSelect } from "@/components/ui/FormSelect";
import { FormTextInput } from "@/components/ui/FormTextInput";
import {
  SpeciesCaughtFormData,
  speciesCaughtSchema,
} from "@/schemas/fishingRecordSchema";
import { useReferenceDataStore } from "@/store/referenceDataStore";

const UNIT_MEASURE_OPTIONS = [
  { label: "Kg", value: "K" },
  { label: "Unidade", value: "U" },
];

interface SpeciesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: SpeciesCaughtFormData) => void;
  initialValue?: SpeciesCaughtFormData;
}

export function SpeciesModal({
  isOpen,
  onClose,
  onSave,
  initialValue,
}: SpeciesModalProps) {
  const species = useReferenceDataStore((state) => state.species);

  const { control, handleSubmit, reset, watch, setValue } =
    useForm<SpeciesCaughtFormData>({
      resolver: zodResolver(speciesCaughtSchema),
      defaultValues: initialValue ?? {
        unit_measure: "K",
        quantity: 0,
        unit_value: 0,
        commercialized: false,
      },
    });

  useEffect(() => {
    reset(
      initialValue ?? {
        unit_measure: "K",
        quantity: 0,
        unit_value: 0,
        commercialized: false,
      }
    );
  }, [initialValue, isOpen, reset]);

  const commercialized = watch("commercialized");

  const onSubmit = (data: SpeciesCaughtFormData) => {
    onSave(data);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalBackdrop />
      <ModalContent>
        <ModalHeader>
          <Heading size="md">
            {initialValue ? "Editar espécie" : "Adicionar espécie"}
          </Heading>
        </ModalHeader>
        <ModalBody>
          <FormSelect
            control={control}
            name="fk_species_id"
            label="Nome da espécie"
            options={species.map((item) => ({
              label: item.main_name ?? "",
              value: String(item.id),
            }))}
          />
          <FormSelect
            control={control}
            name="unit_measure"
            label="Unidade de medida"
            parseAsNumber={false}
            options={UNIT_MEASURE_OPTIONS}
          />
          <FormTextInput
            control={control}
            name="quantity"
            label="Quantidade"
            keyboardType="decimal-pad"
          />
          <FormTextInput
            control={control}
            name="unit_value"
            label="Preço por kg/unidade"
            keyboardType="decimal-pad"
          />
          <HStack alignItems="center" gap="$3" mt="$2">
            <Text>Comercializada?</Text>
            <Switch
              value={commercialized}
              onValueChange={(value) => setValue("commercialized", value)}
            />
          </HStack>
        </ModalBody>
        <ModalFooter>
          <Button variant="outline" mr="$3" onPress={onClose}>
            <ButtonText>Cancelar</ButtonText>
          </Button>
          <Button onPress={handleSubmit(onSubmit)}>
            <ButtonText>{initialValue ? "Editar" : "Adicionar"}</ButtonText>
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
