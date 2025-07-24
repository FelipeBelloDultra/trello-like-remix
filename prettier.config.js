/** @type {import("prettier").Config} */
const config = {
  printWidth: 120,
  useTabs: false,
  tabWidth: 2,
  semi: true,
  singleQuote: false,
  overrides: [
    {
      files: ["*.yml", "*.yaml", "*.json"],
      options: { tabWidth: 4 },
    },
  ],
};

export default config;
