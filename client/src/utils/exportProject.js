
import { detectDependencies } from './sandpackUtils'

const createSlug = (value) =>
  (value || 'my-website')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'my-website'

const escapeHtml = (value) =>
  String(value || 'My Website')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

export async function exportProjectZip(project) {
  if (!project?.files) return

  try {
    const JSZip = (await import('jszip')).default
    const { saveAs } = await import('file-saver')

    const zip = new JSZip()
    const projectName = project.name || 'My Website'
    const projectSlug = createSlug(projectName)

    // Normalize project files to plain strings.
    const fileMap = {}

    for (const [path, content] of Object.entries(project.files)) {
      const normalizedPath = path.startsWith('/')
        ? path.slice(1)
        : path

      const fileContent =
        typeof content === 'string'
          ? content
          : content?.content || ''

      fileMap[normalizedPath] = fileContent
    }

    const detectedDependencies = detectDependencies(fileMap)

    // Project package configuration.
    zip.file(
      'package.json',
      JSON.stringify(
        {
          name: projectSlug,
          private: true,
          version: '0.1.0',
          type: 'module',
          scripts: {
            dev: 'vite',
            build: 'vite build',
            preview: 'vite preview',
          },
          dependencies: {
            react: '^18.2.0',
            'react-dom': '^18.2.0',
            ...detectedDependencies,
          },
          devDependencies: {
            '@vitejs/plugin-react': '^4.2.0',
            vite: '^5.0.0',
            tailwindcss: '^3.4.0',
            autoprefixer: '^10.4.0',
            postcss: '^8.4.0',
          },
        },
        null,
        2
      )
    )

    // Vite configuration.
    zip.file(
      'vite.config.js',
      `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  esbuild: {
    loader: 'jsx',
    include: /src\\/.*\\.jsx?$/,
    exclude: [],
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        '.js': 'jsx',
      },
    },
  },
});
`
    )

    // HTML entry point.
    zip.file(
      'index.html',
      `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#ffffff" />
  <title>${escapeHtml(projectName)}</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body>
  <div id="root"></div>
  <script type="module" src="/src/index.jsx"></script>
</body>
</html>
`
    )

    // React entry point.
    zip.file(
      'src/index.jsx',
      `import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

createRoot(document.getElementById('root')).render(<App />);
`
    )

    // Add generated project files.
    for (const [path, content] of Object.entries(fileMap)) {
      zip.file(`src/${path}`, content)
    }

    const blob = await zip.generateAsync({
      type: 'blob',
      compression: 'DEFLATE',
      compressionOptions: {
        level: 6,
      },
    })

    saveAs(blob, `${projectSlug}.zip`)
  } catch (error) {
    console.error('Export project error:', error)
  }
}
