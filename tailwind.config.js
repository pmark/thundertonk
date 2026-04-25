/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        // 'eastwood' will be your utility name: font-eastwood
        'eastwood': ['Eastwood', 'sans-serif'], 
      },
    },
  },
  plugins: [],
}
