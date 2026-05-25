/**
 * Foojay 0.5.0 breaks on Gradle 9 (IBM_SEMERU removed). Pin 1.0.0 after npm install.
 */
const fs = require('fs');
const path = require('path');

const target = path.join(
  __dirname,
  '../node_modules/@react-native/gradle-plugin/settings.gradle.kts',
);

if (!fs.existsSync(target)) {
  process.exit(0);
}

const content = fs.readFileSync(target, 'utf8');
const patched = content.replace(
  /foojay-resolver-convention"\)\.version\("0\.5\.0"\)/,
  'foojay-resolver-convention").version("1.0.0")',
);

if (patched !== content) {
  fs.writeFileSync(target, patched);
  console.log('[patch-foojay] Updated foojay-resolver-convention to 1.0.0');
}
