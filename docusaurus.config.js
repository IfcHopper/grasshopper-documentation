// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'IfcHopper',
  tagline: 'openBIM in Rhino and Grasshopper: CRUD on native IFC files',
  favicon: 'img/ifchopper.ico',
  headTags: [
    {
      tagName: 'link',
      attributes: {
        rel: 'icon',
        type: 'image/svg+xml',
        sizes: 'any',
        href: '/grasshopper-documentation/img/ifchopper.svg',
      },
    },
  ],

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://ifchopper.github.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/grasshopper-documentation/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'IfcHopper', // Usually your GitHub org/user name.
  projectName: 'grasshopper-documentation', // Usually your repo name.
  deploymentBranch: 'gh-pages',
  
  trailingSlash: false,
  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/', // Serve the docs at the site's root
          sidebarPath: require.resolve('./sidebars.js'),
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          // Released 1.2 is served at the root and 1.1 and 1.0 stay in the version menu; development docs (/next) and the 1.0 prereleases are available only by direct links.
          lastVersion: '1.2',
          versions: {
            current: {
              label: 'Unreleased',
              path: 'next',
              banner: 'unreleased',
              noIndex: true,
            },
            '1.2': {
              label: 'v1.2',
              banner: 'none',
            },
            '1.1': {
              label: 'v1.1',
              banner: 'none',
            },
            '1.0': {
              label: 'v1.0',
              banner: 'none',
            },
            '1.0.0-rc.1': {
              label: 'v1.0.0-rc.1',
              banner: 'none',
              noIndex: true,
            },
            '1.0.0-beta.5': {
              label: 'v1.0.0-beta.5',
              banner: 'none',
              noIndex: true,
            },
            '1.0.0-beta.4': {
              label: 'v1.0.0-beta.4',
              banner: 'none',
              noIndex: true,
            },
            '1.0.0-beta.3': {
              label: 'v1.0.0-beta.3',
              banner: 'none',
              noIndex: true,
            },
            '0.1': {
              label: 'v0.1 (IfcHopperShell)',
            },
          },
        },
        blog: false,
        // blog: {
        //   showReadingTime: true,
        //   feedOptions: {
        //     type: ['rss', 'atom'],
        //     xslt: true,
        //   },
        //   // Please change this to your repo.
        //   // Remove this to remove the "edit this page" links.
        //   editUrl:
        //     'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        //   // Useful options to enforce blogging best practices
        //   onInlineTags: 'warn',
        //   onInlineAuthors: 'warn',
        //   onUntruncatedBlogPosts: 'warn',
        // },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
      // Replace with your project's social card
      image: 'img/docusaurus-social-card.jpg',
      colorMode: {
        defaultMode: 'light',
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },
      // colorMode: {
      //   respectPrefersColorScheme: true,
      // },
      navbar: {
        title: 'IfcHopper',
        logo: {
          alt: 'IfcHopper Logo',
          src: 'img/ifchopper.svg',
        },
        items: [
          // {
          //   type: 'docSidebar',
          //   sidebarId: 'tutorialSidebar',
          //   position: 'left',
          //   label: 'Tutorial',
          // },
          {
            type: 'docsVersionDropdown',
            position: 'right',
            versions: ['1.2', '1.1', '1.0', '0.1'],
          },
          {
            href: 'https://github.com/IfcHopper/grasshopper-code',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        // style: 'dark',
        // links: [
        //   {
        //     title: 'Docs',
        //     items: [
        //       {
        //         label: 'Tutorial',
        //         to: '/docs/intro',
        //       },
        //     ],
        //   },
        //   {
        //     title: 'Community',
        //     items: [
        //       {
        //         label: 'Stack Overflow',
        //         href: 'https://stackoverflow.com/questions/tagged/docusaurus',
        //       },
        //       {
        //         label: 'Discord',
        //         href: 'https://discordapp.com/invite/docusaurus',
        //       },
        //       {
        //         label: 'X',
        //         href: 'https://x.com/docusaurus',
        //       },
        //     ],
        //   },
        //   {
        //     title: 'More',
        //     items: [
        //       {
        //         label: 'GitHub',
        //         href: 'https://github.com/facebook/docusaurus',
        //       },
        //     ],
        //   },
        // ],
        copyright: 'IfcHopper is open source, licensed under the LGPL-3.0.',
      },
      // prism: {
      //   theme: prismThemes.github,
      //   darkTheme: prismThemes.dracula,
      // },
    }),
};

export default config;
