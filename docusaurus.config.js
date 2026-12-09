// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const lightCodeTheme = require('prism-react-renderer/themes/github');
const darkCodeTheme = require('prism-react-renderer/themes/dracula');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: '雪绘Botの使用文档',
  tagline: '开始你的Orzmic查分之旅吧！',
  favicon: 'img/Yukie.ico',

  // Set the production url of your site here
  url: 'https://YukieBot.top',
  // Set the /<baseUrl>/ pathname under which your site is served
  baseUrl: '/',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internalization, you can use this field to set useful
  // metadata like html lang. For example, if your site is Chinese, you may want
  // to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.

        },

        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/title.jpg',
      navbar: {
        title: '雪绘Botの使用文档',
        logo: {
          alt: 'My Site Logo',
          src: 'img/Yukie.ico',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Start',
          },

          {
            href: 'https://p.danieluu.top:39000/YukieBot/alias',
            label: '别名图鉴',
            position: 'left',
          },

          {
            href: 'https://p.danieluu.top:39000/YukieBot/bind',
            label: '云端存档',
            position: 'left',
          },

          {
            href: 'https://github.com/YukieBot',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'light',
        links: [
          {
            title: 'Docs',
            items: [
              {
                label: '关于我们',
                to: '/docs/intro',
              },
              {
                label: '使用说明',
                to: '/docs/help',
              },
              {
                label: '网页工具站',
                href: 'https://p.danieluu.top:39000/YukieBot/',
              },
              
            ],
          },
          {
            title: '友情链接',
            items: [
              {
                label: 'Orzmic官方的哔哩哔哩主页',
                href: 'https://space.bilibili.com/516654019',
              },
              {
                label: 'Orzmic下载-好游快爆(推荐)',
                href: 'https://www.3839.com/a/131304.htm',
              },
              {
                label: 'Orzmic下载-Konmai音游下载站616sb',
                href: 'https://616.sb/#O',
              }


            ],
          },
          {
            title: '更多',
            items: [

              {
                label: '我们的频道',
                href: 'https://pd.qq.com/s/az6p6nc5i',
              },
              {
                label: 'Orzmic存档上传器下载',
                href: 'https://danieluu.lanzoum.com/b00ctmycyf',
              },
              {
                label: 'OrzRc导出为csv工具',
                href: 'https://orztool.github.io/',
              },
              {
                label: '参与我们的文档工作',
                href: 'https://github.com/yukiebot/yukiebot.github.io/',
              },

            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Orzmic查分团队`,
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
      },
    }),
  // Add the Cloudflare Web Analytics script
  scripts: [
    {
      src: 'https://static.cloudflareinsights.com/beacon.min.js',
      async: true,
      'data-cf-beacon': '{"token": "e98bea798ef54650888267023399d347"}',
    },
  ],
};


module.exports = config;
