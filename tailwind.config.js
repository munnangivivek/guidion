/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#00D9FF',
                    50: '#B8F5FF',
                    100: '#A3F2FF',
                    200: '#7AEDFF',
                    300: '#52E8FF',
                    400: '#29E3FF',
                    500: '#00D9FF',
                    600: '#00A8C7',
                    700: '#00778F',
                    800: '#004657',
                    900: '#00151F',
                },
                dark: {
                    DEFAULT: '#0F172A',
                    50: '#334155',
                    100: '#1E293B',
                    200: '#0F172A',
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
