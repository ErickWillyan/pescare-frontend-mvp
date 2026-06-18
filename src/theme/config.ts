import { config as defaultConfig } from "@gluestack-ui/config";

export const config = {
  ...defaultConfig,
  tokens: {
    ...defaultConfig.tokens,
    fonts: {
      heading: "Sora_700Bold",
      body: "Sora_400Regular",
      mono: "Sora_400Regular",
    },
  },
};
