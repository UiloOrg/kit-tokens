import { defineUiloConfig } from '@uilo/config/docs';

export default defineUiloConfig({
  docs: {
    package: {
      kind: 'library',
      name: '@uilo/kit-tokens',
      slug: 'kit-tokens',
      siteId: 'kit',
      sitePath: 'components/kit-tokens',
      category: {"zh-CN":"通用","en-US":"Commons"},
      readmeBanner: {"light":"./assets/uilo-kit-lockup.svg","dark":"./assets/uilo-kit-lockup-dark.svg","alt":"Uilo Kit","width":168},
    },
  },
});
