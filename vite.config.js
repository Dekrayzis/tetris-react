const { defineConfig } = require('vite');

module.exports = defineConfig(async () => {
  const { default: react } = await import('@vitejs/plugin-react');

  return {
    // Published on GitHub Pages under the repo's name: the deploy workflow
    // sets BASE_PATH ("/tetris-react/"). Locally it stays at the root.
    base: process.env.BASE_PATH ?? '/',
    plugins: [react()],
    server: {
      port: 5173,
    },
  };
});
