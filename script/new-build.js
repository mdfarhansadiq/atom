'use strict';

const path = require('path');
const fs = require('fs-extra');

const CONFIG = require('./config');
const cleanOutputDirectory = require('./lib/clean-output-directory');
const copyAssets = require('./lib/copy-assets');

console.log('New build script starting...');

cleanOutputDirectory();
copyAssets();

const transpileBabelPaths = require('./lib/transpile-babel-paths');
const transpileCoffeeScriptPaths = require('./lib/transpile-coffee-script-paths');
const transpileCsonPaths = require('./lib/transpile-cson-paths');
const transpilePegJsPaths = require('./lib/transpile-peg-js-paths');
const transpilePackagesWithCustomTranspilerPaths = require('./lib/transpile-packages-with-custom-transpiler-paths.js');
const generateModuleCache = require('./lib/generate-module-cache');
const prebuildLessCache = require('./lib/prebuild-less-cache');
const generateMetadata = require('./lib/generate-metadata');

console.log('Cleaned output directory and copied assets.');

transpilePackagesWithCustomTranspilerPaths();
transpileBabelPaths();
transpileCoffeeScriptPaths();
transpileCsonPaths();
transpilePegJsPaths();
generateModuleCache();
prebuildLessCache();
generateMetadata();

const packageApplication = require('./lib/package-application');
const generateStartupSnapshot = require('./lib/generate-startup-snapshot');
const dumpSymbols = require('./lib/dump-symbols');

console.log('Transpiled, cached, and generated metadata.');

dumpSymbols()
  .then(packageApplication)
  // .then(packagedAppPath => generateStartupSnapshot(packagedAppPath).then(() => packagedAppPath))
  .then(packagedAppPath => {
    console.log(`New build complete. Application is at ${packagedAppPath}`);
  })
  .catch(error => {
    console.error(error);
    process.exit(1);
  });