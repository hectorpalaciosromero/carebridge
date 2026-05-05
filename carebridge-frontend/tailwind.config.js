/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './src/**/*.{html,ts,scss}'
    ],
    theme: {
        extend: {
            colors: {
                clinical: {
                    50: '#f0f9ff',
                    100: '#e0f2fe',
                    200: '#bae6fd',
                    300: '#7dd3fc',
                    400: '#38bdf8',
                    500: '#0ea5e9',
                    600: '#0284c7',
                    700: '#0369a1',
                    800: '#075985',
                    900: '#0c4a6e',
                },
                success: { DEFAULT: '#22c55e', light: '#dcfce7', dark: '#166534' },
                warning: { DEFAULT: '#f59e0b', light: '#fef9c3', dark: '#854d0e' },
                danger: { DEFAULT: '#ef4444', light: '#fee2e2', dark: '#991b1b' },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            boxShadow: {
                card: '0 1px 3px rgba(0,0,0,.05), 0 1px 2px rgba(0,0,0,.04)',
                'card-hover': '0 4px 12px rgba(0,0,0,.08)',
            },
            borderRadius: {
                xl: '0.85rem',
                '2xl': '1.25rem',
            },
        },
    },
    plugins: [],
};
