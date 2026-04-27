import { defineNuxtConfig } from "nuxt/config";

export default defineNuxtConfig({

  modules: [
    '@pinia/nuxt',
    '@nuxtjs/tailwindcss'
  ],

  // css: ['./assets/css/main.css'],

  devtools: { enabled: true },

  typescript: {
    strict: true
  }

});