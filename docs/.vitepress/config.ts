import { defineConfig } from 'vitepress'

export default defineConfig({
    title: 'YARG Campaign Companion',
    description: 'Career-mode tours, records and trophies for YARG',
    base: process.env.DOCS_BASE ?? '/',
    cleanUrls: false,
    lastUpdated: true,
    appearance: 'force-dark',
    themeConfig: {
        search: { provider: 'local' },
        outline: 'deep',
        nav: [{ text: 'Guide', link: '/' }],
        sidebar: [
            {
                text: 'Using the app',
                items: [
                    { text: 'Overview', link: '/' },
                    { text: 'Tours', link: '/tours' },
                    { text: 'How progression works', link: '/progression' },
                    { text: 'Career and trophies', link: '/career' },
                    { text: 'Band', link: '/band' },
                    { text: 'Custom tours', link: '/custom-tours' },
                    { text: 'Song player and album art', link: '/player' },
                    { text: 'YARG career export', link: '/career-export' },
                ],
            },
            {
                text: 'Running it',
                items: [{ text: 'Installation', link: '/installation' }],
            },
        ],
        socialLinks: [{ icon: 'github', link: 'https://github.com/justsomebody42/YARG-Campaign-Companion' }],
    },
})
