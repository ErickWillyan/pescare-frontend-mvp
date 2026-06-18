import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import {
  Badge,
  BadgeText,
  Box,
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
  Pressable,
  ScrollView,
  Spinner,
  Text,
  VStack,
} from "@gluestack-ui/themed";
import { useEffect, useState } from "react";
import Svg, { Path, Circle, Rect } from "react-native-svg";

import { fishingRecordApi } from "@/api/fishingRecordApi";
import { FishingRecord } from "@/api/types";
import { RootStackParamList } from "@/navigation/types";
import { formatDate, formatTime } from "@/utils/dateTime";

type DetailRoute = RouteProp<RootStackParamList, "FishingRecordDetail">;

const UNIT_LABELS: Record<string, string> = { K: "Kg", U: "Und", G: "g" };

function ClockIcon() {
  return (
    <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="9" stroke="#0DA6F2" strokeWidth={2} />
      <Path d="M12 7V12L15 14" stroke="#0DA6F2" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function MapPinIcon() {
  return (
    <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
      <Path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="#0DA6F2" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx="12" cy="9" r="2.5" stroke="#0DA6F2" strokeWidth={2} />
    </Svg>
  );
}

function FishIcon() {
  return (
    <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
      <Path d="M2 12C2 12 7 4 12 4C17 4 22 12 22 12C22 12 17 20 12 20C7 20 2 12 2 12Z" stroke="#0DA6F2" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx="15" cy="10" r="1" fill="#0DA6F2" />
    </Svg>
  );
}

function TargetIcon() {
  return (
    <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="9" stroke="#0DA6F2" strokeWidth={2} />
      <Circle cx="12" cy="12" r="4" stroke="#0DA6F2" strokeWidth={2} />
      <Circle cx="12" cy="12" r="1" fill="#0DA6F2" />
    </Svg>
  );
}

function ShoppingIcon() {
  return (
    <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
      <Path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" stroke="#0DA6F2" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M3 6h18M16 10a4 4 0 01-8 0" stroke="#0DA6F2" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <HStack gap="$2" alignItems="center">
      {icon}
      <Text size="sm" color="$textLight500">{label}</Text>
      <Text size="sm" fontWeight="$medium" color="$textDark800">{value}</Text>
    </HStack>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <HStack alignItems="center" gap="$2" mb="$3">
      <Box w={3} h="$5" bg="#0DA6F2" borderRadius="$full" />
      <Heading size="sm" color="$textDark900">{title}</Heading>
    </HStack>
  );
}

export function FishingRecordDetailScreen() {
  const route = useRoute<DetailRoute>();
  const navigation = useNavigation();
  const [record, setRecord] = useState<FishingRecord | undefined>();
  const [error, setError] = useState<string | undefined>();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fishingRecordApi
      .getFishingRecord(route.params.id)
      .then(setRecord)
      .catch(() => setError("Não foi possível carregar o registro."));
  }, [route.params.id]);

  const handleDelete = async () => {
    if (!record) return;
    setIsDeleting(true);
    try {
      await fishingRecordApi.deleteFishingRecord(record.id);
      navigation.goBack();
    } catch {
      setShowDeleteModal(false);
      setError("Não foi possível excluir o registro.");
    } finally {
      setIsDeleting(false);
    }
  };

  if (error) {
    return (
      <Box flex={1} bg="$white" p="$4">
        <Text color="$red600">{error}</Text>
      </Box>
    );
  }

  if (!record) {
    return (
      <Box flex={1} bg="$white" p="$4" justifyContent="center">
        <Spinner />
      </Box>
    );
  }

  return (
    <ScrollView flex={1} bg="$backgroundLight50">
      <Box bg="#0DA6F2" px="$5" pt="$4" pb="$8">
        <Heading size="xl" color="$white">
          {record.fishing_date ? formatDate(record.fishing_date) : "—"}
        </Heading>
      </Box>

      <Box px="$4" style={{ marginTop: -20 }}>

        {/* Informações gerais */}
        <Box
          bg="$white"
          borderRadius="$xl"
          p="$4"
          mb="$3"
          style={{ shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3 }}
        >
          <SectionHeader title="Informações gerais" />
          <VStack gap="$2">
            <InfoRow
              icon={<ClockIcon />}
              label="Saída:"
              value={record.start_time ? formatTime(record.start_time) : "—"}
            />
            <InfoRow
              icon={<ClockIcon />}
              label="Retorno:"
              value={record.return_time ? formatTime(record.return_time) : "—"}
            />
            <InfoRow
              icon={<MapPinIcon />}
              label="Local:"
              value={record.type_location?.name ?? "—"}
            />
            <InfoRow
              icon={<MapPinIcon />}
              label="Método:"
              value={record.fishing_method?.name ?? "—"}
            />
            <InfoRow
              icon={<MapPinIcon />}
              label="Município:"
              value={record.municipality?.name ?? "—"}
            />
          </VStack>
        </Box>

        {/* Espécies capturadas */}
        <Box
          bg="$white"
          borderRadius="$xl"
          p="$4"
          mb="$3"
          style={{ shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3 }}
        >
          <SectionHeader title="Espécies capturadas" />
          <VStack gap="$3">
            {record.fishing_record_species.map((item) => (
              <Box
                key={item.id}
                bg="$backgroundLight50"
                borderRadius="$lg"
                p="$3"
              >
                <HStack justifyContent="space-between" alignItems="center">
                  <Text fontWeight="$bold" color="$textDark900">
                    {item.species.main_name}
                  </Text>
                  {item.commercialized ? (
                    <Badge action="success" borderRadius="$full">
                      <BadgeText>Comercializada</BadgeText>
                    </Badge>
                  ) : null}
                </HStack>
                <HStack gap="$4" mt="$1">
                  <VStack>
                    <Text size="sm" color="$textDark800" fontWeight="$medium">
                      {item.quantity} {UNIT_LABELS[item.unit_measure ?? ""] ?? item.unit_measure}
                    </Text>
                    <Text size="xs" color="$textLight500">Quantidade</Text>
                  </VStack>
                  <VStack>
                    <Text size="sm" color="$textDark800" fontWeight="$medium">
                      R$ {item.unit_value}
                    </Text>
                    <Text size="xs" color="$textLight500">Preço/und</Text>
                  </VStack>
                </HStack>
              </Box>
            ))}
          </VStack>
        </Box>

        {/* Grupos-alvo */}
        <Box
          bg="$white"
          borderRadius="$xl"
          p="$4"
          mb="$3"
          style={{ shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3 }}
        >
          <SectionHeader title="Grupos-alvo" />
          <HStack flexWrap="wrap" gap="$2">
            {record.fishing_record_target_groups.map((item) => (
              <Badge key={item.id} borderRadius="$full" bg="$blue50">
                <BadgeText color="#0DA6F2">{item.target_group.name}</BadgeText>
              </Badge>
            ))}
          </HStack>
        </Box>

        {/* Comercialização */}
        {record.commercializations.length > 0 ? (
          <Box
            bg="$white"
            borderRadius="$xl"
            p="$4"
            mb="$3"
            style={{ shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3 }}
          >
            <SectionHeader title="Comercialização" />
            {record.commercializations.map((c) => (
              <VStack key={c.id} gap="$2">
                <InfoRow
                  icon={<ShoppingIcon />}
                  label="Valor total:"
                  value={`R$ ${c.total_value}`}
                />
                <VStack gap="$1" mt="$1">
                  <Text size="sm" color="$textLight500">Compradores</Text>
                  <HStack flexWrap="wrap" gap="$2">
                    {c.commercialization_buyers.map((buyer) => (
                      <Badge key={buyer.buyer_type.id} borderRadius="$full" bg="$blue50">
                        <BadgeText color="#0DA6F2">{buyer.buyer_type.name}</BadgeText>
                      </Badge>
                    ))}
                  </HStack>
                </VStack>
              </VStack>
            ))}
          </Box>
        ) : null}

        {/* Botão excluir */}
        <Button
          mb="$6"
          borderRadius="$xl"
          variant="outline"
          borderColor="$red500"
          onPress={() => setShowDeleteModal(true)}
        >
          <ButtonText color="$red500">Excluir registro</ButtonText>
        </Button>

      </Box>

      {/* Modal de confirmação */}
      <Modal isOpen={showDeleteModal} onClose={() => setShowDeleteModal(false)}>
        <ModalBackdrop />
        <ModalContent borderRadius="$xl" mx="$6">
          <ModalHeader>
            <Heading size="md">Excluir registro</Heading>
          </ModalHeader>
          <ModalBody>
            <Text>
              Tem certeza que deseja excluir este registro de pesca? Esta ação
              não pode ser desfeita.
            </Text>
          </ModalBody>
          <ModalFooter gap="$3">
            <Button
              flex={1}
              variant="outline"
              borderRadius="$xl"
              onPress={() => setShowDeleteModal(false)}
            >
              <ButtonText>Cancelar</ButtonText>
            </Button>
            <Button
              flex={1}
              borderRadius="$xl"
              bg="$red500"
              onPress={handleDelete}
              disabled={isDeleting}
            >
              <ButtonText color="$white">
                {isDeleting ? "Excluindo..." : "Excluir"}
              </ButtonText>
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

    </ScrollView>
  );
}
