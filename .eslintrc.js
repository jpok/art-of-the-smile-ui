module.exports = {
  root: true,
  env: {
    browser: true,
    node: true,
  },
  extends: [
    '@nuxtjs/eslint-config-typescript',
    'plugin:nuxt/recommended',
    'prettier',
  ],
  plugins: [],
  // The Next.js rebuild in new-site/ has its own flat ESLint config and is linted
  // by its own CI job; this Nuxt config can't parse it.
  ignorePatterns: ['new-site/'],
  // add your custom rules here
  rules: {},
}
