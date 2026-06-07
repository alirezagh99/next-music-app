import {
  Button,
  createSystem,
  defaultConfig,
  defineConfig,
} from "@chakra-ui/react";

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        gray: {
          100: { value: "#F5f5f5" },
          200: { value: "#E5E5E5" },
          300: { value: "#E0E0E0" },
          400: { value: "#BDBDBD" },
          500: { value: "#9E9E9E" },
          600: { value: "#757575" },
          700: { value: "#616161" },
          800: { value: "#424242" },
          900: { value: "#212121" },
        },
      },
    },
  },
  preflight: false,
});

export const system = createSystem(defaultConfig, config);
