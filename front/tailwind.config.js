/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
    darkMode: 'class', // Agregando dark mode
    theme: {
        extend: {
            fontFamily: {
                // Tipografías asignadas por propósito
                serif: ['"Playfair Display"', 'serif'],
                sans: ['Montserrat', 'sans-serif'],
                body: ['Montserrat', 'sans-serif'],
                display: ['"Libre Baskerville"', 'serif'],
            },
            // Transiciones suaves para feedback elegante
            transitionProperty: {
                colors: 'background-color, border-color, color, fill, stroke',
                spacing: 'margin, padding',
            },
            transitionDuration: {
                DEFAULT: '200ms',
            },
            // Opcional: puedes definir sombras personalizadas si querés agregar profundidad en elementos como tarjetas, modales, etc.
            boxShadow: {
                aura: '0 4px 12px rgba(0, 0, 0, 0.05)',
                auraDark: '0 4px 12px rgba(0, 0, 0, 0.3)',
            },
        },
    },
    variants: {
        extend: {
            backgroundColor: ['dark', 'hover', 'focus', 'active', 'group-hover'],
            textColor: ['dark', 'hover', 'focus', 'group-hover'],
            borderColor: ['dark', 'focus', 'hover'],
            ringColor: ['dark', 'focus'],
            boxShadow: ['dark', 'hover', 'focus'],
            scale: ['hover', 'focus'],
            opacity: ['hover', 'focus', 'disabled'],
            translate: ['group-hover'],
        },
    },
    plugins: [
        require('@tailwindcss/forms'), // Mejora formularios (accesibilidad, estilo)
        require('@tailwindcss/typography'), // Para textos ricos (como en el blog o sobre nosotros)
        require('@tailwindcss/aspect-ratio'), // Para mantener proporciones en imágenes (product cards, hero, etc.)
    ],
};
