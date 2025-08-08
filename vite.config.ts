import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // IMPORTANT: Change <REPO_NAME> to your repository name for GitHub Pages deployment
  base: '/<REPO_NAME>/'
})