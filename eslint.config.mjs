import withNuxt from './.nuxt/eslint.config.mjs'
import prettier from 'eslint-config-prettier'

export default withNuxt(prettier).append({
  rules: {
    'no-console': 'off',
    'vue/multi-word-component-names': 'off',
  },
})
