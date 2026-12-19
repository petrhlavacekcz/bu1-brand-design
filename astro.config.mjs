// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightCodeblockFullscreen from 'starlight-codeblock-fullscreen';
import starlightPageActions from 'starlight-page-actions';
import cleanMarkdown from './src/plugins/clean-markdown.mjs';

// https://astro.build/config
export default defineConfig({
	site: 'https://petrhlavacekcz.github.io',
	base: '/bu1-brand-design',
	integrations: [
		starlight({
			plugins: [
				starlightCodeblockFullscreen({
					fullscreenButtonTooltip: 'Otevřít na celou obrazovku',
					addToUntitledBlocks: true,
				}),
				starlightPageActions({
					baseUrl: 'https://petrhlavacekcz.github.io/bu1-brand-design',
					prompt:
						'Stránka {url} je archiv BU1. Použij ji pouze k popisu historie. Aktuální pravidla spravuje BU1 v Design 20.',
					share: false,
					actions: {
						chatgpt: true,
						claude: true,
						t3chat: false,
						v0: false,
						markdown: true,
					},
				}),
			],
			logo: {
				src: './src/assets/bu1sport-logo.svg',
				replacesTitle: false,
				alt: 'BU1SPORT',
			},
			customCss: ['./src/styles/starlight.css'],
			title: 'Archiv BU1 · Neplatná pravidla',
			disable404Route: true,
			description: 'Historický manuál BU1. Pro nové výstupy platí Design 20.',
			sidebar: [
				{
					label: 'Brand',
					autogenerate: { directory: 'brand' },
				},
				{
					label: 'Design',
					autogenerate: { directory: 'design' },
				},
				{
					label: 'Ecommerce',
					autogenerate: { directory: 'ecommerce' },
				},
				{
					label: 'AI',
					autogenerate: { directory: 'ai' },
				},
				{
					label: 'Governance',
					autogenerate: { directory: 'governance' },
				},
				{
					label: 'Templates',
					autogenerate: { directory: 'templates' },
				},
			],
		}),
		cleanMarkdown(),
	],
});
