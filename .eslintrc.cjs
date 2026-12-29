module.exports = {
  root: true,
  ignorePatterns: ["dist", "dist-ssr"],
  parserOptions: { ecmaVersion: "latest", sourceType: "module" },
  env: { es2022: true, node: true },
  extends: ["eslint:recommended"],
  overrides: [
    {
      files: ["src/**/*.{js,jsx}"],
      env: { browser: true, node: false },
      parserOptions: { ecmaFeatures: { jsx: true } },
      settings: { react: { version: "detect" } },
      extends: ["plugin:react/recommended", "plugin:react-hooks/recommended"],
      rules: {
        "react/prop-types": "off",
        "react/no-unescaped-entities": "off",
      },
    },
  ],
};
