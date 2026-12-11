import turbosnap from 'vite-plugin-turbosnap';

export default {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|ts|tsx)'],
  staticDirs: ['../src/assets/'],

  addons: [
    '@storybook/addon-links',
    '@storybook/addon-a11y',
    '@chromatic-com/storybook',
    '@storybook/addon-docs',
    '@storybook/addon-vitest',
    'storybook-addon-tag-badges',
  ],

  docs: {
    defaultName: 'Overview',
  },

  storySort: [
    {
      method: 'alphabetical',
      order: [
        'Guides',
        'Components (Verified)',
        [
          'Banner (US gov)',
          'Buttons',
          'Checkboxes',
          ['Overview', '*'], // Display the custom Overview page first
          'Expandables',
          'Fieldsets',
          'Headings',
          'Labels',
          'Links',
          'Pagination',
          'Paragraphs',
          'Radio buttons',
          'Tables',
          'Taglines',
          'Text inputs',
          ['Overview', '*'], // Display the custom Overview page first
          'Text introductions',
          'Wells',
        ],
        'Components (Draft)',
        '*',
      ],
    },
  ],

  framework: {
    name: '@storybook/react-vite',
    options: {},
  },

  features: {
    viewport: true,
  },

  async viteFinal(config, { configType }) {
    config.base = process.env.BASE_PATH || config.base;

    // Skip type declaration generation for non-dist builds
    config.plugins = config.plugins.filter(
      (plugin) => plugin.name !== 'vite:dts',
    );

    // load Chromatic's recommended vite plugin for dist builds to create preview-stats.json
    config.plugins = config.plugins.concat(
      turbosnap({
        rootDir: config.root ?? process.cwd(),
      }),
    );

    // return the customized config
    return config;
  },

  typescript: {
    reactDocgen: 'react-docgen-typescript',
  },
};
