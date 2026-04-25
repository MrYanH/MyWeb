import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'MrYanH',
  description: '后端/全栈工程师 — 学习笔记、技术分享、项目总结',
  cleanUrls: true,
  lastUpdated: true,

  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '笔记', link: '/notes/' },
      { text: '分享', link: '/blog/' },
      { text: '项目', link: '/projects/' },
      { text: '关于', link: '/about' },
    ],

    sidebar: {
      '/notes/': [
        {
          text: '入门',
          items: [
            { text: '索引', link: '/notes/' },
            { text: 'Getting Started', link: '/notes/getting-started' },
          ],
        },
      ],
      '/blog/': [
        {
          text: '文章',
          items: [
            { text: '索引', link: '/blog/' },
            { text: 'Hello World', link: '/blog/hello-world' },
          ],
        },
      ],
      '/projects/': [
        { text: '项目列表', link: '/projects/' },
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/MrYanH' },
    ],

    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: '搜索文档',
                buttonAriaLabel: '搜索文档',
              },
              modal: {
                noResultsText: '无相关结果',
                resetButtonTitle: '清除查询条件',
                footer: {
                  selectText: '选择',
                  navigateText: '切换',
                  closeText: '关闭',
                },
              },
            },
          },
        },
      },
    },

    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一页', next: '下一页' },
    lastUpdatedText: '最后更新',
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',

    footer: {
      message: 'Built with VitePress',
      copyright: 'Copyright © 2026 MrYanH',
    },
  },
})
