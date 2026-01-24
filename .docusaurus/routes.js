import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/docs',
    component: ComponentCreator('/docs', 'd53'),
    routes: [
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
        path: '/docs/suggestdiy',
        component: ComponentCreator('/docs/suggestdiy', '0d9'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/docs/suggesthelper',
        component: ComponentCreator('/docs/suggesthelper', '8fb'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/docs/suggestwrong',
        component: ComponentCreator('/docs/suggestwrong', 'd5b'),
        exact: true,
        sidebar: "tutorialSidebar"
      }
    ]
  },
  {
    path: '/',
    component: ComponentCreator('/', 'e97'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
