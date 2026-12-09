import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/__docusaurus/debug',
    component: ComponentCreator('/__docusaurus/debug', '82d'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/config',
    component: ComponentCreator('/__docusaurus/debug/config', '959'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/content',
    component: ComponentCreator('/__docusaurus/debug/content', '613'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/globalData',
    component: ComponentCreator('/__docusaurus/debug/globalData', 'f4d'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/metadata',
    component: ComponentCreator('/__docusaurus/debug/metadata', '462'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/registry',
    component: ComponentCreator('/__docusaurus/debug/registry', 'ca8'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/routes',
    component: ComponentCreator('/__docusaurus/debug/routes', '321'),
    exact: true
  },
  {
    path: '/docs',
    component: ComponentCreator('/docs', 'b47'),
    routes: [
      {
        path: '/docs/（过去的章节）/suggestdiy',
        component: ComponentCreator('/docs/（过去的章节）/suggestdiy', '778'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/docs/（过去的章节）/suggesthelper',
        component: ComponentCreator('/docs/（过去的章节）/suggesthelper', 'a88'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/docs/（过去的章节）/suggestwrong',
        component: ComponentCreator('/docs/（过去的章节）/suggestwrong', 'a17'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/docs/alias',
        component: ComponentCreator('/docs/alias', '8fe'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/docs/copyright',
        component: ComponentCreator('/docs/copyright', 'dfc'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/docs/help',
        component: ComponentCreator('/docs/help', '781'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/docs/intro',
        component: ComponentCreator('/docs/intro', 'aed'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/docs/webtools',
        component: ComponentCreator('/docs/webtools', 'bce'),
        exact: true,
        sidebar: "tutorialSidebar"
      }
    ]
  },
  {
    path: '/',
    component: ComponentCreator('/', '11b'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
