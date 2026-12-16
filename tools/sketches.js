// Copies the clickable HTML sketches into shots/reports/sk-*.html so build.js can embed them (opened by report.js).
// Run: node tools/sketches.js   Internal names are replaced, CSS and JS are inlined, web fonts are dropped.
const fs = require('fs'), path = require('path');
const M = path.join(__dirname, '..', '..'), OUT = path.join(__dirname, '..', 'shots', 'reports');
const files = {
  'sk-workspace': 'MendixUtility/mockups/darwin-workspace-prototype.html',
  'sk-copy': 'MendixUtility/mockups/copy-folder-popup-mockup.html',
  'sk-permissions': 'MendixUtility/mockups/permissions-popup-mockup.html',
  'sk-upload': 'MendixUtility/mockups/upload-purge-popup-mockup.html',
  'sk-members': 'MendixUtility/mockups/group-members-mockup.html',
  'sk-console': 'MendixUtilityStudioPro10/mockups/darwin-request-console-mockup.html',
  'sk-playground': 'MendixUtilityStudioPro10/mockups/darwin-api-playground-mockup.html',
  'sk-logfiles': 'MendixUtilityStudioPro10/LogFiles/mockup/index.html',
  'sk-flow2': 'MendixUtilityStudioPro10/mockups/profiler-design-v2.html',
  'sk-flow3': 'MendixUtilityStudioPro10/mockups/profiler-design-v3.html',
  'sk-tickets': 'GenAIShowcaseStarterApp-10.24.23/mockups/bedrock-ask-tickets.html'
};
for (const [name, file] of Object.entries(files)) {
  const dir = path.dirname(path.join(M, file));
  let h = fs.readFileSync(path.join(M, file), 'utf8');
  h = h.replace(/<link[^>]*href="(?!https?:)([^"]+\.css)"[^>]*>/g, (m, f) => `<style>${fs.readFileSync(path.join(dir, f), 'utf8')}</style>`)
    .replace(/<script src="(?!https?:)([^"]+)"><\/script>/g, (m, f) => `<script>${fs.readFileSync(path.join(dir, f), 'utf8')}</script>`)
    .replace(/<link[^>]*fonts\.g[^>]*>/g, '')
    .replace(/INT-DARWIN-PP-DOCMGMREST/g, 'DARWIN-DOCS').replace(/EXDI_API_OAUTH_\w+/g, 'DARWIN_API');
  const bad = h.match(/escb|ecb\b|central bank|EXDI|DOCMGMREST/i);
  if (bad) throw new Error(name + ' still holds ' + bad[0]);
  fs.writeFileSync(path.join(OUT, name + '.html'), h);
  console.log(name, h.length);
}
