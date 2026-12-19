/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	darkMode: 'selector',
	theme: {
		extend: {
			colors: {
				canvas: 'var(--bg)',
				ink: 'var(--ink)',
				body: 'var(--text)',
				muted: 'var(--muted)',
				line: 'var(--border)',
				'line-strong': 'var(--border-strong)',
				aqua: 'var(--aqua)',
				'card-aqua': 'var(--card-aqua)',
				'code-bg': 'var(--code-bg)',
				'btn-bg': 'var(--btn-bg)',
				'btn-text': 'var(--btn-text)',
				'btn-hover': 'var(--btn-hover)',
				'input-bg': 'var(--input-bg)',
			},
			fontFamily: {
				display: [
					'"Bricolage Grotesque"',
					'"Schibsted Grotesk"',
					'-apple-system',
					'BlinkMacSystemFont',
					'sans-serif',
				],
				sans: [
					'"Schibsted Grotesk"',
					'-apple-system',
					'BlinkMacSystemFont',
					'"Segoe UI"',
					'Roboto',
					'sans-serif',
				],
				mono: [
					'"JetBrains Mono"',
					'ui-monospace',
					'SFMono-Regular',
					'Menlo',
					'monospace',
				],
			},
		},
	},
	plugins: [require('@tailwindcss/typography')],
};
