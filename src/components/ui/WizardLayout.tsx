import {
  Box,
  Button,
  ButtonIcon,
  ButtonText,
  Pressable,
  ScrollView,
} from "@gluestack-ui/themed";
import { ReactNode, useEffect } from "react";
import { useNavigation } from "@react-navigation/native";
import Svg, { Path, Circle, Polyline } from "react-native-svg";

interface WizardLayoutProps {
  title: string;
  children: ReactNode;
  onBack?: () => void;
  onNext: () => void;
  nextLabel?: string;
  onSaveDraft?: () => void;
}

function SaveDraftIcon() {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path
        d="M17 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V7L17 3Z"
        stroke="#ffffff"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M17 21V13H7V21"
        stroke="#ffffff"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M7 3V8H15"
        stroke="#ffffff"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function ArrowLeftIcon() {
  return (
    <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <Path
        d="M19 12H5M5 12L12 19M5 12L12 5"
        stroke="#374151"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function ArrowRightIcon({ color = "#ffffff" }: { color?: string }) {
  return (
    <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <Path
        d="M5 12H19M19 12L12 5M19 12L12 19"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function CheckCircleIcon() {
  return (
    <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="9" stroke="#ffffff" strokeWidth={2} />
      <Polyline
        points="9 12 11 14 15 10"
        stroke="#ffffff"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function WizardLayout({
  title,
  children,
  onBack,
  onNext,
  nextLabel = "Próximo",
  onSaveDraft,
}: WizardLayoutProps) {
  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({
      title,
      headerRight: onSaveDraft
        ? () => (
            <Pressable
              onPress={onSaveDraft}
              bg="#0DA6F2"
              borderRadius="$lg"
              p="$2"
              mr="$3"
            >
              <SaveDraftIcon />
            </Pressable>
          )
        : undefined,
    });
  }, [navigation, title, onSaveDraft]);

  const isFinalizar = nextLabel === "Finalizar" || nextLabel.includes("Salv");

  return (
    <Box flex={1} bg="$white" px="$4" pt="$4" pb="$4">
      <ScrollView flex={1} showsVerticalScrollIndicator={false}>
        {children}
      </ScrollView>

      <Box flexDirection="row" justifyContent="space-between" mt="$4" gap="$3">
        {onBack ? (
          <Button
            flex={1}
            variant="outline"
            borderColor="$borderLight300"
            borderRadius="$xl"
            onPress={onBack}
            gap="$2"
          >
            <ArrowLeftIcon />
            <ButtonText color="$textLight700" fontWeight="$medium">
              Anterior
            </ButtonText>
          </Button>
        ) : null}
        <Button
          flex={1}
          borderRadius="$xl"
          sx={{ bg: "#0DA6F2" }}
          onPress={onNext}
          gap="$2"
        >
          <ButtonText color="$white" fontWeight="$medium">
            {isFinalizar ? nextLabel : "Próximo"}
          </ButtonText>
          {isFinalizar ? <CheckCircleIcon /> : <ArrowRightIcon />}
        </Button>
      </Box>
    </Box>
  );
}
