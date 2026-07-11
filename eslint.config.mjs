import nx from '@nx/eslint-plugin';

export default [
  ...nx.configs['flat/base'],
  ...nx.configs['flat/typescript'],
  ...nx.configs['flat/javascript'],
  {
    ignores: ['**/dist', '**/out-tsc', '**/vitest.config.*.timestamp*'],
  },
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    rules: {
      '@nx/enforce-module-boundaries': [
        'error',
        {
          enforceBuildableLibDependency: true,
          allow: [
            '^.*/eslint(\\.base)?\\.config\\.[cm]?[jt]s$',
            '^../../tokens/src/lib/_foundation\\.scss$',
          ],
          depConstraints: [
            {
              sourceTag: 'brand:morrow',
              onlyDependOnLibsWithTags: ['brand:morrow', 'scope:shared'],
            },
            {
              sourceTag: 'brand:fieldwork',
              onlyDependOnLibsWithTags: ['brand:fieldwork', 'scope:shared'],
            },
            {
              sourceTag: 'brand:afterlight',
              onlyDependOnLibsWithTags: ['brand:afterlight', 'scope:shared'],
            },
            {
              sourceTag: 'brand:portfolio',
              onlyDependOnLibsWithTags: ['brand:portfolio', 'scope:shared'],
            },
            {
              sourceTag: 'scope:shared',
              onlyDependOnLibsWithTags: ['scope:shared'],
            },
          ],
        },
      ],
    },
  },
  {
    files: [
      '**/*.ts',
      '**/*.tsx',
      '**/*.cts',
      '**/*.mts',
      '**/*.js',
      '**/*.jsx',
      '**/*.cjs',
      '**/*.mjs',
    ],
    // Override or add rules here
    rules: {},
  },
];
