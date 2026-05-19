/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'panda-pink': '#FBC0D6',
        'panda-light-pink': '#FDE8F0',
        'panda-cream': '#FFFBF7',
        'panda-dark': '#2D2D2D',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      backgroundImage: {
        'floral-pattern': "url('data:image/svg+xml,%3Csvg width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Ccircle cx=\"20\" cy=\"20\" r=\"5\" fill=\"%23FBC0D6\" opacity=\"0.1\"/%3E%3Ccircle cx=\"80\" cy=\"80\" r=\"8\" fill=\"%23FBC0D6\" opacity=\"0.08\"/%3E%3Ccircle cx=\"70\" cy=\"30\" r=\"6\" fill=\"%23FBC0D6\" opacity=\"0.1\"/%3E%3Ccircle cx=\"30\" cy=\"70\" r=\"7\" fill=\"%23FBC0D6\" opacity=\"0.09\"/%3E%3C/svg%3E')",
      },
    },
  },
  plugins: [],
}
