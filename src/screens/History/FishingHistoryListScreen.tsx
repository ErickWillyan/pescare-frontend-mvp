import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import {
  Badge,
  BadgeText,
  Box,
  Button,
  ButtonText,
  Heading,
  HStack,
  Icon,
  Modal,
  ModalBackdrop,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  Pressable,
  Spinner,
  Text,
  TrashIcon,
  VStack,
} from "@gluestack-ui/themed";
import { useCallback, useState } from "react";
import { FlatList, RefreshControl } from "react-native";

import { fishingRecordApi } from "@/api/fishingRecordApi";
import { FishingRecord } from "@/api/types";
import { RootStackParamList } from "@/navigation/types";
import { useFishingRecordWizardStore } from "@/store/fishingRecordWizardStore";
import { formatDate } from "@/utils/dateTime";

type Navigation = NativeStackNavigationProp<
  RootStackParamList,
  "FishingHistoryList"
>;

export function FishingHistoryListScreen() {
  const navigation = useNavigation<Navigation>();
  const [records, setRecords] = useState<FishingRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | undefined>();
  const [deletingRecord, setDeletingRecord] = useState<FishingRecord | undefined>();
  const [isDeleting, setIsDeleting] = useState(false);

  const loadFromRecord = useFishingRecordWizardStore((state) => state.loadFromRecord);
  const reset = useFishingRecordWizardStore((state) => state.reset);

  const load = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await fishingRecordApi.listFishingRecords();
      setRecords(data);
      setError(undefined);
    } catch {
      setError("Não foi possível carregar o histórico de pescas.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  const speciesSummary = (record: FishingRecord) =>
    record.fishing_record_species
      .map((item) => item.species.main_name)
      .filter(Boolean)
      .join(", ");

  const handleItemPress = async (item: FishingRecord) => {
    if (item.status === "RASCUNHO") {
      try {
        const full = await fishingRecordApi.getFishingRecord(item.id);
        loadFromRecord(full);
        navigation.navigate("BasicInfoStep");
      } catch {
        setError("Não foi possível carregar o rascunho.");
      }
    } else {
      navigation.navigate("FishingRecordDetail", { id: item.id });
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingRecord) return;
    setIsDeleting(true);
    try {
      await fishingRecordApi.deleteFishingRecord(deletingRecord.id);
      setDeletingRecord(undefined);
      await load();
    } catch {
      setError("Não foi possível excluir o rascunho.");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleNewRecord = () => {
    reset();
    navigation.navigate("BasicInfoStep");
  };

  return (
    <Box flex={1} bg="$white" px="$4" pt="$4">
      <FlatList
        data={records}
        keyExtractor={(item) => String(item.id)}
        refreshControl={
          <RefreshControl refreshing={isLoading} onRefresh={load} />
        }
        ListHeaderComponent={isLoading ? <Spinner mb="$4" /> : null}
        ListEmptyComponent={
          !isLoading ? (
            <Text color="$textLight500" textAlign="center" mt="$8">
              Nenhum registro de pesca encontrado.
            </Text>
          ) : null
        }
        renderItem={({ item }) => (
          <Pressable onPress={() => handleItemPress(item)}>
            <Box
              borderRadius="$xl"
              p="$3"
              mb="$3"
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
                <Text fontWeight="$bold">
                  {item.fishing_date ? formatDate(item.fishing_date) : "—"}
                </Text>
                <HStack gap="$2" alignItems="center">
                  {item.status === "RASCUNHO" ? (
                    <>
                      <Badge action="info" borderRadius="$xl">
                        <BadgeText>Rascunho</BadgeText>
                      </Badge>
                      <Pressable
                        onPress={(e) => {
                          e.stopPropagation?.();
                          setDeletingRecord(item);
                        }}
                        bg="$red500"
                        borderRadius="$lg"
                        p="$1.5"
                      >
                        <Icon as={TrashIcon} color="$white" size="sm" />
                      </Pressable>
                    </>
                  ) : (
                    <Text size="sm" color="$textLight600">
                      {item.municipality?.name ?? "—"}
                    </Text>
                  )}
                </HStack>
              </HStack>
              <VStack mt="$1" gap="$0">
                <Text size="sm" color="$textLight600">
                  {item.type_location?.name ?? "—"}
                </Text>
                {speciesSummary(item) ? (
                  <Text size="sm" color="$textLight500">
                    {speciesSummary(item)}
                  </Text>
                ) : null}
              </VStack>
            </Box>
          </Pressable>
        )}
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      {error ? (
        <Text color="$red600" mb="$2">
          {error}
        </Text>
      ) : null}

      <Box
        position="absolute"
        bottom={0}
        left={0}
        right={0}
        px="$4"
        pb="$6"
        bg="$white"
      >
        <Button
          borderRadius="$xs"
          sx={{ bg: "#0DA6F2" }}
          onPress={handleNewRecord}
        >
          <ButtonText color="$white">+ Registrar nova pesca</ButtonText>
        </Button>
      </Box>

      <Modal
        isOpen={!!deletingRecord}
        onClose={() => setDeletingRecord(undefined)}
      >
        <ModalBackdrop />
        <ModalContent borderRadius="$xl" mx="$6">
          <ModalHeader>
            <Heading size="md">Excluir rascunho</Heading>
          </ModalHeader>
          <ModalBody>
            <Text>
              Tem certeza que deseja excluir este rascunho? Esta ação não pode
              ser desfeita.
            </Text>
          </ModalBody>
          <ModalFooter gap="$3">
            <Button
              flex={1}
              variant="outline"
              borderRadius="$xl"
              onPress={() => setDeletingRecord(undefined)}
            >
              <ButtonText>Cancelar</ButtonText>
            </Button>
            <Button
              flex={1}
              borderRadius="$xl"
              bg="$red500"
              onPress={handleConfirmDelete}
              disabled={isDeleting}
            >
              <ButtonText color="$white">
                {isDeleting ? "Excluindo..." : "Excluir"}
              </ButtonText>
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
}
