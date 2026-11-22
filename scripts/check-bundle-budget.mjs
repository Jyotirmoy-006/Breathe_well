/**
 * @file check-bundle-budget.mjs
 * @description Asserts that Next.js first-load JavaScript for the home route is strictly under 170 KB gzipped.
 * Reads .next build manifests and calculates the total gzipped size of all initial chunks loaded for '/'.
 */

import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const BUDGET_CEILING_KB = 170;

const buildManifestPath = path.join(process.cwd(), '.next', 'build-manifest.json');
const clientRefManifestPath = path.join(
  process.cwd(),
  '.next',
  'server',
  'app',
  'page_client-reference-manifest.js',
);

if (!fs.existsSync(buildManifestPath)) {
  console.error('Error: .next/build-manifest.json not found. Run "npm run build" first.');
  process.exit(1);
}

const buildManifest = JSON.parse(fs.readFileSync(buildManifestPath, 'utf-8'));
const rscManifestContent = fs.readFileSync(clientRefManifestPath, 'utf-8');

const rootFiles = buildManifest.rootMainFiles || [];

// Parse entryJSFiles JSON from the manifest content
const entryIdx = rscManifestContent.indexOf('"entryJSFiles":');
const entrySub = rscManifestContent.slice(entryIdx + '"entryJSFiles":'.length);
let depth = 0;
let endIdx = 0;
for (let i = 0; i < entrySub.length; i++) {
  if (entrySub[i] === '{') depth++;
  else if (entrySub[i] === '}') {
    depth--;
    if (depth === 0) {
      endIdx = i + 1;
      break;
    }
  }
}
const entryJSFiles = JSON.parse(entrySub.slice(0, endIdx));
const pageFiles = entryJSFiles['[project]/src/app/page'] || [];
const layoutFiles = entryJSFiles['[project]/src/app/layout'] || [];

const allInitial = Array.from(new Set([...rootFiles, ...layoutFiles, ...pageFiles]));

let totalRawBytes = 0;
let totalGzipBytes = 0;
const fileDetails = [];

for (const file of allInitial) {
  const fullPath = path.join(process.cwd(), '.next', file);
  if (fs.existsSync(fullPath)) {
    const fileBuf = fs.readFileSync(fullPath);
    const gzipped = zlib.gzipSync(fileBuf);
    totalRawBytes += fileBuf.length;
    totalGzipBytes += gzipped.length;
    fileDetails.push({
      file,
      rawKb: (fileBuf.length / 1024).toFixed(2),
      gzipKb: (gzipped.length / 1024).toFixed(2),
    });
  }
}

const totalGzipKb = totalGzipBytes / 1024;
const totalRawKb = totalRawBytes / 1024;

console.log('=== Next.js First-Load JS Bundle Breakdown ===');
for (const detail of fileDetails) {
  console.log(
    `  ${detail.file.padEnd(45)} : ${detail.rawKb.padStart(7)} KB raw | ${detail.gzipKb.padStart(6)} KB gzipped`,
  );
}
console.log('==============================================');
console.log(`Total First-Load JS (Raw)    : ${totalRawKb.toFixed(2)} KB`);
console.log(`Total First-Load JS (Gzipped): ${totalGzipKb.toFixed(2)} KB`);
console.log(`Budget Ceiling (Gzipped)     : ${BUDGET_CEILING_KB} KB`);

// Assert heavy packages are not present in any client bundle chunk
const FORBIDDEN_PACKAGES = ['recharts', 'katex', 'moment', 'lodash', 'chart.js'];
for (const file of allInitial) {
  const fullPath = path.join(process.cwd(), '.next', file);
  if (fs.existsSync(fullPath)) {
    const text = fs.readFileSync(fullPath, 'utf-8');
    for (const pkg of FORBIDDEN_PACKAGES) {
      if (text.includes(`/* ${pkg} */`) || text.includes(`node_modules/${pkg}`)) {
        console.error(`❌ Heavy package detected in client bundle: ${pkg} in ${file}`);
        process.exit(1);
      }
    }
  }
}

if (totalGzipKb > BUDGET_CEILING_KB) {
  console.error(
    `\n❌ BUDGET EXCEEDED: First-load JS is ${totalGzipKb.toFixed(2)} KB gzipped (limit: ${BUDGET_CEILING_KB} KB)!`,
  );
  process.exit(1);
}

console.log(
  `\n✅ BUDGET PASS: First-load JS is ${totalGzipKb.toFixed(2)} KB gzipped (strictly under ${BUDGET_CEILING_KB} KB ceiling).`,
);
