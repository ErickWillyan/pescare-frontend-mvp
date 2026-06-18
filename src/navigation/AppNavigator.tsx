import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { BasicInfoStep } from "@/screens/FishingRecordWizard/BasicInfoStep";
import { LocationStep } from "@/screens/FishingRecordWizard/LocationStep";
import { CatchResultStep } from "@/screens/FishingRecordWizard/CatchResultStep";
import { TargetGroupStep } from "@/screens/FishingRecordWizard/TargetGroupStep";
import { CommercializationStep } from "@/screens/FishingRecordWizard/CommercializationStep";
import { FishingHistoryListScreen } from "@/screens/History/FishingHistoryListScreen";
import { FishingRecordDetailScreen } from "@/screens/History/FishingRecordDetailScreen";

import { RootStackParamList } from "./types";

const Stack = createNativeStackNavigator<RootStackParamList>();

const sharedHeaderOptions = {
  headerStyle: { backgroundColor: "#ffffff" },
  headerTintColor: "#0DA6F2",
  headerTitleStyle: { fontFamily: "Sora_700Bold", color: "#111111", fontSize: 17 },
  headerTitleAlign: "center" as const,
  headerShadowVisible: false,
  headerBackTitleVisible: false,
};

const wizardHeaderOptions = {
  ...sharedHeaderOptions,
  title: "Registro de pesca",
};

export function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="FishingHistoryList"
      screenOptions={sharedHeaderOptions}
    >
      <Stack.Screen
        name="FishingHistoryList"
        component={FishingHistoryListScreen}
        options={{ title: "Histórico de pescas" }}
      />
      <Stack.Screen
        name="BasicInfoStep"
        component={BasicInfoStep}
        options={wizardHeaderOptions}
      />
      <Stack.Screen
        name="LocationStep"
        component={LocationStep}
        options={wizardHeaderOptions}
      />
      <Stack.Screen
        name="CatchResultStep"
        component={CatchResultStep}
        options={wizardHeaderOptions}
      />
      <Stack.Screen
        name="TargetGroupStep"
        component={TargetGroupStep}
        options={wizardHeaderOptions}
      />
      <Stack.Screen
        name="CommercializationStep"
        component={CommercializationStep}
        options={wizardHeaderOptions}
      />
      <Stack.Screen
        name="FishingRecordDetail"
        component={FishingRecordDetailScreen}
        options={{
          title: "Detalhe da pesca",
          headerStyle: { backgroundColor: "#0DA6F2" },
          headerTintColor: "#ffffff",
          headerTitleStyle: { fontFamily: "Sora_700Bold", color: "#ffffff", fontSize: 17 },
          headerShadowVisible: false,
          headerBackTitleVisible: false,
        }}
      />
    </Stack.Navigator>
  );
}
