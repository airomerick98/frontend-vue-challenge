
export default {

  content: [

    "./app/components/**/*.{vue,js,ts}",

    "./app/layouts/**/*.vue",

    "./app/pages/**/*.vue",

    "./app/composables/**/*.{js,ts}",

    "./app/plugins/**/*.{js,ts}",

    "./app/app.vue"

  ],

  theme: {

    extend: {

      colors: {

        primary: {
          DEFAULT: "#19C5A9",
          hover: "#15A892"
        },

        gray: {
            DEFAULT: '#686868',
        },

        white: {
            DEFAULT: '#FFFFFF'
        },

        text: {

          primary: "#666666",

          secondary: "#060F26"

        },

        green: { 
            DEFAULT: '#00E3C2'
        },

        border: {

          DEFAULT: "#E5E7EB"

        },

        error: {

          DEFAULT: "#EB5757"

        },

        brown: {
            DEFAULT: '#7B3F0A',
        },

        blue: {
            DEFAULT: '#082774',
        }

      }

    }

  },

  plugins: []

}