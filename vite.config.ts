//import { defineConfig } from 'vite'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react-swc' //speedy Web Compiler reemplaza babel
//import {FirstStepsApp} from './FirstStepsApp'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test:{
    environment: 'jsdom',
    globals: true
  }
})
