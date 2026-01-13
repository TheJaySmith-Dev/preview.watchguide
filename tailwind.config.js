/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: 'var(--background)',
                surface: 'var(--surface)',
                accent: 'var(--accent)',
            },
            fontFamily: {
                sans: ['"SF Pro Text"', 'system-ui', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
