const fs = require('fs');
const path = require('path');

const filePath = path.resolve(__dirname, '../node_modules/react-native-css-interop/dist/metro/index.js');
let src = fs.readFileSync(filePath, 'utf8');

// Replace the entire ensureFileSystemPatched function with a safe version
const safeImpl = `function ensureFileSystemPatched(fs) {
    if (!fs.getSha1) {
        // Metro version does not expose getSha1 — skip patching safely
        return fs;
    }
    if (!fs.getSha1.__css_interop_patched) {
        const original_getSha1 = fs.getSha1.bind(fs);
        fs.getSha1 = (filename) => {
            if (virtualModules.has(filename)) {
                return \`\${filename}-\${Date.now()}\`;
            }
            return original_getSha1(filename);
        };
        fs.getSha1.__css_interop_patched = true;
    }
    return fs;
}`;

// Match the function regardless of minor whitespace/content differences
const fnRegex = /function ensureFileSystemPatched\(fs\) \{[\s\S]*?^\}/m;
if (fnRegex.test(src)) {
  src = src.replace(fnRegex, safeImpl);
  fs.writeFileSync(filePath, src);
  console.log('✓ ensureFileSystemPatched patched successfully');
} else {
  console.log('⚠ Pattern not found — may already be patched or file changed');
}
