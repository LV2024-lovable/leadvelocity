import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		screens: {
			sm: '640px',
			md: '761px',
			lg: '1024px',
			xl: '1241px',
			'2xl': '1536px',
		},
		extend: {
			fontFamily: {
				// Geist voor koppen en tekst, Geist Mono voor labels (redesign 2026-12-10). `display`/`body` blijven als alias.
				sans: ['Geist', '"Geist Fallback"', 'ui-sans-serif', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
				display: ['Geist', '"Geist Fallback"', 'ui-sans-serif', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
				body: ['Geist', '"Geist Fallback"', 'ui-sans-serif', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
				mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
			},
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))',
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				// Lead Velocity — OrbAI-richting (spec 2026-11-04 §4): wit en lichtgrijs, ink voor contrast,
				// lime alleen als vlak achter ink-tekst of als accent op ink, nooit als tekst op wit.
				// Redesign 2026-12-10: tokens uit docs/reference-design-audit.md, zie docs/design-system.md.
				nx: {
					ink: '#0E0E0E',
					night: '#0B0B0D',
					panel: '#141416',
					grey: '#F4F4F4',
					body: '#5D5D5D',
					'on-dark': '#A3A3A3',
					faint: '#9A9A9A',
					blue: '#3A7AF2',
					'blue-hover': '#4F89F4',
					orange: '#F04B18',
				},
				lv: {
					bg: '#FFFFFF',
					surface: '#F4F5F5',
					ink: '#111414',
					lime: '#C8FF00',
					muted: '#5B6362',
					line: '#E3E6E5',
					// Afgeleid; blijven bestaan voor bestaande pagina's
					paper: '#F4F5F5',
					raised: '#F4F5F5',
					card: '#EEF0EF',
					'card-hover': '#E6E9E8',
					body: '#3E4645',
					faint: '#8A9290',
					'line-soft': '#ECEEED',
					'lime-soft': '#F1FFC2',
					'lime-ink': '#4D6B00',
				},
			},
			// Beweging (redesign 2026-12-10): curves en duren uit de referentie, als benoemde tokens.
			transitionTimingFunction: {
				nx: 'cubic-bezier(0.22, 0.9, 0.26, 1)',
				expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
				spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
			},
			transitionDuration: { '600': '600ms', '900': '900ms', '1100': '1100ms' },
			transitionDelay: { '120': '120ms' },
			boxShadow: {
				// Zwevende kaart: zacht en diep
				float: '0 1px 2px rgba(17,20,20,0.04), 0 10px 24px -12px rgba(17,20,20,0.14), 0 36px 72px -36px rgba(17,20,20,0.22)',
				'float-lg': '0 2px 4px rgba(17,20,20,0.05), 0 16px 32px -14px rgba(17,20,20,0.18), 0 48px 88px -40px rgba(17,20,20,0.28)',
				// Primaire knop met diepte
				button: 'inset 0 1px 0 rgba(255,255,255,0.14), 0 1px 2px rgba(17,20,20,0.20), 0 8px 18px -6px rgba(17,20,20,0.45)',
				'button-light': '0 1px 2px rgba(17,20,20,0.06), 0 6px 14px -6px rgba(17,20,20,0.20)',
			},
			borderRadius: {
				panel: '24px',
				menu: '26px',
				tile: '20px',
				icon: '14px',
				card: '24px',
				button: '12px',
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: { height: '0', opacity: '0' },
					to: { height: 'var(--radix-accordion-content-height)', opacity: '1' }
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)', opacity: '1' },
					to: { height: '0', opacity: '0' }
				},
				'fade-in-up': {
					from: { opacity: '0', transform: 'translateY(30px)' },
					to: { opacity: '1', transform: 'translateY(0)' }
				},
				'fade-in': {
					from: { opacity: '0' },
					to: { opacity: '1' }
				},
				'marquee': {
					from: { transform: 'translateX(0)' },
					to: { transform: 'translateX(-50%)' }
				},
				'rise': {
					from: { opacity: '0', transform: 'translateY(14px)' },
					to: { opacity: '1', transform: 'translateY(0)' }
				},
				'page-in': {
					from: { opacity: '0' },
					to: { opacity: '1' }
				},
				'menu-in': {
					from: { opacity: '0', transform: 'translateY(-6px) scale(0.98)' },
					to: { opacity: '1', transform: 'translateY(0) scale(1)' }
				},
				'float': {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(-8px)' }
				},
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'fade-in-up': 'fade-in-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
				'fade-in': 'fade-in 0.5s ease-out forwards',
				'marquee': 'marquee 30s linear infinite',
				'rise': 'rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) both',
				'page-in': 'page-in 0.25s ease-out both',
				'menu-in': 'menu-in 0.2s cubic-bezier(0.16, 1, 0.3, 1) both',
				'float': 'float 7s ease-in-out infinite',
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
