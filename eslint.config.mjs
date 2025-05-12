import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),

  // ✅ Add rules override
  {
    files: ["**/*.ts", "**/*.tsx", "**/*.js", "**/*.jsx"],
    rules: {
      // Disable optional chain non-null assertion warning
      "@typescript-eslint/no-non-null-asserted-optional-chain": "off",

      // Disable unused variables warning
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": "off", // just in case typescript version too
    },
  },
];

export default eslintConfig;
