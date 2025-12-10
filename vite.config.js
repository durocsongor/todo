import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
  base: 'https://github.com/durocsongor/todo.git/todo/', // <<< FONTOS: repo neve + perjel a végén
})