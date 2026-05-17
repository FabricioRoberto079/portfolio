import antfu from '@antfu/eslint-config'

export default antfu({
  vue: true,
  typescript: true,

  stylistic: {
    indent: 2,
    quotes: 'single',
    semi: false,
  },

  rules: {
    'no-console': 'warn',
    'no-debugger': 'warn',

    'style/comma-dangle': ['error', 'always-multiline'],
    'style/arrow-parens': ['error', 'as-needed'],
    'style/object-curly-spacing': ['error', 'always'],

    'ts/no-explicit-any': 'off',

    'vue/multi-word-component-names': 'off',
    'vue/block-tag-newline': 'error',
    'vue/component-api-style': 'error',
    'vue/component-name-in-template-casing': ['error', 'PascalCase', { registeredComponentsOnly: false }],
    'vue/define-macros-order': 'error',
    'vue/no-empty-component-block': 'error',
    'vue/no-useless-mustaches': 'error',
    'vue/no-useless-v-bind': 'error',
    'vue/padding-line-between-blocks': 'error',
    'vue/prefer-true-attribute-shorthand': 'error',

    'antfu/top-level-function': 'off',
  },

  ignores: ['dist', 'node_modules', '*.d.ts'],
})
