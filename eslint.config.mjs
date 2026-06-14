import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import prettier from 'eslint-config-prettier';
import globals from 'globals';

export default tseslint.config(
  // Ignora artefatos e a própria config
  {
    ignores: ['node_modules/', 'out/', 'build/', '.remotion/', 'scripts/'],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      globals: { ...globals.browser },
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      // Cenas Remotion: variáveis de tipo only-type e props não usadas com prefixo _ são ok
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      // Permite `any` pontual em helpers de dados/animação, mas avisa
      '@typescript-eslint/no-explicit-any': 'warn',
    },
  },
  // Desliga regras estilísticas que conflitam com o Prettier (deve vir por último)
  prettier,
);
