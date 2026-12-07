// CUBE CSS: blocks use BEM-style children (card__title) and exceptions use
// data attributes, so allow `__element` and `--modifier` on kebab-case names.
export default {
  extends: ['stylelint-config-standard-scss'],
  rules: {
    // Blank lines group related tokens (colours, fonts, spacing) in _tokens.scss
    'scss/dollar-variable-empty-line-before': null,
    'selector-class-pattern': [
      '^[a-z][a-z0-9]*(-[a-z0-9]+)*(__[a-z0-9]+(-[a-z0-9]+)*)?(--[a-z0-9]+(-[a-z0-9]+)*)?$',
      { message: 'Use kebab-case, with optional __element / --modifier' },
    ],
  },
};
