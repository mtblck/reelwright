import kit from 'site-kit/eslint'

export default [
  ...kit,
  { ignores: ['public/**/*.isogram.js'] },
  // Data files are long by nature.
  { files: ['src/catalog.js', 'src/catalog-notes.js'], rules: { 'max-lines': 'off' } },
]
