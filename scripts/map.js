const fg = require('fast-glob');
const fs = require('fs').promises;

(async () => {
    const files = await fg(['source/**/*.{js,jsx,ts,tsx}'], { dot: false });
    const map = Object.fromEntries(files.map((f) => [f.replace(/\\/g, '/'), 'build/editor.js']));
    await fs.writeFile('build/map.json', JSON.stringify(map, null, 2));
})();