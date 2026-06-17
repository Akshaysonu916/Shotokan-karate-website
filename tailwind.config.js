/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#111111",
                secondary: "#1F2937",
                accent: "#B91C1C",
                "bg-primary": "#FFFFFF",
                "bg-secondary": "#F8FAFC",
                "text-primary": "#111827",
            },
            fontFamily: {
                heading: ["Poppins", "sans-serif"],
                body: ["Inter", "sans-serif"],
            }
        },
    },
    plugins: [],
}
